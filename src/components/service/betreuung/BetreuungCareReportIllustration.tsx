import { Check } from "lucide-react";

const tasks = [
  { label: "Öffnungszeiten aktualisiert", minutes: 10 },
  { label: "Produktbilder ausgetauscht", minutes: 15 },
  { label: "Urlaubshinweis eingebaut", minutes: 10 },
] as const;

export function BetreuungCareReportIllustration() {
  const used = 35;
  const total = 45;
  const pct = Math.round((used / total) * 100);

  return (
    <figure
      className="overflow-hidden rounded-[20px] border border-white/20 bg-white p-5 shadow-[0_32px_64px_-36px_rgba(0,0,0,0.5)] sm:p-7 lg:p-8"
      aria-label="Beispiel eines monatlichen Betreuungsberichts"
    >
      <p className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-dark ring-1 ring-brand/15">
        Musterbericht – Beispieldaten
      </p>
      <div className="mt-4 border-b border-border pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          Betreuungsbericht
        </p>
        <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-brand-dark sm:text-[1.75rem]">
          Business-Paket
        </p>
      </div>

      <ul className="mt-4 space-y-2.5">
        {tasks.map((task) => (
          <li
            key={task.label}
            className="flex items-center justify-between gap-3 rounded-lg bg-[#F8FAFC] px-3 py-2.5 text-sm text-ink"
          >
            <span className="flex min-w-0 items-start gap-2">
              <Check
                className="mt-0.5 size-4 shrink-0 text-cta"
                strokeWidth={2.25}
                aria-hidden
              />
              {task.label}
            </span>
            <span className="shrink-0 tabular-nums text-ink-subtle">
              {task.minutes} Min.
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
          <span>Zeitkontingent</span>
          <span className="tabular-nums text-brand-dark">
            {used} / {total} Min. genutzt
          </span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E8EEF4]">
          <div
            className="h-full rounded-full bg-cta"
            style={{ width: `${pct}%` }}
            role="presentation"
          />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
          <div className="rounded-lg bg-[#F4F6F9] px-2 py-2">
            <dt className="text-ink-subtle">Verwendet</dt>
            <dd className="font-semibold tabular-nums text-brand-dark">
              {used} Min.
            </dd>
          </div>
          <div className="rounded-lg bg-[#F4F6F9] px-2 py-2">
            <dt className="text-ink-subtle">Verfügbar</dt>
            <dd className="font-semibold tabular-nums text-brand-dark">
              {total - used} Min.
            </dd>
          </div>
          <div className="rounded-lg bg-[#F4F6F9] px-2 py-2">
            <dt className="text-ink-subtle">Gesamt</dt>
            <dd className="font-semibold tabular-nums text-brand-dark">
              {total} Min.
            </dd>
          </div>
        </dl>
      </div>

      <p className="mt-5 flex items-center justify-between rounded-xl border border-[#E8F5EC] bg-[#F3FBF6] px-4 py-3 text-sm">
        <span className="font-medium text-[#1B6B3A]">Technische Kontrolle</span>
        <span className="text-[#1B6B3A]">Durchgeführt</span>
      </p>
    </figure>
  );
}
