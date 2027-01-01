import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const TARGET_LANGS = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];

async function translateText(text: string, targetLang: string): Promise<string> {
  if (!text || !text.trim()) return "";
  try {
    const langCode = targetLang === "zh" ? "zh-CN" : targetLang;
    const url =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" +
      langCode +
      "&dt=t&q=" +
      encodeURIComponent(text);

    const res = await fetch(url);
    if (!res.ok) return text;
    const data = await res.json();
    if (Array.isArray(data?.[0])) {
      return data[0].map((item: any) => item[0]).join("");
    }
    return text;
  } catch {
    return text;
  }
}

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data: items, error } = await supabase
      .from("listings")
      .select("id, name, details");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    let updatedCount = 0;

    for (const item of items || []) {
      const nameMap: Record<string, string> = {};
      const detailsMap: Record<string, string> = {};

      await Promise.all(
        TARGET_LANGS.map(async (lang) => {
          nameMap[lang] = await translateText(item.name, lang);
          detailsMap[lang] = item.details ? await translateText(item.details, lang) : "";
        })
      );

      await supabase
        .from("listings")
        .update({ translations: { name: nameMap, details: detailsMap } })
        .eq("id", item.id);

      updatedCount++;
    }

    return NextResponse.json({
      success: true,
      message: "Updated translations for " + updatedCount + " existing listings!"
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}