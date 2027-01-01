import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function checkAuth(req: Request) {
  const auth = req.headers.get("x-admin-password");
  return auth && auth === process.env.ADMIN_PASSWORD;
}

async function isImageReachable(url: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        Accept: "image/*,*/*;q=0.8",
      },
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const ct = res.headers.get("content-type") || "";
    return ct.startsWith("image/");
  } catch {
    return false;
  }
}

async function searchWorkingPhoto(queries: string[]): Promise<string | null> {
  for (const q of queries) {
    try {
      const bingUrl =
        "https://www.bing.com/images/search?q=" +
        encodeURIComponent(q) +
        "&form=HDRSC2&first=1";
      const res = await fetch(bingUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      if (!res.ok) continue;
      const html = await res.text();
      const matches = [
        ...html.matchAll(/murl&quot;:&quot;(https?:\/\/[^&]+?\.(?:jpg|jpeg|png|webp))(?:\?[^&]*)?&quot;/gi),
      ];
      for (const m of matches.slice(0, 8)) {
        const u = m[1];
        if (
          u &&
          !u.includes("bing.com") &&
          !u.includes("microsoft.com") &&
          !u.includes("tripadvisor.com") &&
          !u.includes("fbsbx.com") &&
          !u.includes("lookaside.instagram.com")
        ) {
          if (await isImageReachable(u)) {
            return u;
          }
        }
      }
    } catch {}
  }
  return null;
}

export async function POST(req: Request) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    let body: any = {};
    try {
      body = await req.json();
    } catch {}

    const targetId: string | null = body?.id || null;
    const cityFilter: string = body?.city_slug || "all";
    const categoryFilter: string = body?.category || "all";
    const limit: number = Number(body?.limit || 25);

    let query = supabaseAdmin
      .from("listings")
      .select("id, name, city_slug, category, image_url, translations")
      .neq("category", "drivers");

    if (targetId) {
      query = query.eq("id", targetId);
    } else {
      if (cityFilter !== "all") query = query.eq("city_slug", cityFilter);
      if (categoryFilter !== "all") query = query.eq("category", categoryFilter);
    }

    const { data: rows, error } = await query;
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const targets = (rows || [])
      .filter((r: any) => {
        if (targetId) return true;
        return !r.image_url || String(r.image_url).trim() === "";
      })
      .slice(0, limit);

    const categoryHints: Record<string, string> = {
      hotels: "hotel",
      cafes: "cafe coffee",
      restaurants: "restaurant",
      attractions: "landmark attraction",
      malls: "shopping mall",
    };

    let updated = 0;
    const details: any[] = [];

    for (const item of targets) {
      const enName = item.translations?.name?.en || item.translations?.en?.name || "";
      const baseName = String(enName || item.name || "")
        .replace(/\(\+18%\s*VAT\)/gi, "")
        .replace(/\([^)]*\)/g, "")
        .trim();

      const city = String(item.city_slug || "tbilisi").replace(/-/g, " ");
      const hint = categoryHints[item.category] || "";

      const queries = [
        `${baseName} ${city} Georgia ${hint}`.trim(),
        `${baseName} Georgia ${hint}`.trim(),
        `${baseName} ${city}`.trim(),
      ];

      const workingUrl = await searchWorkingPhoto(queries);
      if (workingUrl) {
        await supabaseAdmin
          .from("listings")
          .update({ image_url: workingUrl })
          .eq("id", item.id);
        updated++;
        details.push({ name: item.name, status: "updated", url: workingUrl });
      } else {
        details.push({ name: item.name, status: "not_found" });
      }
    }

    return NextResponse.json({
      success: true,
      processed: targets.length,
      updatedCount: updated,
      details,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed" }, { status: 500 });
  }
}
