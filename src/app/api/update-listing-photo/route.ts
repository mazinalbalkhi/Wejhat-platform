import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = body.id;
    const imageUrl = String(body.imageUrl || "").trim();

    if (!id || !imageUrl) {
      return NextResponse.json({ error: "Missing id or imageUrl" }, { status: 400 });
    }

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey);

    const { data, error } = await supabase
      .from("listings")
      .update({ image_url: imageUrl })
      .eq("id", id)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data || data.length === 0) {
      return NextResponse.json(
        {
          error: "RLS_BLOCKED",
          message: "قاعدة البيانات تمنع التعديل (UPDATE) بسبب سياسات RLS في Supabase."
        },
        { status: 403 }
      );
    }

    return NextResponse.json({ success: true, item: data[0] });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}