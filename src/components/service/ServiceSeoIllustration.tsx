import { Search } from "lucide-react";

export function ServiceSeoIllustration() {
  return (
    <figure
      className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-border bg-[#F4F6F9] shadow-[0_20px_48px_-28px_rgba(15,23,42,0.22)]"
      aria-label="Beispielhafte Darstellung einer Suchergebnis-Vorschau"
    >
      <div className="flex h-full flex-col p-6 sm:p-8 lg:p-9">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle sm:text-xs">
          Beispielhafte Suchdarstellung
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-full border border-border/90 bg-white px-4 py-3 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.08)] sm:mt-5 sm:px-5">
          <Search
            className="size-4 shrink-0 text-ink-subtle sm:size-[1.125rem]"
            strokeWidth={2}
            aria-hidden
          />
          <span className="truncate text-sm text-ink-muted sm:text-[0.9375rem]">
            Elektrotechnik Mager Groß-Gerau
          </span>
        </div>

        <div className="mt-5 flex min-h-0 flex-1 flex-col justify-center gap-4 sm:mt-6 sm:gap-5">
          <div className="rounded-xl border border-border/80 bg-white px-4 py-4 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.12)] sm:px-5 sm:py-5">
            <p className="font-display text-base font-medium leading-snug text-[#1a0dab] sm:text-lg">
              Elektrotechnik Mager GmbH · Website
            </p>
            <p className="mt-1.5 text-xs text-[#188038] sm:text-sm">
              www.etm-gg.de
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4d5156] sm:text-[0.9375rem] sm:leading-relaxed">
              Elektrotechnik für Industrie und Gewerbe in Groß-Gerau –
              Leistungen, Karriere und Kontakt auf einen Blick.
            </p>
          </div>

          <div
            className="rounded-xl border border-dashed border-border/80 bg-white/50 px-4 py-4 opacity-75 sm:px-5 sm:py-5"
            aria-hidden
          >
            <p className="h-3.5 w-[72%] max-w-md rounded bg-border/70" />
            <p className="mt-2.5 h-2.5 w-[48%] max-w-xs rounded bg-border/50" />
            <p className="mt-3 h-2 w-full max-w-sm rounded bg-border/40" />
          </div>
        </div>
      </div>
    </figure>
  );
}