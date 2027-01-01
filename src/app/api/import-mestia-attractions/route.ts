import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const MESTIA_ATTRACTIONS = [
  {
    city_slug: "mestia",
    category: "attractions",
    en: "Svaneti Castles",
    ar: "قلاع سفانيتي التاريخية",
    descAr: "قلاع حجرية تاريخية فريدة تعود للقرون الوسطى وتُعد الرمز الأشهر لإقليم سفانيتي والمدرجة ضمن قائمة اليونسكو.",
    descEn: "Iconic medieval stone castles symbolizing Svaneti region, recognized as a UNESCO World Heritage treasure.",
  },
  {
    city_slug: "mestia",
    category: "attractions",
    en: "Ushguli Village",
    ar: "قرية أوشغولي",
    descAr: "من أعلى القرى المأهولة في أوروبا، تتميز بمناظر جبال القوقاز المهيبة وقلاعها الحجرية التاريخية.",
    descEn: "One of the highest continuously inhabited villages in Europe, famous for dramatic Caucasus views and historic stone castles.",
  },
  {
    city_slug: "mestia",
    category: "attractions",
    en: "Hatsvali Cable Car",
    ar: "تلفريك هاتسفالي",
    descAr: "تلفريك بانورامي يصعد بك إلى قمم جبال هاتسفالي للاستمتاع بإطلالات مفتوحة على جبل أوشبا ومدينة ميستيا.",
    descEn: "Panoramic cable car ascending Hatsvali ridge with sweeping views of Mount Ushba and Mestia valley.",
  },
  {
    city_slug: "mestia",
    category: "attractions",
    en: "Svaneti Museum of History and Ethnography",
    ar: "متحف سفانيتي للتاريخ والإثنوغرافيا",
    descAr: "متحف عصري يضم كنوزاً تاريخية ومخطوطات وأيقونات نادرة تحكي تاريخ ثقافة سفانيتي العريقة.",
    descEn: "Modern museum housing rare medieval artifacts, manuscripts, and treasures showcasing Svaneti's heritage.",
  },
  {
    city_slug: "mestia",
    category: "attractions",
    en: "Mount Ushba Viewpoint",
    ar: "إطلالة جبل أوشبا",
    descAr: "أحد أشهر القمم الجبلية في القوقاز والمعروف بقمتيه التوأمين، يُعد من أجمل مواقع التصوير في ميستيا.",
    descEn: "Famous twin-peaked mountain in the Caucasus, offering one of the most breathtaking photography viewpoints in Mestia.",
  },
];

export async function POST() {
  try {
    const { data: existingRows, error: fetchError } = await supabase
      .from("listings")
      .select("name, city_slug")
      .eq("city_slug", "mestia")
      .eq("category", "attractions");

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 400 });
    }

    const existingKeys = new Set(
      (existingRows || []).map((r: any) => `${String(r.city_slug).toLowerCase()}::${String(r.name).toLowerCase().trim()}`)
    );

    const toInsert = MESTIA_ATTRACTIONS.filter(
      (item) => !existingKeys.has(`${item.city_slug}::${item.en.toLowerCase().trim()}`)
    ).map((item) => ({
      country_slug: "georgia",
      city_slug: item.city_slug,
      category: item.category,
      name: item.en,
      image_url: null,
      details: item.descAr,
      status: "approved",
      avg_rating: 0,
      reviews_count: 0,
      translations: {
        name: {
          ar: item.ar,
          en: item.en
        },
        details: {
          ar: item.descAr,
          en: item.descEn
        }
      }
    }));

    if (toInsert.length > 0) {
      const { error: insertError } = await supabase.from("listings").insert(toInsert);
      if (insertError) {
        return NextResponse.json({ error: insertError.message }, { status: 400 });
      }
    }

    return NextResponse.json({
      success: true,
      totalCatalog: MESTIA_ATTRACTIONS.length,
      insertedCount: toInsert.length,
      skippedExisting: MESTIA_ATTRACTIONS.length - toInsert.length,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Import failed" }, { status: 500 });
  }
}


export async function DELETE() {
  try {
    const { error } = await supabase
      .from("listings")
      .delete()
      .eq("city_slug", "mestia")
      .eq("name", "Chalaadi Glacier");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, deleted: "Chalaadi Glacier" });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Delete failed" }, { status: 500 });
  }
}
