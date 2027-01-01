import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: items } = await supabase.from("listings").select("id, name, image_url");
  let cleared = 0;

  for (const item of items || []) {
    if (item.image_url && item.image_url.includes("unsplash.com")) {
      await supabase.from("listings").update({ image_url: "" }).eq("id", item.id);
      cleared++;
    }
  }

  return NextResponse.json({ success: true, clearedFakePhotos: cleared });
}