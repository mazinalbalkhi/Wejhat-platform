"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { initialCountries } from "@/lib/translations";

type TabType = "overview" | "crm" | "approvals" | "revenues";

const CRM_STATUSES = [
  { id: "new", label: "🆕 جديد", color: "bg-blue-100 text-blue-900 border-blue-300" },
  { id: "contacted", label: "📞 تم التواصل", color: "bg-amber-100 text-amber-900 border-amber-300" },
  { id: "quoted", label: "📄 عرض السعر", color: "bg-purple-100 text-purple-900 border-purple-300" },
  { id: "confirmed", label: "✅ حجز مؤكد", color: "bg-emerald-100 text-emerald-900 border-emerald-300" },
  { id: "lost", label: "❌ لم يتم الحجز", color: "bg-rose-100 text-rose-900 border-rose-300" }
];

const REVENUE_TYPES: Record<string, string> = {
  commissions: "💼 عمولات حجوزات",
  ads: "📢 إعلانات ورعايات",
  subscriptions: "⭐ اشتراكات فنادق وشركاء"
};

export default function WejhatControlCenter() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>({
    stats: {
      dailyVisitors: 0,
      monthlyVisitors: 0,
      dailyPageViews: 0,
      monthlyPageViews: 0,
      whatsappClicksToday: 0,
      whatsappClicksMonth: 0,
      tripRequestsToday: 0,
      tripRequestsMonth: 0
    },
    topCountries: [],
    topCities: [],
    topHotels: [],
    leads: [],
    revenues: [],
    pendingListings: [],
    pendingReviews: []
  });

  // حالات CRM
  const [crmFilter, setCrmFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [showNewLeadModal, setShowNewLeadModal] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    customer_name: "",
    phone: "",
    source: "whatsapp_direct",
    country_slug: "georgia",
    interest_summary: "",
    deal_value: "",
    commission_value: "",
    admin_notes: ""
  });

  // حالات الإيرادات
  const [showNewRevModal, setShowNewRevModal] = useState(false);
  const [newRevForm, setNewRevForm] = useState({
    revenue_type: "commissions",
    title: "",
    amount: "",
    currency: "USD",
    client_or_partner: "",
    notes: ""
  });

  const getSavedPass = () => (typeof window !== "undefined" ? sessionStorage.getItem("wejhat_cc_pass") || "" : "");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("wejhat_cc_pass");
      if (saved) {
        setAuthenticated(true);
      }
    }
  }, []);

  const loadDashboard = async (overridePass?: unknown) => {
    setLoading(true);
    const activePass = typeof overridePass === "string" ? overridePass : getSavedPass();
    try {
      const res = await fetch("/api/control-center", {
        headers: { "x-admin-password": activePass }
      });
      if (res.status === 401) {
        sessionStorage.removeItem("wejhat_cc_pass");
        setAuthenticated(false);
        setAuthError("\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d\u0629");
        setLoading(false);
        return false;
      }
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setLoading(false);
        return true;
      }
    } catch {}
    setLoading(false);
    return false;
  };

  useEffect(() => {
    if (authenticated) {
      loadDashboard();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const ok = await loadDashboard(passInput);
    if (ok) {
      sessionStorage.setItem("wejhat_cc_pass", passInput);
      setAuthenticated(true);
    }
  };

  const getCountryName = (slug: string) => {
    const c = initialCountries.find((x) => x.slug === slug);
    return c ? c.name.ar : slug || "غير محدد";
  };

  const getCityName = (countrySlug: string, citySlug: string) => {
    const c = initialCountries.find((x) => x.slug === countrySlug);
    const city = c?.cities.find((ct) => ct.slug === citySlug);
    return city ? city.name.ar : citySlug || "غير محدد";
  };

  // تحديث حالة عميل في CRM
  const handleUpdateLead = async (id: string, updates: any) => {
    await fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": getSavedPass() },
      body: JSON.stringify({ action: "update_lead", id, updates })
    });
    loadDashboard();
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": getSavedPass() },
      body: JSON.stringify({ action: "create_lead", ...newLeadForm })
    });
    setShowNewLeadModal(false);
    setNewLeadForm({
      customer_name: "",
      phone: "",
      source: "whatsapp_direct",
      country_slug: "georgia",
      interest_summary: "",
      deal_value: "",
      commission_value: "",
      admin_notes: ""
    });
    loadDashboard();
  };

  const handleCreateRevenue = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": getSavedPass() },
      body: JSON.stringify({ action: "create_revenue", ...newRevForm })
    });
    setShowNewRevModal(false);
    setNewRevForm({
      revenue_type: "commissions",
      title: "",
      amount: "",
      currency: "USD",
      client_or_partner: "",
      notes: ""
    });
    loadDashboard();
  };

  const handleModerate = async (table: string, id: string, status: "approved" | "rejected") => {
    await fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": getSavedPass() },
      body: JSON.stringify({ action: "moderate_item", table, id, status })
    });
    loadDashboard();
  };

  if (!authenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#1B0733] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border-2 border-[#D4AF37] space-y-5 text-center"
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#2A0E4D] text-[#F5D77F] flex items-center justify-center text-3xl font-black shadow-lg">
            👑
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#2A0E4D]">وجهات كنترول سنتر</h1>
            <p className="text-xs text-slate-500 mt-1">لوحة التحكم الرئيسية وإدارة العملاء والإيرادات</p>
          </div>

          <input
            type="password"
            placeholder="أدخل كلمة مرور المدير..."
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            className="w-full rounded-2xl border border-purple-200 px-4 py-3 text-sm font-bold text-center focus:outline-none focus:border-[#2A0E4D]"
          />

          {authError && <p className="text-xs font-bold text-rose-600">{authError}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#2A0E4D] hover:bg-purple-950 text-[#F5D77F] font-extrabold text-sm cursor-pointer transition shadow-md"
          >
            دخول إلى الكنترول سنتر
          </button>
        </form>
      </div>
    );
  }

  // حسابات مالية سريعة
  const totalAdsRev = (data.revenues || [])
    .filter((r: any) => r.revenue_type === "ads")
    .reduce((sum: number, r: any) => sum + Number(r.amount || 0), 0);
  const totalSubsRev = (data.revenues || [])
    .filter((r: any) => r.revenue_type === "subscriptions")
    .reduce((sum: number, r: any) => sum + Number(r.amount || 0), 0);
  const totalCommRev = (data.revenues || [])
    .filter((r: any) => r.revenue_type === "commissions")
    .reduce((sum: number, r: any) => sum + Number(r.amount || 0), 0);
  const confirmedCrmCommissions = (data.leads || [])
    .filter((l: any) => l.status === "confirmed")
    .reduce((sum: number, l: any) => sum + Number(l.commission_value || 0), 0);
  const grandTotalRevenue = totalAdsRev + totalSubsRev + totalCommRev + confirmedCrmCommissions;

  const filteredLeads = (data.leads || []).filter((l: any) =>
    crmFilter === "all" ? true : l.status === crmFilter
  );

  const pendingCount = (data.pendingListings?.length || 0) + (data.pendingReviews?.length || 0);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F5FA] text-slate-900 pb-16">
      {/* الهيدر الرئيسي */}
      <header className="bg-[#2A0E4D] text-white border-b-2 border-[#D4AF37] sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D4AF37] text-[#2A0E4D] flex items-center justify-center text-xl font-black">
              👑
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#F5D77F]">وجهات كنترول سنتر</h1>
              <p className="text-xs text-purple-200">مركز القيادة الشامل — الإحصائيات، العملاء (CRM)، الموافقات، والإيرادات</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadDashboard}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-extrabold cursor-pointer transition"
            >
              🔄 تحديث البيانات
            </button>
            <Link
              href="/admin"
              className="px-3.5 py-2 rounded-xl bg-purple-800 hover:bg-purple-700 text-xs font-extrabold border border-purple-500"
            >
              ⚙️ إدارة المحتوى والصور
            </Link>
            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl bg-[#D4AF37] text-[#2A0E4D] text-xs font-black hover:opacity-90"
            >
              🌍 عرض المنصة
            </Link>
          </div>
        </div>

        {/* شريط التبويبات الرئيسية */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap gap-2 pb-3">
          {[
            { id: "overview", label: "📊 الإحصائيات والزوار" },
            { id: "crm", label: `👥 إدارة العملاء CRM (${data.leads?.length || 0})` },
            { id: "approvals", label: `⏳ طلبات الإضافة والموافقة (${pendingCount})` },
            { id: "revenues", label: `💰 الإيرادات والمالية ($${grandTotalRevenue.toLocaleString()})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as TabType)}
              className={
                "px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer " +
                (activeTab === tab.id
                  ? "bg-[#D4AF37] text-[#2A0E4D] shadow-md"
                  : "bg-white/10 text-white hover:bg-white/20")
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {loading ? (
          <div className="bg-white rounded-3xl p-12 text-center font-extrabold text-[#2A0E4D] shadow-xs">
            ⏳ جاري تحميل بيانات الكنترول سنتر الحية...
          </div>
        ) : (
          <>
            {/* ============================================================== */}
            {/* التبويب 1: الإحصائيات والزوار والأكثر مشاهدة */}
            {/* ============================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* بطاقات الأرقام الرئيسية */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">👥 الزوار (اليوم / الشهر)</p>
                    <p className="text-3xl font-black text-[#2A0E4D] mt-2">
                      {data.stats.dailyVisitors} <span className="text-base font-bold text-slate-400">/ {data.stats.monthlyVisitors}</span>
                    </p>
                    <p className="text-[11px] font-bold text-emerald-700 mt-1">
                      مشاهدات الصفحات: {data.stats.dailyPageViews} اليوم • {data.stats.monthlyPageViews} هذا الشهر
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">💬 النقرات على واتساب</p>
                    <p className="text-3xl font-black text-emerald-700 mt-2">
                      {data.stats.whatsappClicksToday} <span className="text-base font-bold text-slate-400">/ {data.stats.whatsappClicksMonth}</span>
                    </p>
                    <p className="text-[11px] font-bold text-slate-500 mt-1">اليوم / إجمالي الشهر الحالي</p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">🧳 طلبات الرحلات والاستفسارات</p>
                    <p className="text-3xl font-black text-purple-800 mt-2">
                      {data.stats.tripRequestsToday} <span className="text-base font-bold text-slate-400">/ {data.leads?.length || 0}</span>
                    </p>
                    <p className="text-[11px] font-bold text-purple-700 mt-1">
                      طلبات اليوم / إجمالي العملاء المسجلين في CRM
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-[#2A0E4D] to-purple-900 text-white rounded-3xl p-5 border border-[#D4AF37] shadow-xs">
                    <p className="text-xs font-bold text-purple-200">💰 إجمالي الإيرادات المسجلة</p>
                    <p className="text-3xl font-black text-[#F5D77F] mt-2">${grandTotalRevenue.toLocaleString()}</p>
                    <p className="text-[11px] font-bold text-purple-200 mt-1">
                      إعلانات + اشتراكات + عمولات مؤكدة
                    </p>
                  </div>
                </div>

                {/* أكثر الدول والمدن والفنادق مشاهدة */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* أكثر الدول مشاهدة */}
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
                    <h3 className="text-base font-black text-[#2A0E4D] flex items-center justify-between">
                      <span>🌍 أكثر الدول مشاهدة</span>
                      <span className="text-xs font-bold text-slate-400">هذا الشهر</span>
                    </h3>
                    {data.topCountries.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">ستظهر البيانات تلقائياً مع تصفح الزوار</p>
                    ) : (
                      <div className="space-y-2">
                        {data.topCountries.map((c: any, idx: number) => (
                          <div key={c.slug} className="flex items-center justify-between p-2.5 rounded-2xl bg-purple-50/60">
                            <span className="text-xs font-extrabold text-slate-800">
                              {idx + 1}. {getCountryName(c.slug)}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#2A0E4D] text-[#F5D77F] text-xs font-black">
                              {c.views} مشاهدة
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* أكثر المدن زيارة */}
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
                    <h3 className="text-base font-black text-[#2A0E4D] flex items-center justify-between">
                      <span>🏙️ أكثر المدن زيارة</span>
                      <span className="text-xs font-bold text-slate-400">هذا الشهر</span>
                    </h3>
                    {data.topCities.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">ستظهر المدن الأكثر زيارة هنا</p>
                    ) : (
                      <div className="space-y-2">
                        {data.topCities.map((ct: any, idx: number) => (
                          <div key={ct.city_slug + idx} className="flex items-center justify-between p-2.5 rounded-2xl bg-purple-50/60">
                            <div>
                              <p className="text-xs font-extrabold text-slate-800">
                                {idx + 1}. {getCityName(ct.country_slug, ct.city_slug)}
                              </p>
                              <p className="text-[10px] font-bold text-slate-500">{getCountryName(ct.country_slug)}</p>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-lg bg-purple-800 text-white text-xs font-black">
                              {ct.views} زيارة
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* أكثر الفنادق مشاهدة */}
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
                    <h3 className="text-base font-black text-[#2A0E4D] flex items-center justify-between">
                      <span>🏨 أكثر الفنادق مشاهدة</span>
                      <span className="text-xs font-bold text-slate-400">الأكثر طلباً</span>
                    </h3>
                    {data.topHotels.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">لا توجد بيانات فنادق بعد</p>
                    ) : (
                      <div className="space-y-2">
                        {data.topHotels.map((h: any, idx: number) => (
                          <div key={h.name + idx} className="flex items-center justify-between p-2.5 rounded-2xl bg-amber-50/60 border border-amber-100">
                            <div>
                              <p className="text-xs font-extrabold text-slate-900">
                                {idx + 1}. {h.name}
                              </p>
                              <p className="text-[10px] font-bold text-slate-500">
                                {getCountryName(h.country_slug)} - {getCityName(h.country_slug, h.city_slug)}
                              </p>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-lg bg-amber-200 text-amber-950 text-xs font-black">
                              {h.views} تفاعل
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* التبويب 2: نظام إدارة العملاء (CRM) */}
            {/* ============================================================== */}
            {activeTab === "crm" && (
              <div className="space-y-5">
                <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCrmFilter("all")}
                      className={
                        "px-3.5 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer " +
                        (crmFilter === "all" ? "bg-[#2A0E4D] text-[#F5D77F]" : "bg-slate-50 text-slate-700")
                      }
                    >
                      الكل ({data.leads.length})
                    </button>
                    {CRM_STATUSES.map((st) => {
                      const count = data.leads.filter((l: any) => l.status === st.id).length;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setCrmFilter(st.id)}
                          className={
                            "px-3.5 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer " +
                            (crmFilter === st.id ? "ring-2 ring-[#2A0E4D] " + st.color : st.color + " opacity-80")
                          }
                        >
                          {st.label} ({count})
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowNewLeadModal(true)}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                  >
                    + تسجيل عميل جديد يدوياً
                  </button>
                </div>

                {/* قائمة العملاء */}
                {filteredLeads.length === 0 ? (
                  <div className="bg-white rounded-3xl p-10 text-center text-sm font-bold text-slate-500 border border-purple-100">
                    لا يوجد عملاء في هذا التصنيف حالياً. أي عميل يصمّم رحلته عبر الموقع سيُحفظ هنا تلقائياً!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredLeads.map((lead: any) => {
                      const stObj = CRM_STATUSES.find((s) => s.id === lead.status) || CRM_STATUSES[0];
                      const cleanPhone = String(lead.phone || "").replace(/[^0-9]/g, "");
                      return (
                        <div key={lead.id} className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-base font-black text-[#2A0E4D]">{lead.customer_name}</h4>
                              <p className="text-xs font-bold text-slate-500 mt-0.5">
                                📱 {lead.phone || "بدون رقم"} • 🌍 {getCountryName(lead.country_slug)}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                المصدر: {lead.source === "trip_builder" ? "🧭 منشئ الرحلات" : "💬 واتساب / مباشر"} •{" "}
                                {new Date(lead.created_at).toLocaleString("ar-EG")}
                              </p>
                            </div>

                            <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${stObj.color}`}>
                              {stObj.label}
                            </span>
                          </div>

                          {lead.interest_summary && (
                            <p className="text-xs font-bold text-slate-700 bg-purple-50/70 p-2.5 rounded-xl">
                              🎯 الاهتمام: {lead.interest_summary}
                            </p>
                          )}

                          {/* تغيير المرحلة بسرعة */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-extrabold text-slate-500 ml-1">نقل المرحلة:</span>
                            {CRM_STATUSES.map((st) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => handleUpdateLead(lead.id, { status: st.id })}
                                className={
                                  "px-2.5 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer transition " +
                                  (lead.status === st.id
                                    ? "bg-[#2A0E4D] text-[#F5D77F] border-[#D4AF37]"
                                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100")
                                }
                              >
                                {st.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                            <div className="text-xs font-extrabold text-emerald-800">
                              قيمة الحجز: ${Number(lead.deal_value || 0)} • العمولة: ${Number(lead.commission_value || 0)}
                            </div>

                            <div className="flex items-center gap-2">
                              {cleanPhone && (
                                <a
                                  href={`https://wa.me/${cleanPhone}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
                                >
                                  💬 واتساب العميل
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => setSelectedLead(lead)}
                                className="px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 text-[#2A0E4D] text-xs font-extrabold cursor-pointer"
                              >
                                📝 التفاصيل والسعر
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* التبويب 3: طلبات الإضافة والموافقة */}
            {/* ============================================================== */}
            {activeTab === "approvals" && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-4">
                  <h3 className="text-base font-black text-[#2A0E4D]">
                    🏨 طلبات إضافة الفنادق والسائقين والمعالم المعلقة ({data.pendingListings?.length || 0})
                  </h3>

                  {(!data.pendingListings || data.pendingListings.length === 0) ? (
                    <p className="text-xs font-bold text-slate-400 py-4">لا توجد طلبات إضافة فنادق أو سائقين معلقة حالياً.</p>
                  ) : (
                    <div className="space-y-3">
                      {data.pendingListings.map((item: any) => (
                        <div key={item.id} className="p-4 rounded-2xl border border-purple-100 bg-purple-50/40 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#2A0E4D] text-[#F5D77F] text-[11px] font-extrabold">
                              {item.category}
                            </span>
                            <h4 className="text-sm font-black text-slate-900 mt-1">{item.name}</h4>
                            <p className="text-xs text-slate-600">
                              {getCountryName(item.country_slug)} - {getCityName(item.country_slug, item.city_slug)}
                            </p>
                            {item.details && <p className="text-xs text-slate-500 mt-1">{item.details}</p>}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleModerate("listings", item.id, "approved")}
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ✅ موافقة ونشر
                            </button>
                            <button
                              type="button"
                              onClick={() => handleModerate("listings", item.id, "rejected")}
                              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ❌ رفض
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* تقييمات المسافرين المعلقة */}
                <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-4">
                  <h3 className="text-base font-black text-[#2A0E4D]">
                    ⭐ تقييمات وصور المسافرين بانتظار الموافقة ({data.pendingReviews?.length || 0})
                  </h3>

                  {(!data.pendingReviews || data.pendingReviews.length === 0) ? (
                    <p className="text-xs font-bold text-slate-400 py-4">لا توجد تقييمات معلقة حالياً.</p>
                  ) : (
                    <div className="space-y-3">
                      {data.pendingReviews.map((rev: any) => (
                        <div key={rev.id} className="p-4 rounded-2xl border border-amber-100 bg-amber-50/40 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-black text-slate-900">
                              {rev.reviewer_name || "مسافر"} — التقييم: {rev.overall_score}/10
                            </p>
                            <p className="text-xs text-slate-600 mt-1">{rev.comment}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleModerate("reviews", rev.id, "approved")}
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ✅ اعتماد التقييم
                            </button>
                            <button
                              type="button"
                              onClick={() => handleModerate("reviews", rev.id, "rejected")}
                              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ❌ رفض
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* التبويب 4: الإيرادات والمالية */}
            {/* ============================================================== */}
            {activeTab === "revenues" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">📢 إيرادات الإعلانات</p>
                    <p className="text-2xl font-black text-[#2A0E4D] mt-1">${totalAdsRev.toLocaleString()}</p>
                  </div>
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">⭐ إيرادات الاشتراكات</p>
                    <p className="text-2xl font-black text-purple-800 mt-1">${totalSubsRev.toLocaleString()}</p>
                  </div>
                  <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
                    <p className="text-xs font-bold text-slate-500">💼 العمولات (مباشرة + CRM)</p>
                    <p className="text-2xl font-black text-emerald-700 mt-1">
                      ${(totalCommRev + confirmedCrmCommissions).toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-[#2A0E4D] text-white rounded-3xl p-5 border border-[#D4AF37] shadow-xs flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-purple-200">💰 الإجمالي الكلي</p>
                      <p className="text-2xl font-black text-[#F5D77F] mt-1">${grandTotalRevenue.toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNewRevModal(true)}
                      className="mt-3 w-full py-2 rounded-xl bg-[#D4AF37] text-[#2A0E4D] text-xs font-black cursor-pointer"
                    >
                      + إضافة إيراد جديد
                    </button>
                  </div>
                </div>

                {/* سجل الإيرادات */}
                <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
                  <h3 className="text-base font-black text-[#2A0E4D]">📑 سجل العمليات المالية والإيرادات</h3>
                  {(!data.revenues || data.revenues.length === 0) ? (
                    <p className="text-xs text-slate-400 py-4 text-center">لم تُسجّل عمليات مالية بعد. اضغط "+ إضافة إيراد جديد" للبدء.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs">
                        <thead>
                          <tr className="border-b border-purple-100 text-slate-500">
                            <th className="py-2.5 px-3">التاريخ</th>
                            <th className="py-2.5 px-3">النوع</th>
                            <th className="py-2.5 px-3">البيان</th>
                            <th className="py-2.5 px-3">الجهة / الشريك</th>
                            <th className="py-2.5 px-3">المبلغ</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.revenues.map((r: any) => (
                            <tr key={r.id} className="border-b border-slate-100 hover:bg-purple-50/40">
                              <td className="py-2.5 px-3 font-bold text-slate-500">{r.revenue_date}</td>
                              <td className="py-2.5 px-3 font-extrabold text-[#2A0E4D]">
                                {REVENUE_TYPES[r.revenue_type] || r.revenue_type}
                              </td>
                              <td className="py-2.5 px-3 font-bold text-slate-800">{r.title}</td>
                              <td className="py-2.5 px-3 text-slate-600">{r.client_or_partner || "-"}</td>
                              <td className="py-2.5 px-3 font-black text-emerald-700">
                                ${Number(r.amount).toLocaleString()} {r.currency}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* ============================================================== */}
      {/* نافذة تفاصيل وتعديل عميل CRM */}
      {/* ============================================================== */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#2A0E4D]">ملف العميل: {selectedLead.customer_name}</h3>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="text-xs font-extrabold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                ✕ إغلاق
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">قيمة العرض / الحجز ($)</label>
                <input
                  type="number"
                  value={selectedLead.deal_value || 0}
                  onChange={(e) => setSelectedLead({ ...selectedLead, deal_value: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">عمولة المنصة ($)</label>
                <input
                  type="number"
                  value={selectedLead.commission_value || 0}
                  onChange={(e) => setSelectedLead({ ...selectedLead, commission_value: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2 text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">ملاحظات المتابعة وعرض السعر:</label>
              <textarea
                rows={3}
                value={selectedLead.admin_notes || ""}
                onChange={(e) => setSelectedLead({ ...selectedLead, admin_notes: e.target.value })}
                placeholder="اكتب تفاصيل العرض المرسل للعميل أو موعد المتابعة..."
                className="w-full rounded-xl border border-slate-300 p-2.5 text-xs"
              />
            </div>

            {selectedLead.trip_details && Object.keys(selectedLead.trip_details).length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-3 text-xs space-y-1 border border-slate-200">
                <p className="font-black text-[#2A0E4D]">تفاصيل الرحلة المطلوبة:</p>
                <pre className="whitespace-pre-wrap font-sans text-slate-700">
                  {JSON.stringify(selectedLead.trip_details, null, 2)}
                </pre>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={async () => {
                  await handleUpdateLead(selectedLead.id, {
                    deal_value: Number(selectedLead.deal_value || 0),
                    commission_value: Number(selectedLead.commission_value || 0),
                    admin_notes: selectedLead.admin_notes || ""
                  });
                  setSelectedLead(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#2A0E4D] text-[#F5D77F] text-xs font-black cursor-pointer"
              >
                حفظ التحديثات
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* نافذة إضافة عميل CRM يدوياً */}
      {/* ============================================================== */}
      {showNewLeadModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleCreateLead} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
            <h3 className="text-lg font-black text-[#2A0E4D]">+ تسجيل عميل جديد في CRM</h3>
            <input
              required
              type="text"
              placeholder="اسم العميل *"
              value={newLeadForm.customer_name}
              onChange={(e) => setNewLeadForm({ ...newLeadForm, customer_name: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            />
            <input
              type="text"
              placeholder="رقم الواتساب / الهاتف"
              value={newLeadForm.phone}
              onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            />
            <select
              value={newLeadForm.country_slug}
              onChange={(e) => setNewLeadForm({ ...newLeadForm, country_slug: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            >
              {initialCountries.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name.ar}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="ملخص الطلب (مثال: رحلة عائلية 7 أيام جورجيا)"
              value={newLeadForm.interest_summary}
              onChange={(e) => setNewLeadForm({ ...newLeadForm, interest_summary: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewLeadModal(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#2A0E4D] text-[#F5D77F] text-xs font-black cursor-pointer"
              >
                حفظ العميل
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ============================================================== */}
      {/* نافذة إضافة إيراد مالي جديد */}
      {/* ============================================================== */}
      {showNewRevModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleCreateRevenue} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-3 shadow-2xl">
            <h3 className="text-lg font-black text-[#2A0E4D]">+ تسجيل إيراد مالي جديد</h3>
            <select
              value={newRevForm.revenue_type}
              onChange={(e) => setNewRevForm({ ...newRevForm, revenue_type: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            >
              <option value="commissions">💼 عمولات حجوزات</option>
              <option value="ads">📢 إعلانات ورعايات</option>
              <option value="subscriptions">⭐ اشتراكات فنادق وشركاء</option>
            </select>
            <input
              required
              type="text"
              placeholder="عنوان الإيراد (مثال: اشتراك باقة مميزة فندق نيو تيفليس)"
              value={newRevForm.title}
              onChange={(e) => setNewRevForm({ ...newRevForm, title: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            />
            <input
              required
              type="number"
              placeholder="المبلغ بالدولار ($)"
              value={newRevForm.amount}
              onChange={(e) => setNewRevForm({ ...newRevForm, amount: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs font-bold"
            />
            <input
              type="text"
              placeholder="اسم الشريك / الفندق / العميل"
              value={newRevForm.client_or_partner}
              onChange={(e) => setNewRevForm({ ...newRevForm, client_or_partner: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewRevModal(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#2A0E4D] text-[#F5D77F] text-xs font-black cursor-pointer"
              >
                حفظ الإيراد
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}