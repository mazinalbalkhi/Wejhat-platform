import { NextResponse } from "next/server";

const CITY_LANDMARKS: Record<string, { centerNameAr: string; centerNameEn: string; landmarkAr: string; landmarkEn: string; lat?: number; lon?: number; lmLat?: number; lmLon?: number }> = {
  tbilisi: {
    centerNameAr: "ساحة الحرية (سنتر تبليسي)",
    centerNameEn: "Freedom Square (Tbilisi Center)",
    landmarkAr: "جسر السلام والبلدة القديمة",
    landmarkEn: "Bridge of Peace & Old Town",
    lat: 41.6934,
    lon: 44.8015,
    lmLat: 41.6931,
    lmLon: 44.8083
  },
  batumi: {
    centerNameAr: "ساحة أوروبا (سنتر باتومي)",
    centerNameEn: "Europe Square (Batumi Center)",
    landmarkAr: "بوليفارد باتومي وعجلة فيريس",
    landmarkEn: "Batumi Boulevard & Ferris Wheel",
    lat: 41.6502,
    lon: 41.6367,
    lmLat: 41.6558,
    lmLon: 41.6416
  },
  baku: {
    centerNameAr: "ساحة النافورات (سنتر باكو)",
    centerNameEn: "Fountain Square (Baku Center)",
    landmarkAr: "المدينة القديمة وبرج العذراء",
    landmarkEn: "Old City (Icherisheher) & Maiden Tower",
    lat: 40.3702,
    lon: 49.8364,
    lmLat: 40.3661,
    lmLon: 49.8372
  },
  istanbul: {
    centerNameAr: "ميدان تقسيم (سنتر إسطنبول)",
    centerNameEn: "Taksim Square (Istanbul Center)",
    landmarkAr: "السلطان أحمد وآيا صوفيا",
    landmarkEn: "Sultanahmet & Hagia Sophia",
    lat: 41.0369,
    lon: 28.9850,
    lmLat: 41.0086,
    lmLon: 28.9802
  },
  trabzon: {
    centerNameAr: "ميدان طرابزون (السنتر)",
    centerNameEn: "Trabzon Meydan (Center)",
    landmarkAr: "ساحل طرابزون ومتحف آيا صوفيا",
    landmarkEn: "Trabzon Coast & Hagia Sophia",
    lat: 41.0053,
    lon: 39.7267,
    lmLat: 41.0033,
    lmLon: 39.6961
  },
  sarajevo: {
    centerNameAr: "ساحة باشتشارشيا (سنتر سراييفو)",
    centerNameEn: "Baščaršija Square (Sarajevo Center)",
    landmarkAr: "البلدة القديمة ونهر ميلجاكا",
    landmarkEn: "Old Town & Miljacka River",
    lat: 43.8598,
    lon: 18.4313,
    lmLat: 43.8576,
    lmLon: 18.4289
  }
};

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

async function geocodePlace(query: string): Promise<{ lat: number; lon: number } | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "WejhatTourismPlatform/1.0" }
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
    }
  } catch {}
  return null;
}

export async function POST(req: Request) {
  try {
    const { hotelName, citySlug, cityNameEn, countryNameEn } = await req.json();
    if (!hotelName) {
      return NextResponse.json({ error: "Missing hotelName" }, { status: 400 });
    }

    const slug = String(citySlug || "").toLowerCase();
    const preset = CITY_LANDMARKS[slug];

    // 1. إحداثيات الفندق
    const hotelCoords =
      (await geocodePlace(`${hotelName}, ${cityNameEn}, ${countryNameEn}`)) ||
      (await geocodePlace(`${hotelName} hotel, ${cityNameEn}`));

    // 2. إحداثيات سنتر المدينة
    let centerLat = preset?.lat;
    let centerLon = preset?.lon;
    if (!centerLat || !centerLon) {
      const cityCenter = await geocodePlace(`${cityNameEn} city center, ${countryNameEn}`);
      if (cityCenter) {
        centerLat = cityCenter.lat;
        centerLon = cityCenter.lon;
      }
    }

    if (!hotelCoords || !centerLat || !centerLon) {
      return NextResponse.json({
        found: false,
        locationArea: "center",
        distanceToCenter: "",
        nearbyLandmark: ""
      });
    }

    // مسافة الطرق التقريبية (المسافة المستقيمة × 1.35)
    const straightKm = haversineKm(hotelCoords.lat, hotelCoords.lon, centerLat, centerLon);
    const roadKm = Math.max(0.2, Math.round(straightKm * 1.35 * 10) / 10);
    const driveMins = Math.max(2, Math.round((roadKm / 22) * 60)); // متوسط سرعة المدينة 22 كم/ساعة

    const isOutskirts = roadKm > 4.2;
    const centerLabel = preset ? preset.centerNameAr : "سنتر المدينة";
    const minsText = driveMins === 1 ? "دقيقة واحدة" : driveMins <= 10 ? `${driveMins} دقائق` : `${driveMins} دقيقة`;

    const distanceToCenter = `${roadKm} كم (${minsText} بالسيارة عن ${centerLabel})`;

    let nearbyLandmark = "";
    if (preset?.lmLat && preset?.lmLon) {
      const lmStraight = haversineKm(hotelCoords.lat, hotelCoords.lon, preset.lmLat, preset.lmLon);
      const lmRoadKm = Math.max(0.2, Math.round(lmStraight * 1.35 * 10) / 10);
      nearbyLandmark = `${lmRoadKm} كم عن ${preset.landmarkAr}`;
    }

    return NextResponse.json({
      found: true,
      locationArea: isOutskirts ? "outskirts" : "center",
      distanceToCenter,
      nearbyLandmark
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed" }, { status: 500 });
  }
}