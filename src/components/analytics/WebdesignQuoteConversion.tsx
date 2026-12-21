"use client";

import { isWhatsAppHref, trackRequestQuote } from "@/lib/analytics";
import { hasAnalyticsConsent } from "@/lib/consent";
import { useEffect, useRef } from "react";

function isWebdesignQuoteHref(href: string) {
  const value = href.trim();
  const lower = value.toLowerCase();

  if (lower.startsWith("mailto:") && lower.includes("subject=")) {
    return "email" as const;
  }

  if (isWhatsAppHref(value) && lower.includes("text=")) {
    return "whatsapp" as const;
  }

  return null;
}

export function WebdesignQuoteConversion() {
  const trackedRef = useRef(false);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (trackedRef.current || !hasAnalyticsConsent()) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const href = target.closest("a")?.getAttribute("href");
      if (!href) return;

      const channel = isWebdesignQuoteHref(href);
      if (!channel) return;

      trackedRef.current = true;
      trackRequestQuote({
        form_name:
          channel === "email" ? "webdesign_email" : "webdesign_whatsapp",
        lead_type: "quote",
        page_path: "/webdesign",
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
