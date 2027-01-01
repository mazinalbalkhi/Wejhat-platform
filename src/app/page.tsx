"use client";
import { supabase } from "@/lib/supabase";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { translations, initialCountries, ACTIVE_COUNTRY_SLUGS, type Language } from "@/lib/translations";
import LanguageSelector from "@/components/LanguageSelector";
import MemberAuthButton from "@/components/MemberAuthButton";
import BrandLogo from "@/components/BrandLogo";
import SocialProofBar from "@/components/SocialProofBar";

const COUNTRY_IMAGES: Record<string, string> = {
  georgia: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1400&q=80",
  azerbaijan: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1400&q=80",
  turkey: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=80"
};

function HomeContent() {
  const searchParams = useSearchParams();
  const rawLang = String(searchParams.get("lang") || "ar");
  const validLangs: Language[] = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];
  const initialLang: Language = validLangs.includes(rawLang as Language) ? (rawLang as Language) : "ar";

  const [lang, setLang] = useState<Language>(initialLang);

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = localStorage.getItem("preferred_lang") as Language | null;
        if (saved && saved in translations && saved !== lang) {
          setLang(saved);
        }
      } catch {}
    };
    syncLang();
    window.addEventListener("pageshow", syncLang);
    window.addEventListener("storage", syncLang);
    window.addEventListener("wejhat_lang_change", syncLang);
    return () => {
      window.removeEventListener("pageshow", syncLang);
      window.removeEventListener("storage", syncLang);
      window.removeEventListener("wejhat_lang_change", syncLang);
    };
  }, [lang]);
  const [search, setSearch] = useState("");
  const [visitorCount, setVisitorCount] = useState(1240);

  useEffect(() => {
    async function syncVisitorCount() {
      try {
        const storageKey = "wejhat_visitor_counted_v2";
        const alreadyCounted = localStorage.getItem(storageKey);

        if (!alreadyCounted) {
          localStorage.setItem(storageKey, "1");
          const { data, error } = await supabase.rpc("increment_visitor_count");
          if (!error && typeof data === "number") {
            setVisitorCount(data);
            return;
          }
        }

        const { data, error } = await supabase
          .from("site_stats")
          .select("visitor_count")
          .eq("id", "main")
          .single();

        if (!error && data && typeof data.visitor_count === "number") {
          setVisitorCount(data.visitor_count);
        }
      } catch {}
    }

    syncVisitorCount();
  }, []);
  const [showSuggestCountry, setShowSuggestCountry] = useState(false);
  const t = translations[lang] || translations.en;

    const getCountryFlagUrl = (country: any) => {
    const key = String(country?.slug || country?.id || "").toLowerCase().trim();
    const isoMap: Record<string, string> = {
      georgia: "ge",
      azerbaijan: "az",
      turkey: "tr",
      turkiye: "tr",
      qatar: "qa",
      uae: "ae",
      "united-arab-emirates": "ae",
      "saudi-arabia": "sa",
      saudi: "sa",
      thailand: "th",
      malaysia: "my",
      indonesia: "id",
      maldives: "mv",
      austria: "at",
      switzerland: "ch",
      italy: "it",
      france: "fr",
      spain: "es",
      egypt: "eg",
      jordan: "jo",
      lebanon: "lb",
      oman: "om",
      kuwait: "kw",
      bahrain: "bh",
      morocco: "ma",
      tunisia: "tn",
      greece: "gr",
      germany: "de",
      uk: "gb",
      usa: "us",
      japan: "jp",
      "south-korea": "kr"
    };
    const code = isoMap[key] || (country?.code ? String(country.code).toLowerCase() : "");
    return code ? `https://flagcdn.com/w80/${code}.png` : "";
  };

  const getCountryCardImage = (country: any) => {
    const key = (country?.slug || country?.id || "").toLowerCase();
    const customMap: Record<string, string> = {
    "qatar": "/images/destinations/qatar-lusail.jpg?v=3",
    "doha": "/images/destinations/doha-souq-waqif.jpg?v=3",
    "uae": "/images/destinations/uae.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "abu-dhabi": "/images/destinations/abu-dhabi.jpg",
    "saudi-arabia": "/images/destinations/saudi-arabia.jpg",
    "riyadh": "/images/destinations/riyadh.jpg",
    "jeddah": "/images/destinations/jeddah.jpg",
    "alula": "/images/destinations/alula.jpg",
    "thailand": "/images/destinations/thailand.jpg",
    "bangkok": "/images/destinations/bangkok.jpg",
    "phuket": "/images/destinations/phuket.jpg",
    "malaysia": "/images/destinations/malaysia.jpg",
    "kuala-lumpur": "/images/destinations/kuala-lumpur.jpg",
    "langkawi": "/images/destinations/langkawi.jpg",
    "indonesia": "/images/destinations/indonesia.jpg",
    "bali": "/images/destinations/bali.jpg",
    "jakarta": "/images/destinations/jakarta.jpg",
    "maldives": "/images/destinations/maldives.jpg",
    "male": "/images/destinations/male.jpg",
    "austria": "/images/destinations/austria.jpg",
    "vienna": "/images/destinations/vienna.jpg",
    "zell-am-see": "/images/destinations/zell-am-see.jpg",
    "switzerland": "/images/destinations/switzerland.jpg",
    "interlaken": "/images/destinations/interlaken.jpg",
    "zurich": "/images/destinations/zurich.jpg",
    "italy": "/images/destinations/italy.jpg",
    "rome": "/images/destinations/rome.jpg",
    "milan": "/images/destinations/milan.jpg",
    "france": "/images/destinations/france.jpg",
    "paris": "/images/destinations/paris.jpg",
    "nice": "/images/destinations/nice.jpg",
    "spain": "/images/destinations/spain.jpg",
    "barcelona": "/images/destinations/barcelona.jpg",
    "madrid": "/images/destinations/madrid.jpg",
    };
    if (customMap[key]) return customMap[key];
    return country?.image || country?.coverImage || country?.heroImage || country?.banner || country?.photo || "";
  };

  const tickerItems = [
    "استكشف العالم معنا ✦ المصداقية رقم واحد ✦ المصدر الأول للسياحة الموثوقة",
    "✦",
    "EXPLORE THE WORLD WITH US • #1 IN CREDIBILITY • YOUR #1 TRUSTED TRAVEL SOURCE",
    "✦",
    "DÜNYAYI BİZİMLE KEŞFEDİN • GÜVENİLİRLİKTE BİR NUMARA • 1 NUMARALI GÜVENİLİR SEYAHAT KAYNAĞI",
    "✦",
    "UTFORSKA VÄRLDEN MED OSS • NUMMER ETT INOM TROVÄRDIGHET • DIN #1 PÅLITLIGA RESEKÄLLA",
    "✦",
    "აღმოაჩინე სამყარო ჩვენთან ერთად • სანდოობა ნომერ პირველი • პირველი სანდო ტურისტული წყარო",
    "✦",
    "ОТКРЫВАЙТЕ МИР С НАМИ • ДОВЕРИЕ НОМЕР ОДИН • ИСТОЧНИК №1 ДЛЯ ПУТЕШЕСТВЕННИКОВ",
    "✦",
    "与我们一起探索世界 • 信誉第一 • 值得信赖的首选旅游指南",
    "✦",
    "हमारे साथ दुनिया की खोज करें • विश्वसनीयता में नंबर एक • आपका नंबर 1 भरोसेमंद यात्रा स्रोत",
    "✦"
  ];
useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const handleSelectLanguage = (nextLang: Language) => {
    setLang(nextLang);
    document.documentElement.dir = translations[nextLang].dir;
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem("preferred_lang", nextLang);
      window.dispatchEvent(new Event("wejhat_lang_change"));
    } catch {}
  };

  const visibleCountries = initialCountries.filter((c) => ACTIVE_COUNTRY_SLUGS.includes(c.slug));
  const filteredCountries = visibleCountries.filter((c) =>
    Object.values(c.name).some((val) => val.toLowerCase().includes(search.toLowerCase()))
  );
return (
    <div
      dir={t.dir}
      className={
        "min-h-screen flex flex-col bg-[#F6F2FA] text-slate-900 overflow-x-hidden " +
        (lang === "ar"
          ? "font-[family-name:var(--font-cairo)]"
          : "font-[family-name:var(--font-jakarta)]")
      }
    >
      {/* الشريط العلوي */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-2">
          <Link href={"/?lang=" + lang}>
            <BrandLogo brandName={t.brandName} tagline={t.brandTagline} />
          </Link>

          <div className="flex items-center gap-2"><MemberAuthButton lang={lang} /><LanguageSelector lang={lang} onChange={handleSelectLanguage} /></div>
        </div>
      </header>

      <main className="flex-1">
        {/* القسم الترحيبي */}
        <section className="group relative overflow-hidden bg-[#2A0E4D] text-white py-20 sm:py-28 px-4">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=85"
            alt="Scenic Nature and Travel"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A0E4D]/45 via-black/25 to-[#2A0E4D]/55 pointer-events-none" />

          <div className="relative max-w-4xl mx-auto text-center space-y-5">
            

            <h1
                style={{
                  fontFamily: lang === "ar" ? "'Aref Ruqaa', serif" : "'Playfair Display', serif",
                }}
                className="text-center mx-auto max-w-4xl py-2 drop-shadow-[0_6px_22px_rgba(0,0,0,0.75)]"
              >
                <span className="block text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-b from-[#FFF3C4] via-[#DFB943] to-[#B88A1E] bg-clip-text text-transparent leading-snug">
                  {t.hero.title}
                </span>
              </h1>
              {/* شريط الخدمات المختصر */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-5 mb-6 max-w-5xl mx-auto px-2">
                {([
                  {
                    icon: "🏨",
                    label: { ar: "حجوزات فنادق", en: "Hotel Bookings", tr: "Otel Rezervasyonu", sv: "Hotellbokningar", ka: "სასტუმროები", ru: "Бронирование отелей", zh: "酒店预订", hi: "होटल बुकिंग" }
                  },
                  {
                    icon: "🏡",
                    label: { ar: "حجوزات أكواخ", en: "Cabin Bookings", tr: "Dağ Evi / Kulübe", sv: "Stugbokningar", ka: "კოტეჯები", ru: "Бронирование коттеджей", zh: "木屋预订", hi: "कॉटेज बुकिंग" }
                  },
                  {
                    icon: "🏖️",
                    label: { ar: "حجوزات منتجعات", en: "Resort Bookings", tr: "Tatil Köyü / Resort", sv: "Resortbokningar", ka: "კურორტები", ru: "Бронирование курортов", zh: "度假村预订", hi: "रिसॉर्ट बुकिंग" }
                  },
                  {
                    icon: "🗺️",
                    label: { ar: "جولات سياحية", en: "Private Tours", tr: "Özel Turlar", sv: "Privata Turer", ka: "ტურები", ru: "Туры", zh: "私人定制游", hi: "निजी टूर" }
                  },
                  {
                    icon: "🚗",
                    label: { ar: "تأجير سيارات", en: "Car Rentals", tr: "Araç Kiralama", sv: "Biluthyrning", ka: "ავტო გაქირავება", ru: "Аренда авто", zh: "租车服务", hi: "कार किराया" }
                  },
                  {
                    icon: "🚘",
                    label: { ar: "سائقين معتمدين", en: "Verified Drivers", tr: "Onaylı Şoförler", sv: "Verifierade Förare", ka: "დამოწმებული მძღოლები", ru: "Проверенные водители", zh: "认证司机", hi: "सत्यापित ड्राइवर" }
                  },
                  {
                    icon: "🛡️",
                    label: { ar: "تأمين سفر", en: "Travel Insurance", tr: "Seyahat Sigortası", sv: "Reseförsäkring", ka: "სამოგზაურო დაზღვევა", ru: "Страховка", zh: "旅游保险", hi: "यात्रा बीमा" }
                  },
                  {
                    icon: "🏛️",
                    label: { ar: "معالم سياحية", en: "Attractions", tr: "Turistik Yerler", sv: "Sevärdheter", ka: "ღირსშესანიშნაობები", ru: "Достопримечательности", zh: "旅游景点", hi: "पर्यटन स्थल" }
                  },
                  {
                    icon: "🍽️",
                    label: { ar: "مطاعم", en: "Restaurants", tr: "Restoranlar", sv: "Restauranger", ka: "რესტორნები", ru: "Рестораны", zh: "餐厅", hi: "रेस्तरां" }
                  },
                  {
                    icon: "☕",
                    label: { ar: "كافيهات", en: "Cafes", tr: "Kafeler", sv: "Kaféer", ka: "კაფეები", ru: "Кафе", zh: "咖啡馆", hi: "कैफ़े" }
                  },
                  {
                    icon: "🛍️",
                    label: { ar: "مولات", en: "Malls", tr: "Alışveriş Merkezleri", sv: "Köpcentrum", ka: "მოლები", ru: "Торговые центры", zh: "购物中心", hi: "मॉल" }
                  }
                ]).map((service, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 text-[#FFF3C4] bg-white/5 border border-[#DFB943]/35 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.3)] hover:border-[#DFB943]/70 hover:bg-[#DFB943]/15 transition-all"
                  >
                    <span className="text-sm sm:text-base">{service.icon}</span>
                    <span>{(service.label as Record<string, string>)[lang] || service.label.en}</span>
                  </span>
                ))}
              </div>

            

            

      
          </div>
        </section>

            <div dir="ltr" className="w-full bg-[#2A0E4D] border-y border-purple-800/60 py-3 overflow-hidden select-none relative">
        <style>{`
          @keyframes wejhatScrollContinuous {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          .wejhat-ticker-track {
            display: flex !important;
            width: max-content !important;
            will-change: transform;
            animation: wejhatScrollContinuous 42s linear infinite !important;
          }
          .wejhat-ticker-track:hover {
            animation-play-state: paused !important;
          }
        `}</style>
        <div className="wejhat-ticker-track flex items-center gap-6 text-xs sm:text-sm font-extrabold tracking-wide text-[#C9A227]">
          {[...tickerItems, ...tickerItems].map((word, idx) => (
            <span
              key={idx}
              className={word === "✦" ? "text-purple-400" : "whitespace-nowrap"}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      

        {/* شريط متحرك بأسماء الدول بأحرف متباعدة */}
        

        <SocialProofBar countriesCount={15} lang={lang} />

        {/* قسم الدول الثلاث مع خلفية متحركة وأحرف متباعدة */}
        <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* موزاييك دمشقي ثابت في الخلفية مع سريان ضوئي ناعم داخل خطوط الشكل نفسه */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 overflow-hidden"
          >
            <svg className="w-full h-full opacity-[0.16]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="damascene-static-flow" width="96" height="96" patternUnits="userSpaceOnUse">
                  {/* الإطار الثابت */}
                  <rect x="2" y="2" width="92" height="92" fill="none" stroke="#C9A227" strokeWidth="0.8" strokeOpacity="0.4" />

                  {/* نجمة الموزاييك الدمشقي الثابتة */}
                  <polygon
                    points="48,10 59,30 82,30 70,48 82,66 59,66 48,86 37,66 14,66 26,48 14,30 37,30"
                    fill="#2A0E4D"
                    fillOpacity="0.06"
                    stroke="#2A0E4D"
                    strokeWidth="0.9"
                    strokeOpacity="0.35"
                  />

                  {/* حركة سريان ذهبية تسري على أضلاع النجمة الدمشقية نفسها */}
                  <polygon
                    points="48,10 59,30 82,30 70,48 82,66 59,66 48,86 37,66 14,66 26,48 14,30 37,30"
                    fill="none"
                    stroke="#C9A227"
                    strokeWidth="1.5"
                    className="animate-damascene-flow"
                  />

                  {/* قلب الموزاييك الدمشقي الثابت */}
                  <polygon
                    points="48,22 56,37 72,37 64,48 72,59 56,59 48,74 40,59 24,59 32,48 24,37 40,37"
                    fill="#C9A227"
                    fillOpacity="0.14"
                    stroke="#C9A227"
                    strokeWidth="0.8"
                    strokeOpacity="0.4"
                  />

                  {/* حركة سريان بنفسجية عكسية داخل قلب النجمة */}
                  <polygon
                    points="48,22 56,37 72,37 64,48 72,59 56,59 48,74 40,59 24,59 32,48 24,37 40,37"
                    fill="none"
                    stroke="#2A0E4D"
                    strokeWidth="1.3"
                    className="animate-damascene-flow-reverse"
                  />

                  {/* معيّنات الزوايا الثابتة */}
                  <polygon points="0,0 18,0 0,18" fill="#2A0E4D" fillOpacity="0.08" stroke="#C9A227" strokeWidth="0.7" strokeOpacity="0.4" />
                  <polygon points="96,0 78,0 96,18" fill="#2A0E4D" fillOpacity="0.08" stroke="#C9A227" strokeWidth="0.7" strokeOpacity="0.4" />
                  <polygon points="0,96 18,96 0,78" fill="#2A0E4D" fillOpacity="0.08" stroke="#C9A227" strokeWidth="0.7" strokeOpacity="0.4" />
                  <polygon points="96,96 78,96 96,78" fill="#2A0E4D" fillOpacity="0.08" stroke="#C9A227" strokeWidth="0.7" strokeOpacity="0.4" />

                  <circle cx="48" cy="48" r="3.5" fill="#C9A227" fillOpacity="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#damascene-static-flow)" />
            </svg>
          </div>
          <div className="relative max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-purple-700 mb-1.5">
                  <span className="w-6 h-0.5 bg-amber-500 rounded-full" />
                  <span>{t.brandTagline}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A0E4D]">
                  {t.countriesSection.title}
                </h2>
                <p className="text-slate-600 mt-1 text-sm sm:text-base">{t.countriesSection.subtitle}</p>
              </div>

                            <div className="flex flex-wrap items-center gap-3"><Link
                href={"/trip-builder?lang=" + lang}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm flex items-center gap-2"
              >
                <span>🧭</span>
                <span>{({ ar: "صمّم رحلتك الآن", en: "Build Your Trip", tr: "Turunu Planla", sv: "Bygg din resa", ka: "დაგეგმე მოგზაურობა", ru: "Собрать свой тур", zh: "定制专属行程", hi: "अपनी यात्रा बनाएं" } as Record<string, string>)[lang] || "Build Your Trip"}</span>
              </Link>
              <button type="button" onClick={() => setShowSuggestCountry(true)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm cursor-pointer"
              >
                + {t.hero.suggestCountry}
              </button></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCountries.map((country) => (
                <div
                  key={country.slug}
                  className="group bg-white rounded-3xl border border-purple-200/80 overflow-hidden shadow-lg shadow-purple-950/10 hover:shadow-2xl hover:shadow-purple-900/20 hover:-translate-y-1.5 transition duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-56 overflow-hidden bg-purple-950">
                    <img
                      src={resolveRealCityOrCountryPhoto(country, getCountryCardImage(country) || COUNTRY_IMAGES[country.slug] || COUNTRY_IMAGES.georgia)}
                      alt={country.name[lang] || country.name.en}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E0B36] via-[#1E0B36]/30 to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-purple-950 text-xs font-extrabold shadow-sm">
                      {country.cities.length} Cities
                    </div>
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight"><span className="inline-flex items-center gap-2">{getCountryFlagUrl(country) && <img src={getCountryFlagUrl(country)} alt="" className="w-6 h-4 object-cover rounded-[3px] border border-white/30 shadow-sm inline-block shrink-0" />}
                        {country.name[lang] || country.name.en}
                      </span></h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {country.desc?.[lang] || country.desc?.en || ''}
                    </p>

                    <Link
                      href={"/country/" + country.slug + "?lang=" + lang}
                      className="block w-full text-center py-3.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm"
                    >
                      {t.countriesSection.exploreCities}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
            </main>
      {/* ختام العلامة التجارية الموحد مع إهداء دانا ولؤلؤتها */}
            {/* قسم التواصل المباشر الثابت أسفل الصفحة - مترجم لجميع لغات المنصة */}
      {(() => {
        const contactCopy: Record<string, { badge: string; title: string; desc: string; whatsapp: string; waMsg: string }> = {
          ar: {
            badge: "خدمة المسافرين والشركاء",
            title: "تواصل معنا مباشرة لتنسيق رحلتك",
            desc: "فريق منصة وجهات جاهز للإجابة على استفساراتكم وترتيب برامجكم السياحية في جورجيا وجميع الوجهات.",
            whatsapp: "تواصل عبر واتساب",
            waMsg: "مرحباً فريق وجهات، أرغب بالاستفسار عن رحلة"
          },
          en: {
            badge: "Traveler & Partner Support",
            title: "Contact Us Directly to Plan Your Trip",
            desc: "The Wejhat team is ready to answer your inquiries and arrange your travel itineraries in Georgia and beyond.",
            whatsapp: "Chat on WhatsApp",
            waMsg: "Hello Wejhat team, I would like to inquire about a trip"
          },
          tr: {
            badge: "Gezgin ve İş Ortağı Desteği",
            title: "Seyahatinizi Planlamak İçin Bizimle İletişime Geçin",
            desc: "Wejhat ekibi sorularınızı yanıtlamaya ve Gürcistan ile tüm destinasyonlardaki seyahat programlarınızı düzenlemeye hazırdır.",
            whatsapp: "WhatsApp ile İletişime Geç",
            waMsg: "Merhaba Wejhat ekibi, bir seyahat hakkında bilgi almak istiyorum"
          },
          sv: {
            badge: "Resenärs- & Partnersupport",
            title: "Kontakta oss direkt för att planera din resa",
            desc: "Wejhat-teamet står redo att svara på dina frågor och skräddarsy din resa i Georgien och andra destinationer.",
            whatsapp: "Chatta på WhatsApp",
            waMsg: "Hej Wejhat-teamet, jag vill fråga om en resa"
          },
          ka: {
            badge: "მოგზაურთა და პარტნიორთა მხარდაჭერა",
            title: "დაგვიკავშირდით პირდაპირ თქვენი მოგზაურობის დასაგეგმად",
            desc: "Wejhat-ის გუნდი მზადაა უპასუხოს თქვენს შეკითხვებს და დაგეგმოს თქვენი ტურები საქართველოსა და სხვა მიმართულებებით.",
            whatsapp: "მოგვწერეთ WhatsApp-ზე",
            waMsg: "გამარჯობა Wejhat-ის გუნდო, მსურს მოგზაურობის შესახებ ინფორმაციის მიღება"
          },
          ru: {
            badge: "Поддержка путешественников и партнёров",
            title: "Свяжитесь с нами напрямую для планирования поездки",
            desc: "Команда Wejhat готова ответить на ваши вопросы и организовать индивидуальный маршрут по Грузии и другим направлениям.",
            whatsapp: "Написать в WhatsApp",
            waMsg: "Здравствуйте, команда Wejhat! Я хотел(а) бы узнать о поездке"
          },
          zh: {
            badge: "旅客与合作伙伴支持",
            title: "直接联系我们规划您的旅程",
            desc: "Wejhat 团队随时准备解答您的疑问，为您定制格鲁吉亚及全球目的地的专属行程。",
            whatsapp: "通过 WhatsApp 联系",
            waMsg: "您好 Wejhat 团队，我想咨询有关旅行的事宜"
          },
          hi: {
            badge: "यात्री और पार्टनर सहायता",
            title: "अपनी यात्रा की योजना बनाने के लिए सीधे संपर्क करें",
            desc: "Wejhat टीम आपके प्रश्नों का उत्तर देने और जॉर्जिया व अन्य गंतव्यों के लिए आपकी यात्रा व्यवस्थित करने के लिए तैयार है।",
            whatsapp: "WhatsApp पर चैट करें",
            waMsg: "नमस्ते Wejhat टीम, मैं यात्रा के बारे में जानकारी लेना चाहता हूँ"
          }
        };
        const c = contactCopy[lang] || contactCopy.en;
        const isRtl = lang === "ar";
        return (
          <section dir={isRtl ? "rtl" : "ltr"} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
            <div className="rounded-3xl bg-gradient-to-r from-[#2A0E4D] via-[#3B156B] to-[#2A0E4D] border border-[#C9A227]/40 p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className={`text-center ${isRtl ? "md:text-right" : "md:text-left"} space-y-1.5`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/35 text-[#F5D77F] text-xs font-bold">
                  <span>✦</span>
                  <span>{c.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {c.title}
                </h3>
                <p className="text-xs sm:text-sm text-purple-100/85 max-w-xl">
                  {c.desc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`https://wa.me/971505101514?text=${encodeURIComponent(c.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.59-.36.79-.36s.4.01.57.01c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>
                  <span>{c.whatsapp}</span>
                </a>

                
              </div>
            </div>
          </section>
        );
      })()}

      <footer className="relative bg-gradient-to-b from-[#1E0A38] via-[#2A0E4D] to-[#17062B] text-[#FFFFFF] overflow-hidden mt-12">
        {/* خط علوي ذهبي متدرّج مع معيّن في المنتصف */}
        <div className="relative w-full h-px bg-gradient-to-r from-transparent via-[#C9A227] to-transparent">
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-45 bg-[#2A0E4D] border border-[#DFB943] shadow-[0_0_12px_rgba(201,162,39,0.9)]" />
        </div>
        {/* توهّج خلفي ناعم خلف الشعار */}
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#C9A227]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full bg-[#7C3AED]/20 blur-3xl" />
        {/* زوايا زخرفية ملكية */}
        <div className="pointer-events-none hidden sm:block absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-[#C9A227]/45 rounded-tl-xl" />
        <div className="pointer-events-none hidden sm:block absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-[#C9A227]/45 rounded-tr-xl" />
        <div className="pointer-events-none hidden sm:block absolute bottom-5 left-5 w-10 h-10 border-b-2 border-l-2 border-[#C9A227]/45 rounded-bl-xl" />
        <div className="pointer-events-none hidden sm:block absolute bottom-5 right-5 w-10 h-10 border-b-2 border-r-2 border-[#C9A227]/45 rounded-br-xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col items-center text-center">
          {/* الشعار الملكي الكبير */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-[#371363] to-[#1D0936] flex items-center justify-center shadow-[0_0_35px_rgba(201,162,39,0.25)] border-2 border-[#C9A227] ring-4 ring-[#C9A227]/15 ring-offset-4 ring-offset-[#2A0E4D] mb-7 transition-transform duration-300 hover:scale-105" dir="ltr">
            <svg
              viewBox="0 0 80 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-18 h-16 sm:w-20 sm:h-18"
            >
              <path d="M40 4L41.6 8.2L45.8 9.8L41.6 11.4L40 15.6L38.4 11.4L34.2 9.8L38.4 8.2L40 4Z" fill="#C9A227" />
              <path d="M25 11L26.1 13.7L28.8 14.8L26.1 15.9L25 18.6L23.9 15.9L21.2 14.8L23.9 13.7L25 11Z" fill="#C9A227" />
              <path d="M55 11L56.1 13.7L58.8 14.8L56.1 15.9L55 18.6L53.9 15.9L51.2 14.8L53.9 13.7L55 11Z" fill="#C9A227" />
              <circle cx="32.5" cy="9.5" r="1.4" fill="#C9A227" />
              <circle cx="47.5" cy="9.5" r="1.4" fill="#C9A227" />
              <circle cx="28" cy="21" r="1.8" fill="#C9A227" />
              <circle cx="52" cy="21" r="1.8" fill="#C9A227" />
              <path
                d="M16 25C13 21 17 16 20 19C22 21 20 24 18 24L28 54L40 27L52 54L62 24C60 24 58 21 60 19C63 16 67 21 64 25L52 57L40 31L28 57L16 25Z"
                fill="#C9A227"
              />
              <path
                d="M40 16L31 36L35 38L40 26L45 38L49 36L40 16Z"
                fill="#C9A227"
              />
              <path
                d="M34 19C32 16 36 13 38.5 16.5M46 19C48 16 44 13 41.5 16.5"
                stroke="#C9A227"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M14 40C10 47 22 52 40 46C52 42 61 34 68 25"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M74 19L65.5 22.2L68.5 24.4L67.3 28.2L70.8 25.8L73.8 28L74 19Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* اسم العلامة العالمي الكبير */}
          <div className="flex items-center justify-center gap-2.5" dir="ltr">
            <span className="font-black text-3xl sm:text-5xl text-[#FFFFFF] tracking-[0.18em] uppercase">
              WEJHAT
            </span>
          </div>

          <div className="flex items-center justify-center gap-2.5 mt-3" dir="ltr">
            <span className="w-2 h-2 rotate-45 bg-[#C9A227] inline-block" />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.3em] text-[#C9A227] uppercase">
              GLOBAL TRAVEL
            </span>
            <span className="w-2 h-2 rotate-45 bg-[#C9A227] inline-block" />
          </div>

          {/* إهداء دانا ✦ لؤلؤة لا تُنسى (حجم صغير وناعم) */}
          <div
            dir="ltr"
            className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFFFFF]/10 border border-[#C9A227]/35 text-[#FFFFFF] text-[9px] sm:text-[10px] font-medium tracking-wide opacity-90"
          >
            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 shrink-0 drop-shadow-[0_0_4px_rgba(201,162,39,0.8)]" fill="none">
              <defs>
                <radialGradient id="pearlShine" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#F6F2FA" />
                  <stop offset="100%" stopColor="#C9A227" />
                </radialGradient>
              </defs>
              <circle cx="12" cy="12" r="9.5" fill="url(#pearlShine)" stroke="#C9A227" strokeWidth="1.2" />
              <ellipse cx="9" cy="8.5" rx="2.6" ry="1.5" transform="rotate(-25 9 8.5)" fill="#FFFFFF" fillOpacity="0.95" />
            </svg>
            <span className="text-[#FFFFFF]">Dana</span>
            <span className="text-[#C9A227] text-[9px] leading-none">✦</span>
            <span className="text-[#C9A227]">En oförglömlig pärla</span>
          </div>

                    <div className="mt-5 flex flex-col items-center gap-2.5">
            <a
              href="https://wa.me/971505101514"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/15 border border-[#C9A227]/45 text-[#F5D77F] hover:text-[#FFFFFF] text-xs sm:text-sm font-semibold tracking-wide transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.59-.36.79-.36s.4.01.57.01c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>
              <span>+971 50 510 1514</span>
            </a>
            <a
              href="mailto:wejhatplatform@gmail.com"
              dir="ltr"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/15 border border-[#C9A227]/45 text-[#F5D77F] hover:text-[#FFFFFF] text-xs sm:text-sm font-semibold tracking-wide transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <span>wejhatplatform@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 my-7 w-full max-w-xs" dir="ltr">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A227]/70" />
            <span className="text-[#DFB943] text-xs drop-shadow-[0_0_6px_rgba(223,185,67,0.8)]">✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A227]/70" />
          </div>

          <p className="text-xs sm:text-sm text-[#FFFFFF]/70 tracking-wider" dir="ltr">
            © {new Date().getFullYear()} WEJHAT GLOBAL TRAVEL. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      {/* نافذة اقتراح دولة جديدة */}
      {showSuggestCountry && (
        <div className="fixed inset-0 z-50 bg-purple-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(t.cityPage.modals.successMsg);
              setShowSuggestCountry(false);
            }}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-purple-100"
          >
            <h3 className="font-extrabold text-lg text-purple-950 border-b border-purple-100 pb-3">
              {t.cityPage.modals.suggestCountryTitle}
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.cityPage.modals.nameLabel} *
              </label>
              <input suppressHydrationWarning
                required
                type="text"
                className="w-full border border-slate-300 focus:border-purple-600 focus:outline-none rounded-xl p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.cityPage.modals.detailsLabel}
              </label>
              <textarea
                rows={3}
                className="w-full border border-slate-300 focus:border-purple-600 focus:outline-none rounded-xl p-2.5 text-sm"
              />
            </div>
            <p className="text-xs text-slate-500">{t.cityPage.moderationNotice}</p>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowSuggestCountry(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold cursor-pointer"
              >
                {t.cityPage.modals.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm cursor-pointer"
              >
                {t.cityPage.modals.submit}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const resolveRealCityOrCountryPhoto = (entity: any, fallbackUrl?: string) => {
  if (!entity) return fallbackUrl || "";
  const rawImg = entity.image || entity.coverImage || entity.heroImage || entity.img || entity.photo || entity.banner || "";
  // إذا كان المستخدم قد رفع صورة مخصصة بنفسه عبر زر الكاميرا، نحافظ عليها
  if (typeof rawImg === "string" && (rawImg.startsWith("data:") || rawImg.includes("supabase"))) {
    return rawImg;
  }

  const key = String(entity.slug || entity.id || "").toLowerCase().trim();
  const realPhotos: Record<string, string> = {
    "qatar": "/images/destinations/qatar-lusail.jpg?v=3",
    "doha": "/images/destinations/doha-souq-waqif.jpg?v=3",
    "uae": "/images/destinations/uae.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "abu-dhabi": "/images/destinations/abu-dhabi.jpg",
    "saudi-arabia": "/images/destinations/saudi-arabia.jpg",
    "riyadh": "/images/destinations/riyadh.jpg",
    "jeddah": "/images/destinations/jeddah.jpg",
    "alula": "/images/destinations/alula.jpg",
    "thailand": "/images/destinations/thailand.jpg",
    "bangkok": "/images/destinations/bangkok.jpg",
    "phuket": "/images/destinations/phuket.jpg",
    "malaysia": "/images/destinations/malaysia.jpg",
    "kuala-lumpur": "/images/destinations/kuala-lumpur.jpg",
    "langkawi": "/images/destinations/langkawi.jpg",
    "indonesia": "/images/destinations/indonesia.jpg",
    "bali": "/images/destinations/bali.jpg",
    "jakarta": "/images/destinations/jakarta.jpg",
    "maldives": "/images/destinations/maldives.jpg",
    "male": "/images/destinations/male.jpg",
    "austria": "/images/destinations/austria.jpg",
    "vienna": "/images/destinations/vienna.jpg",
    "zell-am-see": "/images/destinations/zell-am-see.jpg",
    "switzerland": "/images/destinations/switzerland.jpg",
    "interlaken": "/images/destinations/interlaken.jpg",
    "zurich": "/images/destinations/zurich.jpg",
    "italy": "/images/destinations/italy.jpg",
    "rome": "/images/destinations/rome.jpg",
    "milan": "/images/destinations/milan.jpg",
    "france": "/images/destinations/france.jpg",
    "paris": "/images/destinations/paris.jpg",
    "nice": "/images/destinations/nice.jpg",
    "spain": "/images/destinations/spain.jpg",
    "barcelona": "/images/destinations/barcelona.jpg",
    "madrid": "/images/destinations/madrid.jpg",
  };

  if (realPhotos[key]) return realPhotos[key];
  return rawImg || fallbackUrl || "";
};

export default function HomePage() {
return (
    <Suspense fallback={<div className="p-10 text-center text-purple-800 font-bold">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}

























