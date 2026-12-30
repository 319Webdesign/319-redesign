import { cn } from "@/lib/cn";

const MONTHS = ["Monat 1", "Monat 3", "Monat 6", "Monat 12"] as const;

/** Schematische Kurve – keine Messwerte. */
const CURVE_POINTS =
  "16,118 72,108 128,98 184,72 240,58 296,48";

type SeoVisibilityChartProps = {
  /** `cover` für Titelgrafiken, `article` für größere Infografik im Fließtext */
  density?: "cover" | "article";
  chartId?: string;
  className?: string;
};

export function SeoVisibilityChart({
  density = "cover",
  chartId = "seoVisibilityChart",
  className,
}: SeoVisibilityChartProps) {
  const isArticle = density === "article";

  return (
    <div
      className={cn(
        "rounded-xl border border-border/80 bg-white p-4 shadow-sm ring-1 ring-border/50 sm:p-5",
        isArticle && "p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3
          className={cn(
            "font-display font-medium text-ink",
            isArticle ? "text-lg sm:text-xl" : "text-sm sm:text-base",
          )}
        >
          Entwicklung der Sichtbarkeit
        </h3>
        <span className="rounded-full bg-brand/8 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wide text-brand sm:text-[0.6875rem]">
          Beispielhafter Verlauf
        </span>
      </div>
      <svg
        viewBox="0 0 320 140"
        className={cn(
          "mt-4 w-full text-ink-subtle",
          isArticle ? "h-40 sm:h-48" : "h-[7.25rem] sm:h-32",
        )}
        role="img"
        aria-label="Schematische SEO-Entwicklungskurve ohne konkrete Kennzahlen"
      >
        {[28, 52, 76, 100].map((y) => (
          <line
            key={y}
            x1="12"
            y1={y}
            x2="308"
            y2={y}
            stroke="#E8EDF3"
            strokeWidth="1"
          />
        ))}
        <defs>
          <linearGradient id={`${chartId}-stroke`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#123A6B" />
            <stop offset="55%" stopColor="#1B4F8C" />
            <stop offset="100%" stopColor="#2B6CB0" />
          </linearGradient>
          <linearGradient id={`${chartId}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B4F8C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1B4F8C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          fill={`url(#${chartId}-fill)`}
          stroke="none"
          points={`${CURVE_POINTS} 296,128 16,128`}
        />
        <polyline
          fill="none"
          stroke={`url(#${chartId}-stroke)`}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={CURVE_POINTS}
        />
        {[
          [16, 118],
          [128, 98],
          [240, 58],
          [296, 48],
        ].map(([cx, cy], i) => (
          <circle
            key={MONTHS[i]}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#fff"
            stroke="#1B4F8C"
            strokeWidth="2"
          />
        ))}
        <line x1="12" y1="128" x2="308" y2="128" stroke="#CBD5E1" strokeWidth="1" />
      </svg>
      <ol className="mt-2 flex justify-between gap-1 px-1 text-[0.625rem] font-medium text-ink-subtle sm:text-xs">
        {MONTHS.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ol>
    </div>
  );
}