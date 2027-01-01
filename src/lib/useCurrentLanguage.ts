"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Language } from "./translations";

const VALID_LANGS: Language[] = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];

export function useCurrentLanguage(propLang?: Language): Language {
  const searchParams = useSearchParams();
  const urlLang = searchParams?.get("lang") as Language | null;
  const [detected, setDetected] = useState<Language>(propLang || "ar");

  useEffect(() => {
    if (propLang && VALID_LANGS.includes(propLang)) {
      setDetected(propLang);
      return;
    }
    if (urlLang && VALID_LANGS.includes(urlLang)) {
      setDetected(urlLang);
      return;
    }
    const htmlLang = document.documentElement.lang as Language;
    if (htmlLang && VALID_LANGS.includes(htmlLang)) {
      setDetected(htmlLang);
    } else {
      setDetected("ar");
    }
  }, [propLang, urlLang]);

  return propLang && VALID_LANGS.includes(propLang)
    ? propLang
    : urlLang && VALID_LANGS.includes(urlLang)
    ? urlLang
    : detected;
}