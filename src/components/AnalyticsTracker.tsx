"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";

function getVisitorId(): string {
  if (typeof window === "undefined") return "server";
  let vid = localStorage.getItem("wejhat_vid");
  if (!vid) {
    vid = "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
    localStorage.setItem("wejhat_vid", vid);
  }
  return vid;
}

function TrackerInner() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/control-center") || pathname.startsWith("/admin")) {
      return;
    }

    const visitorId = getVisitorId();
    const parts = pathname.split("/").filter(Boolean);
    let eventType = "page_view";
    let countrySlug: string | null = null;
    let citySlug: string | null = null;

    if (parts[0] === "country" && parts[1]) {
      countrySlug = parts[1];
      if (parts[2]) {
        eventType = "city_view";
        citySlug = parts[2];
      } else {
        eventType = "country_view";
      }
    }

    fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_event",
        event_type: eventType,
        country_slug: countrySlug,
        city_slug: citySlug,
        visitor_id: visitorId
      })
    }).catch(() => {});
  }, [pathname]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (anchor && anchor.href && (anchor.href.includes("wa.me") || anchor.href.includes("whatsapp.com"))) {
        fetch("/api/control-center", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "track_event",
            event_type: "whatsapp_click",
            visitor_id: getVisitorId()
          })
        }).catch(() => {});
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <TrackerInner />
    </Suspense>
  );
}