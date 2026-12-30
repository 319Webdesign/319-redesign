import { cn } from "@/lib/cn";

/** Dark-Mode-Dashboard mit Beispieldaten – kein Zugriff auf echte OS-Daten. */
export function DigitaleOsDashboardMock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid h-full min-h-[24rem] grid-cols-[5.25rem_1fr] overflow-hidden rounded-[18px] border border-white/12 bg-[#0f1728] text-white",
        "shadow-[0_40px_96px_-32px_rgba(0,0,0,0.72),0_16px_40px_-20px_rgba(0,0,0,0.45)]",
        "sm:min-h-[26rem] sm:grid-cols-[6.5rem_1fr] lg:min-h-[27.5rem]",
        className,
      )}
      aria-hidden
    >
      <aside className="border-r border-white/10 bg-[#0a1020] p-3 sm:p-3.5">
        <p className="text-[0.5625rem] font-semibold uppercase tracking-wide text-white/50 sm:text-[0.625rem]">
          319 OS
        </p>
        <ul className="mt-4 space-y-1.5 sm:space-y-2">
          {["Kunden", "Aufgaben", "Plan", "Zeit", "Mail"].map((item, i) => (
            <li
              key={item}
              className={cn(
                "rounded-lg px-2.5 py-2 text-[0.625rem] font-medium sm:text-[0.6875rem]",
                i === 1 ? "bg-brand text-white" : "text-white/65",
              )}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-base font-semibold sm:text-lg">Projektübersicht</p>
          <span className="rounded-full bg-cta/20 px-2.5 py-1 text-[0.5625rem] font-medium text-cta sm:text-[0.625rem]">
            Beispieldaten
          </span>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
          {[
            { l: "Offen", v: "6" },
            { l: "Diese Woche", v: "24h" },
            { l: "Kapazität", v: "72%" },
          ].map((m) => (
            <div
              key={m.l}
              className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-2.5 sm:px-3 sm:py-3"
            >
              <dt className="text-[0.5625rem] text-white/55 sm:text-[0.625rem]">{m.l}</dt>
              <dd className="font-display text-base font-semibold sm:text-lg">{m.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-3.5">
          <p className="text-[0.625rem] font-medium text-white/70 sm:text-[0.6875rem]">
            Wochenplanung
          </p>
          <div className="mt-2.5 grid grid-cols-5 gap-1.5 sm:gap-2">
            {["Mo", "Di", "Mi", "Do", "Fr"].map((d, i) => (
              <Quick
                key={d}
                label={d}
                fill={i === 2 ? 85 : i === 4 ? 45 : 60}
              />
            ))}
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {[
            { name: "Website Relaunch Kunde A", pct: 65 },
            { name: "SEO-Betreuung Kunde B", pct: 40 },
          ].map((p) => (
            <li
              key={p.name}
              className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5 sm:py-3"
            >
              <p className="truncate text-[0.625rem] text-white/85 sm:text-[0.6875rem]">
                {p.name}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-brand to-cta"
                  style={{ width: `${p.pct}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Quick({ label, fill }: { label: string; fill: number }) {
  return (
    <p className="text-center">
      <span className="text-[0.5625rem] text-white/50 sm:text-[0.625rem]">{label}</span>
      <span className="mx-auto mt-1.5 flex h-9 w-full items-end justify-center rounded bg-white/5 px-0.5 pb-0.5 sm:h-10">
        <span
          className="w-full rounded-sm bg-brand/80"
          style={{ height: `${fill}%` }}
          aria-hidden
        />
      </span>
    </p>
  );
}