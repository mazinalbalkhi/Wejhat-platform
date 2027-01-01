"use client";

import { useState } from "react";
import Link from "next/link";
import { initialCountries } from "@/lib/translations";
import { supabase } from "@/lib/supabase";

const getItemImage = (item: any) => {
  return item?.image_url || item?.image || item?.photo || item?.cover_image || "";
};

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [autoFilling, setAutoFilling] = useState(false);
  const [autoFillStatus, setAutoFillStatus] = useState("");
  const [data, setData] = useState<{
    listings: any[];
    reviews: any[];
    locations: any[];
  }>({ listings: [], reviews: [], locations: [] });

  const [tab, setTab] = useState<"listings" | "reviews" | "locations" | "add">("listings");
  const [cityFilter, setCityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [missingOnly, setMissingOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    city_slug: "tbilisi",
    category: "hotels",
    details: "",
    image_url: "",
    phone: "",
    car_model: "",
    languages: "",
  });
  const [uploadingEditImg, setUploadingEditImg] = useState(false);

  const [newItem, setNewItem] = useState({
    city_slug: "tbilisi",
    category: "hotels",
    name: "",
    details: "",
    phone: "",
    car_model: "",
    languages: "",
    image_url: "",
  });

  const fetchData = async (pwd = password) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        headers: { "x-admin-password": pwd },
      });
      if (!res.ok) {
        alert("كلمة المرور غير صحيحة");
        setAuthenticated(false);
        return;
      }
      const json = await res.json();
      setData(json);
      setAuthenticated(true);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (payload: any) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingId(null);
      fetchData();
    } else {
      const err = await res.json().catch(() => ({}));
      alert("حدث خطأ أثناء التنفيذ: " + (err.error || ""));
    }
  };

  const runAutoFillPhotos = async (singleId?: string) => {
    setAutoFilling(true);
    setAutoFillStatus(singleId ? "جاري جلب صورة للعنصر..." : "جاري البحث وتعبئة الصور الناقصة (دفعة من 20 عنصر)...");
    try {
      const res = await fetch("/api/populate-georgia-photos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(
          singleId
            ? { id: singleId, limit: 1 }
            : { city_slug: cityFilter, category: categoryFilter, limit: 20 }
        ),
      });
      const json = await res.json();
      if (!res.ok) {
        alert("خطأ: " + (json.error || "فشل جلب الصور"));
        return;
      }
      setAutoFillStatus(`تم تحديث ${json.updatedCount} من أصل ${json.processed} عنصر بنجاح.`);
      await fetchData();
    } finally {
      setAutoFilling(false);
    }
  };

  const startEditing = (item: any) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name || "",
      city_slug: item.city_slug || "tbilisi",
      category: item.category || "hotels",
      details: item.details || "",
      image_url: getItemImage(item),
      phone: item.phone || "",
      car_model: item.car_model || "",
      languages: item.languages || "",
    });
  };

  if (!authenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-[family-name:var(--font-cairo)]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchData();
          }}
          className="bg-white rounded-2xl max-w-md w-full p-8 space-y-5 shadow-xl"
        >
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-extrabold text-slate-900">منصة وجهات</h1>
            <p className="text-sm text-slate-500">لوحة الإدارة والتحكم والمراجعة</p>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1.5 text-slate-700">
              كلمة مرور الإدارة
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أدخل كلمة المرور..."
              className="w-full border border-slate-300 rounded-xl p-3 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
          >
            {loading ? "جاري التحقق..." : "دخول لوحة الإدارة"}
          </button>
          <div className="text-center">
            <Link href="/" className="text-xs text-slate-500 hover:underline">
              ← العودة للموقع الرئيسي
            </Link>
          </div>
        </form>
      </div>
    );
  }

  const georgiaCities = initialCountries[0].cities;

  const filteredListings = data.listings.filter((item) => {
    const matchesCity = cityFilter === "all" || item.city_slug === cityFilter;
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesMissing = !missingOnly || !getItemImage(item);
    const matchesSearch =
      !searchQuery.trim() ||
      String(item.name || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesCategory && matchesMissing && matchesSearch;
  });

  const missingCount = data.listings.filter(
    (item) => item.category !== "drivers" && !getItemImage(item)
  ).length;

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 font-[family-name:var(--font-cairo)]">
      <header className="bg-slate-900 text-white py-4 px-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-extrabold">لوحة إدارة منصة وجهات (Wejhat Admin)</h1>
          <p className="text-xs text-slate-400">مراجعة الطلبات، تعديل الأسماء والصور، وإدارة المحتوى</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchData()}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
          >
            ↻ تحديث البيانات
          </button>
          <Link href="/" className="px-3 py-1.5 rounded-lg bg-teal-600 text-xs font-bold">
            عرض الموقع
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTab("listings")}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              tab === "listings" ? "bg-teal-600 text-white" : "bg-white border border-slate-200"
            }`}
          >
            العناصر والفنادق ({data.listings.length})
          </button>
          <button
            onClick={() => setTab("reviews")}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              tab === "reviews" ? "bg-teal-600 text-white" : "bg-white border border-slate-200"
            }`}
          >
            التقييمات ({data.reviews.length})
          </button>
          <button
            onClick={() => setTab("locations")}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              tab === "locations" ? "bg-teal-600 text-white" : "bg-white border border-slate-200"
            }`}
          >
            اقتراحات الدول/المدن ({data.locations.length})
          </button>
          <button
            onClick={() => setTab("add")}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              tab === "add" ? "bg-slate-900 text-white" : "bg-white border border-slate-200"
            }`}
          >
            + إضافة عنصر مباشر (معتمد فوراً)
          </button>
        </div>

        {tab === "listings" && (
          <div className="space-y-4">
            {/* شريط أدوات البحث والتعبئة التلقائية للصور */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex flex-wrap gap-3 items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث باسم الفندق أو المكان..."
                  className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm flex-1 min-w-[200px]"
                />
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white"
                >
                  <option value="all">كل المدن</option>
                  {georgiaCities.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name.ar}</option>
                  ))}
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white"
                >
                  <option value="all">كل الأقسام</option>
                  <option value="hotels">الفنادق</option>
                  <option value="drivers">السائقون</option>
                  <option value="attractions">المعالم والأنشطة</option>
                  <option value="restaurants">المطاعم</option>
                  <option value="cafes">الكافيهات</option>
                  <option value="malls">المولات</option>
                </select>
                <label className="flex items-center gap-2 text-xs font-bold bg-slate-100 px-3 py-2 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={missingOnly}
                    onChange={(e) => setMissingOnly(e.target.checked)}
                  />
                  بدون صورة فقط ({missingCount})
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    disabled={autoFilling}
                    onClick={() => runAutoFillPhotos()}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    {autoFilling
                      ? "⏳ جاري جلب الصور تلقائياً..."
                      : "⚡ تعبئة الصور الناقصة تلقائياً (20 عنصر بالدفعة)"}
                  </button>
                  {autoFillStatus && (
                    <span className="text-xs font-bold text-teal-700">{autoFillStatus}</span>
                  )}
                </div>
                <span className="text-xs text-slate-500">
                  المعروض: <strong>{filteredListings.length}</strong> عنصر
                </span>
              </div>
            </div>

            {filteredListings.length === 0 && (
              <p className="bg-white p-8 rounded-2xl text-center text-slate-500 text-sm">
                لا توجد عناصر مطابقة للبحث.
              </p>
            )}

            {filteredListings.map((item) => {
              const imgUrl = getItemImage(item);
              return (
                <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5">
                  {editingId === item.id ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h3 className="font-bold text-base text-teal-700">تعديل: {item.name}</h3>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-xs text-slate-500 hover:text-slate-800 font-bold cursor-pointer"
                        >
                          ✕ إلغاء
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-bold mb-1">الاسم *</label>
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold mb-1">المدينة</label>
                          <select
                            value={editForm.city_slug}
                            onChange={(e) => setEditForm({ ...editForm, city_slug: e.target.value })}
                            className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                          >
                            {georgiaCities.map((c) => (
                              <option key={c.slug} value={c.slug}>{c.name.ar}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold mb-1">القسم</label>
                          <select
                            value={editForm.category}
                            onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                            className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                          >
                            <option value="hotels">الفنادق</option>
                            <option value="drivers">السائقون</option>
                            <option value="attractions">المعالم والأنشطة</option>
                            <option value="restaurants">المطاعم</option>
                            <option value="cafes">الكافيهات</option>
                            <option value="malls">المولات</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">الوصف والتفاصيل</label>
                        <textarea
                          rows={3}
                          value={editForm.details}
                          onChange={(e) => setEditForm({ ...editForm, details: e.target.value })}
                          className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start bg-slate-50 p-4 rounded-xl">
                        <div className="space-y-2">
                          <label className="block text-xs font-bold">رفع صورة جديدة من جهازك</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              setUploadingEditImg(true);
                              try {
                                const ext = file.name.split(".").pop() || "jpg";
                                const path = `admin/${Date.now()}.${ext}`;
                                const { error } = await supabase.storage
                                  .from("listing-images")
                                  .upload(path, file, { upsert: true });
                                if (error) {
                                  alert("خطأ رفع الصورة: " + error.message);
                                  return;
                                }
                                const { data: pub } = supabase.storage
                                  .from("listing-images")
                                  .getPublicUrl(path);
                                setEditForm((prev) => ({ ...prev, image_url: pub.publicUrl }));
                              } finally {
                                setUploadingEditImg(false);
                              }
                            }}
                            className="w-full border border-slate-300 rounded-xl p-2 text-xs bg-white"
                          />
                          {uploadingEditImg && <p className="text-xs text-teal-600 font-bold">جاري رفع الصورة...</p>}

                          <label className="block text-xs font-bold pt-1">أو رابط الصورة المباشر (URL)</label>
                          <input
                            type="text"
                            dir="ltr"
                            value={editForm.image_url}
                            onChange={(e) => setEditForm({ ...editForm, image_url: e.target.value })}
                            placeholder="https://..."
                            className="w-full border border-slate-300 rounded-xl p-2 text-xs bg-white"
                          />
                        </div>

                        <div>
                          <p className="text-xs font-bold mb-1.5">معاينة الصورة الحالية:</p>
                          {editForm.image_url ? (
                            <img
                              src={editForm.image_url}
                              alt="Preview"
                              className="w-56 h-36 object-cover rounded-xl border border-slate-200 bg-white"
                            />
                          ) : (
                            <div className="w-56 h-36 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
                              لا توجد صورة بعد
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          disabled={uploadingEditImg}
                          onClick={() =>
                            handleAction({
                              action: "update_listing",
                              id: item.id,
                              updates: editForm,
                            })
                          }
                          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
                        >
                          ✓ حفظ التعديلات
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          إلغاء
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col md:flex-row justify-between gap-4 items-start">
                      <div className="flex flex-col sm:flex-row gap-4 items-start flex-1">
                        <div
                          onClick={() => startEditing(item)}
                          title="اضغط لتعديل الصورة"
                          className="w-40 h-28 shrink-0 rounded-xl border border-slate-200 overflow-hidden bg-slate-100 flex items-center justify-center cursor-pointer relative group"
                        >
                          {imgUrl ? (
                            <img
                              src={imgUrl}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:opacity-85 transition"
                            />
                          ) : (
                            <div className="text-center p-2">
                              <p className="text-xs font-bold text-slate-500">بدون صورة</p>
                              <p className="text-[11px] text-teal-600 mt-0.5">+ أضف صورة</p>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                item.status === "approved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : item.status === "rejected"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {item.status === "approved"
                                ? "منشور ومعتمد"
                                : item.status === "rejected"
                                ? "مرفوض"
                                : "بانتظار الموافقة"}
                            </span>
                            <span className="text-xs bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold">
                              {item.city_slug} / {item.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold">{item.name}</h3>
                          {item.details && <p className="text-sm text-slate-600">{item.details}</p>}
                          {item.category === "drivers" && (
                            <div className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl space-y-1 mt-2">
                              <p><strong>الهاتف:</strong> <span dir="ltr">{item.phone}</span></p>
                              <p><strong>السيارة:</strong> {item.car_model}</p>
                              <p><strong>اللغات:</strong> {item.languages}</p>
                              {item.signed_doc_url && (
                                <p className="pt-1">
                                  <a
                                    href={item.signed_doc_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-block px-3 py-1 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-700"
                                  >
                                    🔒 عرض صورة الهوية / الرخصة (سري للإدارة)
                                  </a>
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
                        {item.category !== "drivers" && (
                          <button
                            disabled={autoFilling}
                            onClick={() => runAutoFillPhotos(item.id)}
                            className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer"
                          >
                            ⚡ جلب صورة تلقائية
                          </button>
                        )}
                        <button
                          onClick={() => startEditing(item)}
                          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                        >
                          ✎ تعديل الاسم / الصورة
                        </button>
                        {item.status !== "approved" && (
                          <button
                            onClick={() =>
                              handleAction({ action: "update_status", table: "listings", id: item.id, status: "approved" })
                            }
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                          >
                            ✓ اعتماد ونشر
                          </button>
                        )}
                        {item.status !== "rejected" && (
                          <button
                            onClick={() =>
                              handleAction({ action: "update_status", table: "listings", id: item.id, status: "rejected" })
                            }
                            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
                          >
                            رفض
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm("هل أنت متأكد من الحذف النهائي؟")) {
                              handleAction({ action: "delete", table: "listings", id: item.id });
                            }
                          }}
                          className="px-3 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold cursor-pointer"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-4">
            {data.reviews.length === 0 && (
              <p className="bg-white p-8 rounded-2xl text-center text-slate-500 text-sm">
                لا توجد تقييمات مرسلة بعد.
              </p>
            )}
            {data.reviews.map((rev) => (
              <div key={rev.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      rev.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    }`}>
                      {rev.status === "approved" ? "منشور" : "بانتظار الموافقة"}
                    </span>
                    <span className="font-bold text-teal-700 text-sm">
                      التقييم العام: {rev.overall_score} / 10
                    </span>
                  </div>
                  <h4 className="font-bold text-base">
                    {rev.listings?.name} — <span className="text-slate-500 text-xs">بواسطة {rev.reviewer_name}</span>
                  </h4>
                  {rev.comment && <p className="text-sm text-slate-600">{rev.comment}</p>}
                  {rev.image_url && (
                    <img src={rev.image_url} alt="Review attachment" className="w-44 h-32 object-cover rounded-xl border border-slate-200 my-1" />
                  )}
                  {rev.criteria_scores && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {Object.entries(rev.criteria_scores).map(([k, v]) => (
                        <span key={k} className="text-xs bg-slate-100 px-2.5 py-1 rounded-lg">
                          {k}: <strong>{String(v)}/10</strong>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 self-start">
                  {rev.status !== "approved" && (
                    <button
                      onClick={() => handleAction({ action: "update_status", table: "reviews", id: rev.id, status: "approved" })}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                    >
                      ✓ اعتماد التقييم
                    </button>
                  )}
                  <button
                    onClick={() => handleAction({ action: "delete", table: "reviews", id: rev.id })}
                    className="px-3 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "locations" && (
          <div className="space-y-4">
            {data.locations.length === 0 && (
              <p className="bg-white p-8 rounded-2xl text-center text-slate-500 text-sm">
                لا توجد اقتراحات دول أو مدن بعد.
              </p>
            )}
            {data.locations.map((loc) => (
              <div key={loc.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex justify-between items-center">
                <div>
                  <span className="text-xs bg-slate-100 px-2.5 py-0.5 rounded-full font-bold">
                    {loc.type === "country" ? "اقتراح دولة" : "اقتراح مدينة"}
                  </span>
                  <h3 className="font-bold text-base mt-1">{loc.name}</h3>
                  <p className="text-sm text-slate-600">{loc.details}</p>
                </div>
                <button
                  onClick={() => handleAction({ action: "delete", table: "location_suggestions", id: loc.id })}
                  className="px-3 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "add" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAction({ action: "create_listing", newListing: newItem });
              setNewItem({ ...newItem, name: "", details: "", phone: "", car_model: "", languages: "", image_url: "" });
              alert("تمت الإضافة والنشر بنجاح!");
            }}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-xl space-y-4"
          >
            <h3 className="font-bold text-lg">إضافة عنصر موثق مباشرة (يُنشر فوراً)</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">المدينة</label>
                <select
                  value={newItem.city_slug}
                  onChange={(e) => setNewItem({ ...newItem, city_slug: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                >
                  {georgiaCities.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name.ar}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">القسم</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                >
                  <option value="hotels">الفنادق</option>
                  <option value="drivers">السائقون</option>
                  <option value="attractions">المعالم والأنشطة</option>
                  <option value="restaurants">المطاعم</option>
                  <option value="cafes">الكافيهات</option>
                  <option value="malls">المولات</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">الاسم *</label>
              <input
                required
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            {newItem.category === "drivers" && (
              <>
                <div>
                  <label className="block text-xs font-bold mb-1">رقم الهاتف</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={newItem.phone}
                    onChange={(e) => setNewItem({ ...newItem, phone: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">نوع السيارة</label>
                  <input
                    type="text"
                    value={newItem.car_model}
                    onChange={(e) => setNewItem({ ...newItem, car_model: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">اللغات</label>
                  <input
                    type="text"
                    value={newItem.languages}
                    onChange={(e) => setNewItem({ ...newItem, languages: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold mb-1">الوصف والتفاصيل</label>
              <textarea
                rows={3}
                value={newItem.details}
                onChange={(e) => setNewItem({ ...newItem, details: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">صورة المكان / الفندق (اختياري)</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const ext = file.name.split(".").pop() || "jpg";
                  const path = `admin/${Date.now()}.${ext}`;
                  const { error } = await supabase.storage.from("listing-images").upload(path, file, { upsert: true });
                  if (error) { alert("خطأ رفع الصورة: " + error.message); return; }
                  const { data: pub } = supabase.storage.from("listing-images").getPublicUrl(path);
                  setNewItem((prev) => ({ ...prev, image_url: pub.publicUrl }));
                }}
                className="w-full border border-slate-300 rounded-xl p-2 text-xs bg-slate-50"
              />
              {newItem.image_url && (
                <img src={newItem.image_url} alt="Preview" className="mt-2 w-40 h-28 object-cover rounded-xl border border-slate-200" />
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
            >
              حفظ ونشر الآن
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
