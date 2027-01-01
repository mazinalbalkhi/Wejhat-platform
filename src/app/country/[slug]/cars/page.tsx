"use client";

import { Suspense, useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";

// عدّل رقم الواتساب هنا بالصيغة الدولية بدون + أو مسافات
const WHATSAPP_NUMBER = "971505101514";

interface CarRental {
  id: string;
  country_slug: string;
  brand: string;
  model: string;
  year: number;
  car_type: string;
  fuel_type: string;
  price_per_day: number;
  description?: string;
  image_url?: string;
  is_available: boolean;
}

function CarRentalsContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = (params?.slug as string) || "georgia";
  const rawLang = String(searchParams.get("lang") || "ar");
  const validLangs = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];
  const lang = validLangs.includes(rawLang) ? rawLang : "ar";
  const t = { dir: lang === "ar" ? "rtl" : "ltr", brandName: lang === "ar" ? "وجهات" : "Wejhat" };

  const [cars, setCars] = useState<CarRental[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTerms, setShowTerms] = useState(false);

  const [selectedType, setSelectedType] = useState("الكل");
  const [selectedFuel, setSelectedFuel] = useState("الكل");
  const [selectedBrand, setSelectedBrand] = useState("الكل");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [sortPrice, setSortPrice] = useState<"asc" | "desc" | "rating">("asc");

  useEffect(() => {
    async function fetchCars() {
      setLoading(true);
      const { data, error } = await supabase
        .from("car_rentals")
        .select("*")
        .eq("country_slug", slug)
        .eq("is_available", true)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setCars(data);
      }
      setLoading(false);
    }
    fetchCars();
  }, [slug]);

  const brands = useMemo(() => {
    const unique = Array.from(new Set(cars.map((c) => c.brand)));
    return ["الكل", ...unique];
  }, [cars]);

  const carTypes = ["الكل", "سيدان", "دفع رباعي", "عائلية", "فاخرة"];
  const fuelTypes = ["الكل", "هايبرد", "بنزين", "ديزل", "كهرباء"];

  const filteredCars = useMemo(() => {
    return cars
      .filter((car) => {
        if (selectedType !== "الكل" && car.car_type !== selectedType) return false;
        if (selectedFuel !== "الكل" && car.fuel_type !== selectedFuel) return false;
        if (selectedBrand !== "الكل" && car.brand !== selectedBrand) return false;
        if (yearFrom && car.year < Number(yearFrom)) return false;
        if (priceFrom && car.price_per_day < Number(priceFrom)) return false;
        if (priceTo && car.price_per_day > Number(priceTo)) return false;
        if (yearTo && car.year > Number(yearTo)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortPrice === "asc") return a.price_per_day - b.price_per_day;
        if (sortPrice === "desc") return b.price_per_day - a.price_per_day;
        return (b as any).rating - (a as any).rating || b.year - a.year;
      });
  }, [cars, selectedType, selectedFuel, selectedBrand, yearFrom, yearTo, priceFrom, priceTo, sortPrice]);

  const resetFilters = () => {
    setSelectedType("الكل");
    setSelectedFuel("الكل");
    setSelectedBrand("الكل");
    setYearFrom("");
    setYearTo("");
    setPriceFrom("");
    setPriceTo("");
    setSortPrice("asc");
  };

  const hasActiveFilters =
    selectedType !== "الكل" ||
    Boolean(priceFrom) ||
    Boolean(priceTo) ||
    selectedFuel !== "الكل" ||
    selectedBrand !== "الكل" ||
    yearFrom !== "" ||
    yearTo !== "";

  return (
    <div dir={t.dir || "rtl"} className="min-h-screen bg-[#FAF8FC] text-slate-900 font-[family-name:var(--font-cairo)]">
      {/* هيدر منصة وجهات */}
      <header className="bg-white/95 backdrop-blur-md border-b border-purple-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={"/?lang=" + lang}>
              <BrandLogo brandName={t.brandName || "وجهات"} />
            </Link>
            <span className="text-purple-200">/</span>
            <Link
              href={`/country/${slug}?lang=${lang}`}
              className="text-xs sm:text-sm font-bold text-slate-600 hover:text-purple-900 transition"
            >
              جورجيا
            </Link>
            <span className="text-purple-200">/</span>
            <span className="text-xs sm:text-sm font-extrabold text-purple-900 bg-purple-50 px-2.5 py-1 rounded-lg">
              تأجير السيارات
            </span>
          </div>
          <Link
            href={`/country/${slug}?lang=${lang}`}
            className="text-xs font-extrabold text-purple-800 bg-purple-50 hover:bg-purple-100 px-3.5 py-2 rounded-xl transition"
          >
            &larr; العودة إلى جورجيا
          </Link>
        </div>
      </header>

      {/* Hero Banner ملكي بنفس هوية وجهات */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1E0B36] via-[#3B1266] to-[#581C87] text-white py-16 px-4">
        {/* زخارف خلفية ناعمة */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#C9A227]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 text-amber-200 text-xs font-extrabold shadow-xs">
              ✦ منصة وجهات • تأجير سيارات معتمد في جورجيا
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              تأجير السيارات <span className="text-[#C9A227]">بدون سائق</span>
            </h1>
            <p className="text-purple-100/90 text-sm sm:text-base leading-relaxed">
              تصفّح أحدث السيارات المتوفرة في جورجيا بأسعار يومية واضحة، مع تأمين شامل، كيلومترات مفتوحة، وناقل حركة أوتوماتيك بالكامل، واحجز سيارتك مباشرةً عبر الواتساب.
            </p>

            {/* زر الشروط والأحكام */}
            <div className="pt-2">
              <button
                onClick={() => setShowTerms(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#C9A227] hover:bg-amber-400 text-[#1E0B36] text-xs sm:text-sm font-black shadow-lg hover:shadow-xl transition cursor-pointer"
              >
                <span>📋</span>
                <span>الشروط والأحكام</span>
              </button>
            </div>
          </div>

          {/* بطاقة إحصائية سريعة */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-center min-w-[200px] shadow-xl">
            <div className="text-4xl mb-2">🚘</div>
            <div className="text-3xl font-black text-[#C9A227]">{cars.length}</div>
            <div className="text-xs font-bold text-purple-100 mt-1">سيارة متاحة للحجز الآن</div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 -mt-8 pb-16 relative z-10 space-y-8">
        {/* شريط الفلاتر الفخم */}
        <section className="bg-white p-6 rounded-3xl shadow-xl shadow-purple-900/5 border border-purple-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-purple-50">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#2A0E4D] text-[#C9A227] flex items-center justify-center text-sm">
                ⚙️
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-[#2A0E4D]">
                فلترة السيارات المتاحة
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500">
                النتائج: <span className="text-purple-800 font-black">{filteredCars.length}</span>
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 underline cursor-pointer"
                >
                  إعادة تعيين
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">نوع السيارة</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              >
                {carTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">نوع الوقود</label>
              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              >
                {fuelTypes.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">شركة الصنع</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">من سنة</label>
              <input
                type="number"
                placeholder="مثال: 2014"
                value={yearFrom}
                onChange={(e) => setYearFrom(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">إلى سنة</label>
              <input
                type="number"
                placeholder="مثال: 2024"
                value={yearTo}
                onChange={(e) => setYearTo(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              />
            </div>

                        <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">السعر من ($)</label>
              <input
                type="number"
                min="0"
                placeholder="مثال: 30"
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">السعر إلى ($)</label>
              <input
                type="number"
                min="0"
                placeholder="مثال: 100"
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">الترتيب حسب السعر</label>
              <select
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value as "asc" | "desc" | "rating")}
                className="w-full rounded-xl border border-purple-100 bg-[#FAF8FC] focus:border-[#C9A227] focus:outline-none px-3 py-2.5 text-sm font-semibold transition"
              >
                <option value="asc">الأقل سعراً</option>
                <option value="desc">الأعلى سعراً</option>
                <option value="rating">الأعلى تقييماً</option>
              </select>
            </div>
          </div>
        </section>

        {/* عرض السيارات */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-3xl border border-purple-100 overflow-hidden animate-pulse">
                <div className="h-56 bg-purple-100/60" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-purple-100 rounded-lg w-2/3" />
                  <div className="h-4 bg-purple-50 rounded-lg w-1/2" />
                  <div className="h-10 bg-purple-100/80 rounded-xl w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="relative overflow-hidden bg-white rounded-3xl border border-purple-100 p-12 text-center shadow-sm">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-purple-50/40 to-transparent" />
            <div className="relative max-w-md mx-auto space-y-4">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-purple-50 border border-purple-100 flex items-center justify-center text-4xl shadow-xs">
                🚗
              </div>
              <h3 className="text-xl font-extrabold text-[#2A0E4D]">
                {hasActiveFilters ? "لا توجد سيارات مطابقة للفلاتر المختارة" : "قريباً جداً... سيتم إضافة أسطول السيارات!"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {hasActiveFilters
                  ? "جرّب توسيع نطاق سنة الصنع أو تغيير نوع السيارة لتشوف خيارات أكثر."
                  : "تقدر تتواصل معنا مباشرةً عبر الواتساب للاستفسار عن السيارات المتوفرة حالياً والحجز الفوري."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="px-5 py-2.5 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold text-sm transition cursor-pointer"
                  >
                    عرض كل السيارات
                  </button>
                )}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("مرحباً، أرغب بالاستفسار عن السيارات المتوفرة للتأجير في جورجيا.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition"
                >
                  💬 استفسر عبر واتساب
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCars.map((car) => {
              const whatsappMsg = encodeURIComponent(
                `مرحباً، أرغب بحجز سيارة ${car.brand} ${car.model} موديل ${car.year} بسعر $${car.price_per_day}/يوم.`
              );
              const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`;

              return (
                <div
                  key={car.id}
                  className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-purple-900/10 border border-purple-100 hover:border-[#C9A227] overflow-hidden flex flex-col transition duration-300 hover:-translate-y-1.5"
                >
                  {/* صورة السيارة مع وسم السعر العائم */}
                  <div className="relative h-56 bg-[#1E0B36] overflow-hidden">
                    {car.image_url ? (
                      <img
                        src={car.image_url}
                        alt={`${car.brand} ${car.model}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#2A0E4D] to-[#4C1D95] flex flex-col items-center justify-center text-purple-200 gap-2">
                        <span className="text-4xl">🚘</span>
                        <span className="text-xs font-bold">صورة السيارة قيد الإضافة</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E0B36]/80 via-transparent to-transparent" />

                    {/* شارة السعر الذهبية */}
                    <div className="absolute top-3.5 left-3.5 bg-[#2A0E4D]/90 backdrop-blur-md border border-[#C9A227]/60 text-[#C9A227] px-3.5 py-1.5 rounded-2xl shadow-lg">
                      <span className="text-lg font-black">${car.price_per_day}</span>
                      <span className="text-[11px] font-bold text-purple-100"> / يوم</span>
                    </div>

                    {/* شارة السنة */}
                    <div className="absolute bottom-3 right-3.5 bg-white/95 text-[#2A0E4D] px-3 py-1 rounded-xl text-xs font-black shadow-sm">
                      موديل {car.year}
                    </div>
                  </div>

                  {/* تفاصيل السيارة */}
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="text-xl font-extrabold text-[#2A0E4D] mb-2.5">
                      {car.brand} {car.model}
                    </h2>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-purple-50 border border-purple-100 text-purple-900 px-3 py-1 rounded-full font-bold">
                        {car.car_type}
                      </span>
                      <span className="text-xs bg-emerald-50 border border-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold">
                        {car.fuel_type}
                      </span>
                      <span className="text-xs bg-amber-50 border border-amber-200/70 text-amber-900 px-3 py-1 rounded-full font-bold">
                        أوتوماتيك
                      </span>
                      <span className="text-xs bg-sky-50 border border-sky-200/70 text-sky-900 px-3 py-1 rounded-full font-bold">
                        تأمين شامل
                      </span>
                    </div>

                    {car.description && (
                      <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                        {car.description}
                      </p>
                    )}

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto w-full text-center bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                    >
                      <span>💬</span>
                      <span>تواصل للحجز عبر واتساب</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      
        
      </main>
    
      {/* نافذة الشروط والأحكام (Modal) */}
      {showTerms && (
        <div
          className="fixed inset-0 z-50 bg-[#1E0B36]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowTerms(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-purple-100 p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* رأس النافذة */}
            <div className="flex items-center justify-between border-b border-purple-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#2A0E4D] text-[#C9A227] flex items-center justify-center text-lg">
                  📋
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-[#2A0E4D]">
                    الشروط والأحكام
                  </h2>
                  <p className="text-xs text-slate-500">
                    أوتوماتيك بالكامل • تأمين شامل • حجز فوري عبر واتساب
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTerms(false)}
                className="w-9 h-9 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-black flex items-center justify-center cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            {/* محتوى الشروط */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">🛡️ التأمين الشامل</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  السيارة مؤمنة تأميناً شاملاً لراحتك وأمانك طوال فترة الرحلة.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">💰 الوديعة المستردة</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  يُدفع مبلغ تأمين (وديعة) مسترد بالكامل يُعاد للعميل آخر الرحلة عند إرجاع السيارة سليمة وخالية من المخالفات.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">♾️ الكيلومترات</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  الحد اليومي للكيلومترات مفتوح بالكامل، تنقّل بحرية في جميع أنحاء جورجيا.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">⛽ سياسة الوقود</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  تُستلم السيارة وتُسلّم بنفس مستوى الوقود الموجود عند الاستلام.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">🪪 العمر والوثائق</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  العمر الأدنى للسائق 21 سنة، مع إبراز جواز سفر ساري ورخصة قيادة سارية المفعول عند الاستلام.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">📍 الاستلام والتسليم</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  الاستلام من موقعنا مجاني. تتوفر خدمة التوصيل للمطار أو الفندق مقابل رسوم إضافية تُحدّد عبر واتساب.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1 sm:col-span-2">
                <div className="text-sm font-extrabold text-[#2A0E4D]">📸 المخالفات والكاميرات</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  يتحمل المستأجر كافة مخالفات المرور والرادار والكاميرات المسجّلة خلال فترة الإيجار.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1 sm:col-span-2">
                <div className="text-sm font-extrabold text-amber-950">⚠️ تنبيه مهم في حال وقوع حادث</div>
                <p className="text-xs text-amber-900 leading-relaxed">
                  يجب عدم تحريك السيارة من مكانها والاتصال بالشرطة وشركة التأمين فوراً لاستخراج تقرير رسمي، لأن التأمين الشامل يشترط وجود التقرير لتغطية الأضرار.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowTerms(false)}
                className="px-6 py-2.5 rounded-2xl bg-[#2A0E4D] hover:bg-purple-900 text-white text-sm font-bold cursor-pointer transition"
              >
                فهمت، إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CarRentalsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FAF8FC] text-purple-900 font-bold">جاري التحميل...</div>}>
      <CarRentalsContent />
    </Suspense>
  );
}










