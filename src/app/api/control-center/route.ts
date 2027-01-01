import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function isAuthorized(req: Request) {
  const pass = req.headers.get("x-admin-password");
  return Boolean(pass && process.env.ADMIN_PASSWORD && pass === process.env.ADMIN_PASSWORD);
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

    const [
      { data: monthEvents },
      { data: leads },
      { data: revenues },
      { data: pendingListings },
      { data: pendingReviews },
      { data: allHotels }
    ] = await Promise.all([
      supabaseAdmin
        .from("analytics_events")
        .select("*")
        .gte("created_at", startOfMonth)
        .order("created_at", { ascending: false })
        .limit(5000),
      supabaseAdmin
        .from("crm_leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500),
      supabaseAdmin
        .from("platform_revenues")
        .select("*")
        .order("revenue_date", { ascending: false })
        .limit(500),
      supabaseAdmin
        .from("listings")
        .select("*")
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
      supabaseAdmin
        .from("reviews")
        .select("*")
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
      supabaseAdmin
        .from("listings")
        .select("id, name, country_slug, city_slug, category, reviews_count, avg_rating, translations")
        .eq("category", "hotels")
        .eq("status", "approved")
        .order("reviews_count", { ascending: false })
        .limit(20)
    ]);

    const events = monthEvents || [];
    const todayEvents = events.filter((e) => e.created_at >= startOfToday);

    // حساب الزوار الفريدين يومياً وشهرياً
    const dailyVisitorsSet = new Set(todayEvents.map((e) => e.visitor_id || e.id));
    const monthlyVisitorsSet = new Set(events.map((e) => e.visitor_id || e.id));

    const whatsappClicksToday = todayEvents.filter((e) => e.event_type === "whatsapp_click").length;
    const whatsappClicksMonth = events.filter((e) => e.event_type === "whatsapp_click").length;

    const tripRequestsToday = todayEvents.filter((e) => e.event_type === "trip_request").length;
    const tripRequestsMonth = events.filter((e) => e.event_type === "trip_request").length;

    // تجميع أكثر الدول مشاهدة
    const countryCounts: Record<string, number> = {};
    events.forEach((e) => {
      if (e.country_slug) {
        countryCounts[e.country_slug] = (countryCounts[e.country_slug] || 0) + 1;
      }
    });
    const topCountries = Object.entries(countryCounts)
      .map(([slug, views]) => ({ slug, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 8);

    // تجميع أكثر المدن زيارة
    const cityCounts: Record<string, { city_slug: string; country_slug: string; views: number }> = {};
    events.forEach((e) => {
      if (e.city_slug) {
        const key = `${e.country_slug || ""}:${e.city_slug}`;
        if (!cityCounts[key]) {
          cityCounts[key] = { city_slug: e.city_slug, country_slug: e.country_slug || "", views: 0 };
        }
        cityCounts[key].views += 1;
      }
    });
    const topCities = Object.values(cityCounts)
      .sort((a, b) => b.views - a.views)
      .slice(0, 8);

    // تجميع أكثر الفنادق مشاهدة
    const hotelViewCounts: Record<string, { name: string; city_slug: string; country_slug: string; views: number }> = {};
    events.forEach((e) => {
      if (e.event_type === "hotel_view" && e.listing_name) {
        if (!hotelViewCounts[e.listing_name]) {
          hotelViewCounts[e.listing_name] = {
            name: e.listing_name,
            city_slug: e.city_slug || "",
            country_slug: e.country_slug || "",
            views: 0
          };
        }
        hotelViewCounts[e.listing_name].views += 1;
      }
    });
    let topHotels = Object.values(hotelViewCounts)
      .sort((a, b) => b.views - a.views)
      .slice(0, 8);

    // في حال لم تُسجّل مشاهدات فنادق بعد، نعرض الفنادق الأعلى تفاعلاً من قاعدة البيانات
    if (topHotels.length === 0 && allHotels) {
      topHotels = allHotels.slice(0, 8).map((h: any) => ({
        name: h.translations?.name?.ar || h.name,
        city_slug: h.city_slug,
        country_slug: h.country_slug,
        views: Number(h.reviews_count || 0)
      }));
    }

    return NextResponse.json({
      stats: {
        dailyVisitors: dailyVisitorsSet.size,
        monthlyVisitors: monthlyVisitorsSet.size,
        dailyPageViews: todayEvents.length,
        monthlyPageViews: events.length,
        whatsappClicksToday,
        whatsappClicksMonth,
        tripRequestsToday,
        tripRequestsMonth
      },
      topCountries,
      topCities,
      topHotels,
      leads: leads || [],
      revenues: revenues || [],
      pendingListings: pendingListings || [],
      pendingReviews: pendingReviews || []
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to load control center" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    const adminActions = [
      "update_lead",
      "delete_lead",
      "create_revenue",
      "delete_revenue",
      "moderate_item"
    ];
    if (adminActions.includes(action) && !isAuthorized(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. تسجيل حدث تحليلي صامت
    if (action === "track_event") {
      const { event_type, country_slug, city_slug, listing_id, listing_name, visitor_id } = body;
      await supabaseAdmin.from("analytics_events").insert([
        {
          event_type: event_type || "page_view",
          country_slug: country_slug || null,
          city_slug: city_slug || null,
          listing_id: listing_id || null,
          listing_name: listing_name || null,
          visitor_id: visitor_id || null
        }
      ]);
      return NextResponse.json({ ok: true });
    }

    // 2. إنشاء عميل جديد في CRM (تلقائياً من الموقع أو يدوياً من المدير)
    if (action === "create_lead") {
      const { customer_name, phone, source, interest_summary, country_slug, trip_details, status, deal_value, commission_value, admin_notes } = body;
      const { data, error } = await supabaseAdmin
        .from("crm_leads")
        .insert([
          {
            customer_name: customer_name || "عميل جديد",
            phone: phone || "",
            source: source || "trip_builder",
            interest_summary: interest_summary || "",
            country_slug: country_slug || "",
            trip_details: trip_details || {},
            status: status || "new",
            deal_value: Number(deal_value || 0),
            commission_value: Number(commission_value || 0),
            admin_notes: admin_notes || ""
          }
        ])
        .select()
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true, lead: data });
    }

    // 3. تحديث حالة عميل في CRM أو ملاحظاته أو قيمة صفقته
    if (action === "update_lead") {
      const { id, updates } = body;
      const { error } = await supabaseAdmin
        .from("crm_leads")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    // 4. حذف عميل من CRM
    if (action === "delete_lead") {
      const { id } = body;
      const { error } = await supabaseAdmin.from("crm_leads").delete().eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    // 5. إضافة إيراد مالي جديد
    if (action === "create_revenue") {
      const { revenue_type, title, amount, currency, client_or_partner, notes, revenue_date } = body;
      const { error } = await supabaseAdmin.from("platform_revenues").insert([
        {
          revenue_type: revenue_type || "commissions",
          title,
          amount: Number(amount || 0),
          currency: currency || "USD",
          client_or_partner: client_or_partner || "",
          notes: notes || "",
          revenue_date: revenue_date || new Date().toISOString().slice(0, 10)
        }
      ]);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    // 6. حذف إيراد مالي
    if (action === "delete_revenue") {
      const { id } = body;
      const { error } = await supabaseAdmin.from("platform_revenues").delete().eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    // 7. الموافقة أو رفض الطلبات المعلقة (فنادق، سائقين، معالم، تقييمات)
    if (action === "moderate_item") {
      const { table, id, status } = body;
      const { error } = await supabaseAdmin.from(table).update({ status }).eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}