import { SeoVisibilityChart } from "@/components/ratgeber/illustrations/SeoVisibilityChart";

const phases = [
  {
    period: "Woche 1–4",
    title: "Fundament",
    text: "Technik, Struktur, Search Console – Google erfasst Änderungen noch.",
  },
  {
    period: "Monat 2–3",
    title: "Erste Signale",
    text: "Neues Crawling, oft zuerst mehr Impressionen.",
  },
  {
    period: "Monat 3–6",
    title: "Spürbare Bewegung",
    text: "Positionen und Klicks entwickeln sich.",
  },
  {
    period: "Monat 6–12",
    title: "Belastbare Ergebnisse",
    text: "Trend für Anfragen seriös bewertbar.",
  },
] as const;

export function ArticleInfographicSeoPhases() {
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-[#F8FAFC] to-white p-5 sm:p-7">
      <figcaption className="sr-only">
        Schematische Zeitachse der SEO-Phasen aus dem Artikel
      </figcaption>
      <SeoVisibilityChart density="article" chartId="articleSeoPhasesChart" />
      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {phases.map((phase, index) => (
          <li
            key={phase.period}
            className="flex gap-3 rounded-xl border border-border/80 bg-white p-4 shadow-sm"
          >
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 font-display text-sm font-semibold tabular-nums text-brand"
              aria-hidden
            >
              {index + 1}
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-brand">
                {phase.period}
              </p>
              <p className="mt-1 font-display text-base font-medium text-ink">
                {phase.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {phase.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-ink-subtle">
        Orientierung aus dem Artikel – keine Erfolgsgarantie, keine konkreten Messwerte.
      </p>
    </figure>
  );
}