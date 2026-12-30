import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  Phone,
  Search,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";

function IllustrationFrame({
  label,
  children,
  badge,
  className,
}: {
  label: string;
  children: ReactNode;
  badge?: string;
  className?: string;
}) {
  return (
    <figure
      className={`min-h-[18rem] overflow-hidden rounded-[20px] border border-border bg-gradient-to-b from-white to-[#F4F6F9] shadow-[0_24px_56px_-32px_rgba(15,23,42,0.24)] sm:min-h-[20rem] ${className ?? ""}`}
    >
      <div className="flex h-full flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle sm:text-xs">
            {label}
          </p>
          {badge ? (
            <span className="rounded-full bg-cta/15 px-2.5 py-0.5 text-[0.625rem] font-semibold text-brand-dark ring-1 ring-cta/25">
              {badge}
            </span>
          ) : null}
        </div>
        <div className="mt-4 min-h-0 flex-1">{children}</div>
      </div>
    </figure>
  );
}

const keywordRows = [
  {
    term: "Elektriker Darmstadt",
    region: "Darmstadt",
    intent: "Dienstleister",
    status: "relevant",
  },
  {
    term: "Malerbetrieb Groß-Gerau",
    region: "Groß-Gerau",
    intent: "Handwerk",
    status: "relevant",
  },
  {
    term: "Gartenbau Trebur",
    region: "Trebur",
    intent: "Regional",
    status: "prüfen",
  },
  {
    term: "Sanitär Pfungstadt",
    region: "Pfungstadt",
    intent: "Notdienst",
    status: "relevant",
  },
] as const;

export function SeoKeywordsIllustration() {
  return (
    <IllustrationFrame label="Illustrative Keyword-Übersicht">
      <div className="flex items-center gap-3 rounded-full border border-border/90 bg-white px-4 py-2.5 shadow-sm">
        <Search className="size-4 text-brand" strokeWidth={2} aria-hidden />
        <span className="text-sm text-ink-muted">Region + Leistung</span>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-border/80 bg-white shadow-sm">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border bg-[#F8FAFC] text-[0.6875rem] uppercase tracking-wide text-ink-subtle">
              <th className="px-3 py-2.5 font-semibold sm:px-4">Suchbegriff</th>
              <th className="hidden px-2 py-2.5 font-semibold sm:table-cell">Region</th>
              <th className="px-3 py-2.5 font-semibold sm:px-4">Intention</th>
              <th className="px-3 py-2.5 text-right font-semibold sm:px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {keywordRows.map((row) => (
              <tr key={row.term} className="border-b border-border/60 last:border-0">
                <td className="px-3 py-2.5 font-medium text-ink sm:px-4">{row.term}</td>
                <td className="hidden px-2 py-2.5 text-ink-muted sm:table-cell">
                  {row.region}
                </td>
                <td className="px-3 py-2.5 text-ink-muted sm:px-4">{row.intent}</td>
                <td className="px-3 py-2.5 text-right sm:px-4">
                  <span
                    className={
                      row.status === "relevant"
                        ? "inline-flex rounded-full bg-[#E8F5EC] px-2 py-0.5 text-[0.6875rem] font-medium text-[#1B6B3A]"
                        : "inline-flex rounded-full bg-[#FFF8E6] px-2 py-0.5 text-[0.6875rem] font-medium text-[#8A6B12]"
                    }
                  >
                    {row.status === "relevant" ? "relevant" : "prüfen"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </IllustrationFrame>
  );
}

export function SeoGbpIllustration() {
  return (
    <IllustrationFrame label="Unternehmensprofil (Beispiel)">
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_8px_28px_-16px_rgba(15,23,42,0.2)]">
        <div className="relative h-28 bg-gradient-to-br from-[#CBD9E8] via-[#E2EAF3] to-[#B8C9DC] sm:h-32">
          <div className="absolute bottom-3 left-4 size-14 rounded-full border-4 border-white bg-[#1B4F8C] shadow-md" />
          <div className="absolute bottom-3 right-4 rounded-lg bg-white/90 px-2 py-1 text-[0.625rem] font-medium text-ink-muted backdrop-blur-sm">
            Fiktives Profilbild
          </div>
        </div>
        <div className="px-4 pb-5 pt-2 sm:px-5">
          <p className="font-display text-lg font-semibold text-brand-dark">
            Musterbetrieb Schmidt Elektro
          </p>
          <p className="text-sm text-ink-muted">Elektriker · Darmstadt & Umgebung</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Installation", "Smart Home", "Notdienst"].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F1F5F9] px-2 py-1 text-xs font-medium text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 grid gap-2.5 border-t border-border pt-4 text-sm text-ink-muted">
            <p className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
              Mo–Fr 7:30–17:00 · Sa nach Vereinbarung
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
              Musterstraße 12 · Wegbeschreibung
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
              Anrufen · Website
            </p>
          </div>
        </div>
      </div>
    </IllustrationFrame>
  );
}

