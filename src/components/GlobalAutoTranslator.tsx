"use client";

import { useEffect } from "react";

export default function GlobalAutoTranslator() {
  useEffect(() => {
    try {
      const keysToRemove = [
        "wejhat_lang",
        "wejhat_global_dom_tr_v1",
        "wejhat_global_dom_tr_v2",
        "wejhat_global_dom_tr_v3",
        "wejhat_global_dom_tr_v4",
        "wejhat_dynamic_tr_v1",
        "wejhat_full_tr_v2"
      ];
      keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    } catch {}
  }, []);

  return null;
}