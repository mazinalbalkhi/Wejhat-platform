import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        apikey: key,
      },
    },
  });
}

function checkAuth(req: Request) {
  const auth = req.headers.get("x-admin-password");
  return auth && auth === process.env.ADMIN_PASSWORD;
}

export async function GET(req: Request) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();

  const [
    { data: listings, error: lErr },
    { data: reviews, error: rErr },
    { data: locations, error: locErr },
  ] = await Promise.all([
    supabaseAdmin
      .from("listings")
      .select("*")
      .order("created_at", { ascending: false }),
    supabaseAdmin
      .from("reviews")
      .select("*, listings(name, city_slug, category)")
      .order("created_at", { ascending: false }),
    supabaseAdmin
      .from("location_suggestions")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  if (lErr || rErr || locErr) {
    console.error("Admin fetch error:", { lErr, rErr, locErr });
  }

  const enrichedListings = await Promise.all(
    (listings || []).map(async (item) => {
      if (item.id_document_path) {
        const { data: signed } = await supabaseAdmin.storage
          .from("driver-documents")
          .createSignedUrl(item.id_document_path, 3600);
        return { ...item, signed_doc_url: signed?.signedUrl || null };
      }
      return item;
    })
  );

  return NextResponse.json({
    listings: enrichedListings,
    reviews: reviews || [],
    locations: locations || [],
    debugError: lErr?.message || rErr?.message || locErr?.message || null,
  });
}

export async function POST(req: Request) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  const contentType = req.headers.get("content-type") || "";

  // دعم رفع الصور مباشرة عبر السيرفر لتجاوز قيود RLS في المتصفح
  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const ext = file.name.split(".").pop() || "jpg";
    const path = `admin/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabaseAdmin.storage
      .from("listing-images")
      .upload(path, buffer, {
        contentType: file.type || "image/jpeg",
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 400 });
    }

    const { data: pub } = supabaseAdmin.storage
      .from("listing-images")
      .getPublicUrl(path);

    return NextResponse.json({ success: true, publicUrl: pub.publicUrl });
  }

  const body = await req.json();
  const { action, table, id, status, newListing, updates } = body;

  if (action === "update_status") {
    const { error } = await supabaseAdmin
      .from(table)
      .update({ status })
      .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    if (table === "reviews" && status === "approved") {
      const { data: rev } = await supabaseAdmin
        .from("reviews")
        .select("listing_id")
        .eq("id", id)
        .single();

      if (rev?.listing_id) {
        const { data: allApproved } = await supabaseAdmin
          .from("reviews")
          .select("overall_score")
          .eq("listing_id", rev.listing_id)
          .eq("status", "approved");

        if (allApproved && allApproved.length > 0) {
          const sum = allApproved.reduce((acc, r) => acc + Number(r.overall_score), 0);
          const avg = Number((sum / allApproved.length).toFixed(1));
          await supabaseAdmin
            .from("listings")
            .update({ avg_rating: avg, reviews_count: allApproved.length })
            .eq("id", rev.listing_id);
        }
      }
    }

    return NextResponse.json({ success: true });
  }

  if (action === "update_listing") {
    const { error } = await supabaseAdmin
      .from("listings")
      .update(updates)
      .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  }

  if (action === "create_listing") {
    const { error } = await supabaseAdmin.from("listings").insert([
      {
        country_slug: "georgia",
        ...newListing,
        status: "approved",
      },
    ]);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  }

  if (action === "delete") {
    const { error } = await supabaseAdmin.from(table).delete().eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
