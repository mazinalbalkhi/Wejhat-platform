import React from "react";

export default function BrandLogo({
  brandName,
  tagline
}: {
  brandName?: string;
  tagline?: string;
}) {
  return (
    <div className="flex items-center gap-3 select-none group" dir="ltr">
      {/* الأيقونة الملكية: تاج ذهبي + حرف W مزدوج + مسار الطائرة */}
      <div className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-[#2A0E4D] flex items-center justify-center shadow-md border-2 border-[#C9A227] group-hover:scale-105 transition duration-300 shrink-0">
        <svg
          viewBox="0 0 80 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-9 sm:w-11 sm:h-10"
        >
          {/* النجوم التاجية والنقاط الذهبية */}
          <path d="M40 4L41.6 8.2L45.8 9.8L41.6 11.4L40 15.6L38.4 11.4L34.2 9.8L38.4 8.2L40 4Z" fill="#C9A227" />
          <path d="M25 11L26.1 13.7L28.8 14.8L26.1 15.9L25 18.6L23.9 15.9L21.2 14.8L23.9 13.7L25 11Z" fill="#C9A227" />
          <path d="M55 11L56.1 13.7L58.8 14.8L56.1 15.9L55 18.6L53.9 15.9L51.2 14.8L53.9 13.7L55 11Z" fill="#C9A227" />
          <circle cx="32.5" cy="9.5" r="1.4" fill="#C9A227" />
          <circle cx="47.5" cy="9.5" r="1.4" fill="#C9A227" />
          <circle cx="28" cy="21" r="1.8" fill="#C9A227" />
          <circle cx="52" cy="21" r="1.8" fill="#C9A227" />

          {/* التاج الذهبي الملتف مع حرف W الملكي */}
          <path
            d="M16 25C13 21 17 16 20 19C22 21 20 24 18 24L28 54L40 27L52 54L62 24C60 24 58 21 60 19C63 16 67 21 64 25L52 57L40 31L28 57L16 25Z"
            fill="#C9A227"
          />
          {/* قمة التاج الوسطى الملتفة */}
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

          {/* مسار الطيران الملتف حول الشعار */}
          <path
            d="M14 40C10 47 22 52 40 46C52 42 61 34 68 25"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* أيقونة الطائرة في نهاية المسار */}
          <path
            d="M74 19L65.5 22.2L68.5 24.4L67.3 28.2L70.8 25.8L73.8 28L74 19Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* الاسم العالمي بدون أي نص عربي */}
      <div className="text-left">
        <div className="flex items-center gap-1.5">
          <span className="font-black text-xl sm:text-2xl text-[#2A0E4D] tracking-wider leading-none uppercase">
            WEJHAT
          </span>
          <span className="w-2 h-2 rotate-45 bg-[#C9A227] inline-block" />
        </div>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C9A227] inline-block" />
          <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.2em] text-[#C9A227] uppercase">
            GLOBAL TRAVEL
          </span>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C9A227] inline-block" />
        </div>
      </div>
    </div>
  );
}