const techItems = [
  { label: "Seitentitel & Meta", icon: Globe, status: "ok" as const },
  { label: "Überschriften (H1–H3)", icon: CheckCircle2, status: "ok" as const },
  { label: "Interne Verlinkung", icon: Wrench, status: "hint" as const },
  { label: "Strukturierte Daten", icon: AlertCircle, status: "hint" as const },
  { label: "Indexierung & Crawling", icon: Search, status: "ok" as const },
  { label: "Mobile Darstellung", icon: CheckCircle2, status: "ok" as const },
];

export function SeoChecklistIllustration() {
  return (
    <IllustrationFrame label="Technische Prüfübersicht" badge="Beispielstatus">
      <ul className="space-y-2">
        {techItems.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-white px-3.5 py-3 sm:px-4"
            >
              <span className="flex items-center gap-2.5 text-sm text-ink">
                <Icon className="size-4 shrink-0 text-brand/80" strokeWidth={2} aria-hidden />
                {item.label}
              </span>
              <span
                className={
                  item.status === "ok"
                    ? "inline-flex items-center gap-1 rounded-full bg-[#E8F5EC] px-2.5 py-0.5 text-[0.6875rem] font-semibold text-[#1B6B3A]"
                    : "inline-flex items-center gap-1 rounded-full bg-[#FFF8E6] px-2.5 py-0.5 text-[0.6875rem] font-semibold text-[#8A6B12]"
                }
              >
                {item.status === "ok" ? (
                  <>
                    <Check className="size-3" strokeWidth={2.5} aria-hidden />
                    OK
                  </>
                ) : (
                  "Hinweis"
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </IllustrationFrame>
  );
}

export function SeoDashboardIllustration() {
  return (
    <IllustrationFrame
      label="Analytics-Vorschau"
      badge="Beispielansicht · fiktive Daten"
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <MetricCard label="Klicks" value="124" delta="+12 %" />
        <MetricCard label="Impressionen" value="2.840" delta="+8 %" />
        <MetricCard label="Ø Position" value="8,4" delta="Beispiel" smallDelta />
      </div>
      <AnalyticsLineChart className="mt-4 h-36 sm:h-40" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-subtle">
        Suchanfragen (Beispiel)
      </p>
      <ul className="mt-2 space-y-1.5">
        {[
          "elektriker darmstadt",
          "notdienst elektro region",
          "installation gewerbe",
        ].map((q) => (
          <li
            key={q}
            className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs text-ink ring-1 ring-border/70 sm:text-sm"
          >
            <span>{q}</span>
            <span className="tabular-nums text-ink-subtle">—</span>
          </li>
        ))}
      </ul>
    </IllustrationFrame>
  );
}

function MetricCard({
  label,
  value,
  delta,
  smallDelta,
}: {
  label: string;
  value: string;
  delta: string;
  smallDelta?: boolean;
}) {
  return (
    <div className="rounded-xl bg-white px-2.5 py-3 ring-1 ring-border/70 sm:px-3">
      <p className="text-[0.625rem] font-semibold uppercase tracking-wide text-ink-subtle sm:text-[0.6875rem]">
        {label}
      </p>
      <p className="mt-1 font-display text-lg font-semibold tabular-nums text-brand-dark sm:text-xl">
        {value}
      </p>
      <p
        className={`mt-0.5 font-medium text-[#1B6B3A] ${smallDelta ? "text-[0.625rem] text-ink-subtle" : "text-[0.6875rem]"}`}
      >
        {delta}
      </p>
    </div>
  );
}

function AnalyticsLineChart({ className }: { className?: string }) {
  const id = "seoDashChartFill";
  const points = "12,88 44,72 76,78 108,52 140,58 172,42 204,48 236,32 268,38";
  return (
    <svg
      viewBox="0 0 280 100"
      className={`w-full rounded-xl bg-white ring-1 ring-border/70 ${className ?? ""}`}
      role="img"
      aria-label="Fiktives Liniendiagramm mit Monatsachsen"
    >
      {[20, 40, 60, 80].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2="268"
          y2={y}
          stroke="#E8EDF3"
          strokeWidth="1"
        />
      ))}
      <text x="12" y="96" fill="#94A3B8" fontSize="8">
        Jan
      </text>
      <text x="120" y="96" fill="#94A3B8" fontSize="8">
        Feb
      </text>
      <text x="248" y="96" fill="#94A3B8" fontSize="8">
        Mär
      </text>
      <polyline
        fill="none"
        stroke="#1B4F8C"
        strokeWidth="2.5"
        strokeLinecap="round"
        points={points}
      />
      <polyline
        fill={`url(#${id})`}
        stroke="none"
        points={`${points} 268,88 12,88`}
      />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4F8C" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1B4F8C" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SeoMonthlyReportIllustration() {
  return (
    <ReportShell className="w-full min-w-0">
      <p className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-dark ring-1 ring-brand/15">
        Musterbericht – Beispieldaten
      </p>
      <div className="mt-4 border-b border-border pb-4">
        <p className="font-display text-2xl font-semibold tracking-tight text-brand-dark sm:text-[1.75rem]">
          SEO Monatsbericht · März
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          Berichtszeitraum 01.03.–31.03. · fiktive Werte
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Klicks" value="124" delta="+12 % zum Vormonat" />
        <MetricCard label="Impressionen" value="2.840" delta="+8 %" />
        <MetricCard label="Ø Position" value="8,4" delta="Beispielwert" smallDelta />
        <MetricCard label="CTR" value="4,4 %" delta="Beispiel" smallDelta />
      </div>

      <AnalyticsLineChart className="mt-5 h-40 sm:h-48" />

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            Top-Suchanfragen
          </p>
          <ul className="mt-2 space-y-2 text-sm text-ink">
            <li className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
              <span>handwerker region</span>
              <span className="tabular-nums text-ink-subtle">42</span>
            </li>
            <li className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
              <span>dienstleister ort</span>
              <span className="tabular-nums text-ink-subtle">28</span>
            </li>
            <li className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2">
              <span>leistung stadt</span>
              <span className="tabular-nums text-ink-subtle">19</span>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            Maßnahmen (Beispiel)
          </p>
          <ul className="mt-2 space-y-2 text-sm text-ink-muted">
            <li className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-cta" aria-hidden />
              Meta-Daten Startseite angepasst
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-cta" aria-hidden />
              Interne Verlinkung Leistungen
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-cta" aria-hidden />
              Google-Profil mit Öffnungszeiten
            </li>
          </ul>
        </div>
      </div>
    </ReportShell>
  );
}

function ReportShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[20px] border border-white/20 bg-white p-5 shadow-[0_32px_64px_-36px_rgba(0,0,0,0.5)] sm:p-7 lg:p-8 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}