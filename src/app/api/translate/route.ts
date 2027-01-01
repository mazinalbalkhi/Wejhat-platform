import { NextResponse } from "next/server";

const SUPPORTED_LANGS = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];

async function translateText(text: string, targetLang: string, sourceLang = "auto"): Promise<string> {
  if (!text || typeof text !== "string" || !text.trim()) return text || "";
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      sourceLang
    )}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return text;
    const data = await res.json();
    if (Array.isArray(data?.[0])) {
      return data[0].map((part: any) => part?.[0] || "").join("");
    }
    return text;
  } catch {
    return text;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 1. صيغة إضافة مكان جديد في صفحة المدينة: { name, details } -> ترجمة تلقائية لـ 8 لغات
    if (typeof body?.name === "string" || typeof body?.details === "string") {
      const nameMap: Record<string, string> = {};
      const detailsMap: Record<string, string> = {};

      await Promise.all(
        SUPPORTED_LANGS.map(async (lang) => {
          nameMap[lang] = body.name ? await translateText(body.name, lang) : "";
          detailsMap[lang] = body.details ? await translateText(body.details, lang) : "";
        })
      );

      return NextResponse.json({ name: nameMap, details: detailsMap });
    }

    // 2. صيغة الترجمة العامة: { text, texts, targetLang }
    const { text, texts, targetLang, sourceLang = "auto" } = body || {};
    if (!targetLang) {
      return NextResponse.json({ error: "targetLang or name/details is required" }, { status: 400 });
    }

    if (Array.isArray(texts)) {
      const translatedTexts = await Promise.all(texts.map((t: string) => translateText(t, targetLang, sourceLang)));
      return NextResponse.json({ translations: translatedTexts });
    }

    if (typeof text === "string") {
      const translatedText = await translateText(text, targetLang, sourceLang);
      return NextResponse.json({ translation: translatedText });
    }

    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Translation failed" }, { status: 500 });
  }
}