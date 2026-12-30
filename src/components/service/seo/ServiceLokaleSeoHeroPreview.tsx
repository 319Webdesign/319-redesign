"use client";

import { LokaleSeoLocalMapSvg } from "@/components/service/seo/LokaleSeoLocalMapSvg";
import { cn } from "@/lib/cn";
import { Globe, MapPin, Search } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const SAMPLE_QUERY = "Elektriker Darmstadt";

const LOCAL_RESULTS = [
  {
    title: "Musterbetrieb Elektrotechnik",
    type: "Website",
    url: "beispiel-elektro-region.de",
    snippet:
      "Elektroinstallationen für Gewerbe und Privatkunden in Darmstadt und Umgebung.",
    category: "Elektriker",
  },
  {
    title: "Beispiel GmbH · Strom & Sicherheit",
    type: "Unternehmensprofil",
    url: "Google Maps · Beispiel",
    snippet: "Notdienst · Installation · Smart Home – schematisch dargestellt.",
    category: "Dienstleister",
  },
  {
    title: "Regionale Elektrohilfe",
    type: "Website",
    url: "muster-elektro-hilfe.de",
    snippet: "Kurzfristige Termine in Pfungstadt, Trebur und Groß-Gerau.",
    category: "Handwerk",
  },
] as const;

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function HeroAnalyticsCard({ className }: { className?: string }) {
  const points = "8,44 32,38 56,42 80,28 104,34 128,22 152,26 176,18";
  return (
    <aside
      className={cn(
        "rounded-2xl border border-white/15 bg-[linear-gradient(148deg,#07182E_0%,#123A6B_100%)] p-4 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)]",
        className,
      )}
      aria-hidden
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-white/55">
        Beispiel · Auswertung
      </p>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <p className="font-display text-2xl font-semibold tabular-nums text-white">
          124
        </p>
        <span className="rounded-full bg-cta/20 px-2 py-0.5 text-[0.625rem] font-medium text-cta">
          +12 %
        </span>
      </div>
      <p className="text-[0.6875rem] text-white/60">Klicks (Musterwert)</p>
      <svg viewBox="0 0 184 52" className="mt-3 h-14 w-full" aria-hidden>
        <line x1="8" y1="48" x2="176" y2="48" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <polyline
          fill="none"
          stroke="#FACC15"
          strokeWidth="2"
          strokeLinecap="round"
          points={points}
        />
        <polyline
          fill="url(#heroChartFill)"
          stroke="none"
          points={`${points} 176,48 8,48`}
        />
        <defs>
          <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </aside>
  );
}

export function ServiceLokaleSeoHeroPreview() {
  const reduceMotion = usePrefersReducedMotion();
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setCharIndex(index);
      if (index >= SAMPLE_QUERY.length) window.clearInterval(interval);
    }, 65);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const typed = reduceMotion
    ? SAMPLE_QUERY
    : SAMPLE_QUERY.slice(0, charIndex);

  return (
    <figure
      className="relative mx-auto w-full max-w-[28rem] lg:max-w-none lg:py-2"
      aria-labelledby="seo-hero-mockup-label"
    >
      <p id="seo-hero-mockup-label" className="sr-only">
        Schematisches Beispiel einer lokalen Google-Suche – alle Daten sind fiktiv.
      </p>

      <div
        className={cn(
          "relative rounded-[24px] border border-white/20 bg-white p-5 shadow-[0_40px_80px_-36px_rgba(0,0,0,0.62)] sm:p-6",
          "motion-safe:lg:-rotate-[1.5deg]",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle sm:text-xs">
            Schematisches Beispiel
          </p>
          <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[0.625rem] font-medium text-ink-muted">
            Local SEO
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-full border border-border/80 bg-[#F8FAFC] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
          <Search className="size-[1.125rem] shrink-0 text-brand" strokeWidth={2.25} aria-hidden />
          <span className="min-h-[1.35rem] flex-1 truncate text-[0.9375rem] font-medium text-ink sm:text-base">
            {typed}
            {!reduceMotion && charIndex < SAMPLE_QUERY.length ? (
              <span className="ml-px inline-block w-0.5 animate-pulse bg-brand align-middle" aria-hidden>
                |
              </span>
            ) : null}
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-border/80 bg-[#EEF2F7] shadow-inner">
          <LokaleSeoLocalMapSvg detailed className="block h-auto w-full" />
        </div>

        <ul className="mt-4 space-y-2.5" aria-label="Beispielhafte lokale Suchergebnisse">
          {LOCAL_RESULTS.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-border/75 bg-white px-3.5 py-3 sm:px-4 sm:py-3.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-[0.9375rem] font-semibold leading-snug text-[#1a0dab] sm:text-base">
                  {item.title}
                </p>
                <span className="rounded-md bg-[#F1F5F9] px-1.5 py-0.5 text-[0.625rem] font-medium uppercase tracking-wide text-ink-subtle">
                  {item.category}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#188038]">
                {item.type === "Website" ? (
                  <Globe className="size-3 shrink-0 opacity-70" aria-hidden />
                ) : (
                  <MapPin className="size-3 shrink-0 opacity-70" aria-hidden />
                )}
                {item.url}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4d5156] sm:text-[0.8125rem]">
                {item.snippet}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <HeroAnalyticsCard className="absolute -bottom-5 -right-3 z-10 hidden w-[11.5rem] sm:block lg:-right-6 lg:w-[12.75rem]" />
    </figure>
  );
}