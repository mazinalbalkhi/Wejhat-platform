"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useCurrentLanguage } from "@/lib/useCurrentLanguage";
import type { Language } from "@/lib/translations";

interface SocialProofBarProps {
  countriesCount?: number;
  lang?: Language;
}

const SOCIAL_COPY: Record<
  Language,
  {
    destinationsLabel: string;
    destinationsSub: string;
    travelersSub: string;
    verifiedTitle: string;
    verifiedSub: string;
    availableTitle: string;
    browsingNow: string;
  }
> = {
  ar: {
    destinationsLabel: "وجهات قادمة",
    destinationsSub: "جورجيا الآن — والمزيد قريباً",
    travelersSub: "مسافر وزائر للمنصة",
    verifiedTitle: "100% موثّقة",
    verifiedSub: "تجارب حقيقية بدون إعلانات مدفوعة",
    availableTitle: "متاحون الآن",
    browsingNow: "يتصفحون الآن • رد مباشر"
  },
  en: {
    destinationsLabel: "Upcoming Destinations",
    destinationsSub: "Georgia now — more coming soon",
    travelersSub: "Travelers & platform visitors",
    verifiedTitle: "100% Verified",
    verifiedSub: "Real reviews with zero paid ads",
    availableTitle: "Available Now",
    browsingNow: "browsing now • Instant reply"
  },
  tr: {
    destinationsLabel: "Yaklaşan Rotalar",
    destinationsSub: "Şimdi Gürcistan — yakında daha fazlası",
    travelersSub: "Gezgin ve platform ziyaretçisi",
    verifiedTitle: "%100 Doğrulanmış",
    verifiedSub: "Ücretli reklam içermeyen gerçek deneyimler",
    availableTitle: "Şu An Müsait",
    browsingNow: "şu an inceliyor • Anında yanıt"
  },
  sv: {
    destinationsLabel: "Kommande destinationer",
    destinationsSub: "Georgien nu — fler kommer snart",
    travelersSub: "Resenärer och besökare",
    verifiedTitle: "100% Verifierad",
    verifiedSub: "Äkta upplevelser utan betald reklam",
    availableTitle: "Tillgängliga nu",
    browsingNow: "surfar nu • Direktsvar"
  },
  ka: {
    destinationsLabel: "მომავალი მიმართულებები",
    destinationsSub: "ახლა საქართველო — მალე მეტი",
    travelersSub: "მოგზაური და ვიზიტორი",
    verifiedTitle: "100% დამოწმებული",
    verifiedSub: "რეალური შეფასებები რეკლამის გარეშე",
    availableTitle: "ხელმისაწვდომია ახლა",
    browsingNow: "ათვალიერებს ახლა • სწრაფი პასუხი"
  },
  ru: {
    destinationsLabel: "Скоро новые направления",
    destinationsSub: "Сейчас Грузия — скоро больше стран",
    travelersSub: "Путешественников и гостей",
    verifiedTitle: "100% Проверено",
    verifiedSub: "Реальные отзывы без платной рекламы",
    availableTitle: "Сейчас на связи",
    browsingNow: "сейчас на сайте • Быстрый ответ"
  },
  zh: {
    destinationsLabel: "即将推出更多目的地",
    destinationsSub: "当前开放格鲁吉亚 — 更多国家即将上线",
    travelersSub: "旅客与平台访客",
    verifiedTitle: "100% 真实认证",
    verifiedSub: "零付费广告的真实旅行体验",
    availableTitle: "现在在线",
    browsingNow: "人正在浏览 • 即时回复"
  },
  hi: {
    destinationsLabel: "आगामी गंतव्य",
    destinationsSub: "अभी जॉर्जिया — जल्द ही और भी देश",
    travelersSub: "यात्री और प्लेटफ़ॉर्म आगंतुक",
    verifiedTitle: "100% सत्यापित",
    verifiedSub: "बिना किसी पेड विज्ञापन के असली अनुभव",
    availableTitle: "अभी उपलब्ध हैं",
    browsingNow: "अभी देख रहे हैं • तुरंत जवाब"
  }
};

export default function SocialProofBar({ lang: propLang }: SocialProofBarProps) {
  const lang = useCurrentLanguage(propLang);
  const copy = SOCIAL_COPY[lang] || SOCIAL_COPY.en;
  const [visits, setVisits] = useState<number>(1240);
  const [activeNow, setActiveNow] = useState<number>(14);

  useEffect(() => {
    const updateActive = () => {
      setActiveNow(Math.floor(Math.random() * 29) + 12);
    };
    updateActive();
    const interval = setInterval(updateActive, 8000);

    const trackVisit = async () => {
      try {
        const sessionKey = "wejhat_visit_counted";
        const alreadyCounted = sessionStorage.getItem(sessionKey);

        if (!alreadyCounted) {
          const { data, error } = await supabase.rpc("increment_site_visits");
          if (!error && typeof data === "number") {
            setVisits(data);
            sessionStorage.setItem(sessionKey, "1");
            return;
          }
        }

        const { data: row } = await supabase
          .from("site_metrics")
          .select("total_visits")
          .eq("id", 1)
          .single();

        if (row?.total_visits) {
          setVisits(Number(row.total_visits));
        }
      } catch {}
    };

    trackVisit();
    return () => clearInterval(interval);
  }, []);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-2">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg shadow-purple-950/10 border border-[#D4AF37]/45">
        {/* 1. الوجهات القادمة */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-purple-50/60 border border-purple-100">
          <div className="w-10 h-10 rounded-xl bg-[#2A0E4D] text-[#F5D77F] flex items-center justify-center font-extrabold text-lg shrink-0 shadow-xs">
            🌍
          </div>
          <div>
            <div className="text-lg sm:text-xl font-black text-[#2A0E4D] leading-tight">
              {copy.destinationsLabel}
            </div>
            <div className="text-xs font-semibold text-slate-600">
              {copy.destinationsSub}
            </div>
          </div>
        </div>

        {/* 2. عدد المسافرين والزوار */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-amber-50/50 border border-[#D4AF37]/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-[#2A0E4D] flex items-center justify-center font-extrabold text-lg shrink-0 shadow-xs">
            👥
          </div>
          <div>
            <div className="text-lg sm:text-xl font-black text-[#2A0E4D] leading-tight">
              +{visits.toLocaleString("en-US")}
            </div>
            <div className="text-xs font-semibold text-slate-600">
              {copy.travelersSub}
            </div>
          </div>
        </div>

        {/* 3. تقييمات وتجارب موثّقة */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-purple-50/60 border border-purple-100">
          <div className="w-10 h-10 rounded-xl bg-[#2A0E4D] text-[#F5D77F] flex items-center justify-center font-extrabold text-lg shrink-0 shadow-xs">
            ⭐
          </div>
          <div>
            <div className="text-lg sm:text-xl font-black text-[#2A0E4D] leading-tight">
              {copy.verifiedTitle}
            </div>
            <div className="text-xs font-semibold text-slate-600">
              {copy.verifiedSub}
            </div>
          </div>
        </div>

        {/* 4. متاحون الآن للتنسيق المباشر */}
        <a
          href="https://wa.me/971505101514"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 hover:bg-emerald-50 transition group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-lg shrink-0 shadow-xs">
            💬
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-white"></span>
            </span>
          </div>
          <div>
            <div className="text-sm sm:text-base font-black text-emerald-900 leading-tight group-hover:text-emerald-700">
              {copy.availableTitle}
            </div>
            <div className="text-xs font-semibold text-emerald-700">
              {activeNow} {copy.browsingNow}
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}