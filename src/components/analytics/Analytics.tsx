"use client";

import {
  applyConsentToTracking,
  isWhatsAppHref,
  trackEmailClick,
  trackPageView,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import {
  CONSENT_CHANGE_EVENT,
  hasStatisticsConsent,
  readConsent,
  type ConsentState,
} from "@/lib/consent";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function Analytics({ enabled = false }: { enabled?: boolean }) {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);
  const [statisticsAllowed, setStatisticsAllowed] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const syncFromStorage = (state: ConsentState | null) => {
      applyConsentToTracking(state);
      setStatisticsAllowed(hasStatisticsConsent(state));
    };

    syncFromStorage(readConsent());

    const onConsentChange = (event: Event) => {
      const state =
        (event as CustomEvent<ConsentState>).detail ?? readConsent();
      syncFromStorage(state);
      lastTrackedPath.current = null;
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !statisticsAllowed) return;
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    trackPageView(pathname);
  }, [statisticsAllowed, enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;

    function onClick(event: MouseEvent) {
      if (!hasStatisticsConsent()) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      const normalized = href.trim().toLowerCase();
      if (normalized.startsWith("tel:")) {
        trackPhoneClick();
        return;
      }
      if (normalized.startsWith("mailto:")) {
        trackEmailClick();
        return;
      }
      if (isWhatsAppHref(href)) {
        trackWhatsAppClick();
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  return null;
}