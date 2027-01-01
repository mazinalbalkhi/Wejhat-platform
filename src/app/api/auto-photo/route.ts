import { NextResponse } from "next/server";

async function searchBingDirect(exactQuery: string): Promise<string | null> {
  try {
    const bingUrl =
      "https://www.bing.com/images/search?q=" +
      encodeURIComponent(exactQuery) +
      "&form=HDRSC2&first=1";
    const res = await fetch(bingUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9"
      }
    });
    if (!res.ok) return null;
    const html = await res.text();
    const matches = [
      ...html.matchAll(/murl&quot;:&quot;(https?:\/\/[^&]+?\.(?:jpg|jpeg|png|webp))(?:\?[^&]*)?&quot;/gi)
    ];
    for (const m of matches) {
      const u = m[1];
      if (
        u &&
        !u.includes("bing.com") &&
        !u.includes("microsoft.com") &&
        !u.includes("tripadvisor.com") &&
        !u.includes("fbsbx.com")
      ) {
        return u;
      }
    }
  } catch {}
  return null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const city = String(body.city || "").trim();
    const country = String(body.country || "").trim();
    const category = String(body.category || "hotels").trim();

    const hint =
      category === "hotels"
        ? "hotel"
        : category === "resorts"
        ? "resort"
        : category === "cottages"
        ? "cottage"
        : category === "restaurants"
        ? "restaurant"
        : category === "cafes"
        ? "cafe"
        : "";

    const exactQuery = [name, city, country, hint].filter(Boolean).join(" ");
    const foundUrl = await searchBingDirect(exactQuery);

    return NextResponse.json({
      imageUrl: foundUrl || "",
      source: foundUrl ? "bing_direct" : "none",
      query: exactQuery
    });
  } catch {
    return NextResponse.json({ imageUrl: "", source: "error" });
  }
}