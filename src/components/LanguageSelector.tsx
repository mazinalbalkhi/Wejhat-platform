"use client";

import { useState, useRef, useEffect } from "react";
import type { Language } from "@/lib/translations";

const LANGUAGES: { code: Language; label: string; flagUrl: string }[] = [
  { code: "ar", label: "العربية", flagUrl: "https://flagcdn.com/w40/sa.png" },
  { code: "en", label: "English", flagUrl: "https://flagcdn.com/w40/us.png" },
  { code: "tr", label: "Türkçe", flagUrl: "https://flagcdn.com/w40/tr.png" },
  { code: "sv", label: "Svenska", flagUrl: "https://flagcdn.com/w40/se.png" },
  { code: "ka", label: "ქართული", flagUrl: "https://flagcdn.com/w40/ge.png" },
  { code: "ru", label: "Русский", flagUrl: "https://flagcdn.com/w40/ru.png" },
  { code: "zh", label: "中文", flagUrl: "https://flagcdn.com/w40/cn.png" },
  { code: "hi", label: "हिन्दी", flagUrl: "https://flagcdn.com/w40/in.png" }
];

export default function LanguageSelector({
  lang,
  onChange
}: {
  lang: Language;
  onChange: (next: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={ref} className="relative z-50">
      <button
        type="button" suppressHydrationWarning
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-purple-200 hover:border-purple-500 shadow-xs text-xs sm:text-sm font-bold text-slate-800 cursor-pointer transition"
      >
        <img
          src={current.flagUrl}
          alt={current.label}
          className="w-5 h-3.5 object-cover rounded-[2px] shadow-2xs shrink-0"
        />
        <span>{current.label}</span>
        <span className="text-[10px] text-purple-600">▼</span>
      </button>

      {open && (
        <div className="absolute ltr:right-0 rtl:left-0 mt-2 w-44 bg-white rounded-2xl border border-purple-100 shadow-xl py-1.5 overflow-hidden">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button" suppressHydrationWarning
              onClick={() => {
                onChange(item.code);
                setOpen(false);
              }}
              className={
                "w-full px-3.5 py-2 flex items-center gap-2.5 text-xs sm:text-sm font-bold transition cursor-pointer " +
                (item.code === lang
                  ? "bg-purple-50 text-purple-900"
                  : "text-slate-700 hover:bg-slate-50")
              }
            >
              <img
                src={item.flagUrl}
                alt={item.label}
                className="w-5 h-3.5 object-cover rounded-[2px] shadow-2xs shrink-0"
              />
              <span className="flex-1 text-start">{item.label}</span>
              {item.code === lang && <span className="text-amber-500 text-xs">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}