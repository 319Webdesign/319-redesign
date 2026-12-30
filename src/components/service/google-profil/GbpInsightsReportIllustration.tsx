export function GbpInsightsReportIllustration() {
  const metrics = [
    { label: "Website-Klicks", value: "86" },
    { label: "Anruf-Klicks", value: "34" },
    { label: "Routen", value: "21" },
    { label: "Profilaufrufe", value: "512" },
    { label: "Neue Bewertungen", value: "2" },
  ];

  return (
    <div
      className="overflow-hidden rounded-[20px] border border-white/12 bg-[#0c1528] p-5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.65)] sm:p-6"
      aria-hidden
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-base font-semibold text-white sm:text-lg">
          Profil-Insights · März
        </p>
        <span className="rounded-full bg-cta/20 px-2.5 py-1 text-[0.625rem] font-semibold text-cta">
          Musterbericht mit Beispieldaten
        </span>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {metrics.map((m) => (
          <li
            key={m.label}
            className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-2.5 sm:px-3 sm:py-3"
          >
            <p className="text-[0.5625rem] leading-snug text-white/55 sm:text-[0.625rem]">
              {m.label}
            </p>
            <p className="font-display text-lg font-semibold tabular-nums text-white sm:text-xl">
              {m.value}
            </p>
          </li>
        ))}
      </ul>
      <svg
        className="mt-4 h-36 w-full rounded-xl bg-white/[0.04] ring-1 ring-white/10 sm:h-40"
        viewBox="0 0 280 100"
        aria-label="Fiktives Liniendiagramm Profilinteraktionen"
      >
        {[20, 40, 60, 80].map((y) => (
          <line key={y} x1="12" y1={y} x2="268" y2={y} stroke="rgba(255,255,255,0.08)" />
        ))}
        <polyline
          fill="none"
          stroke="#F5C400"
          strokeWidth="2.5"
          strokeLinecap="round"
          points="12,72 52,58 92,64 132,42 172,48 212,36 252,30"
        />
        <polyline
          fill="none"
          stroke="#4A8FD4"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
          points="12,82 52,74 92,70 132,62 172,58 212,52 252,48"
        />
        <text x="12" y="96" fill="rgba(255,255,255,0.45)" fontSize="8">
          W1
        </text>
        <text x="120" y="96" fill="rgba(255,255,255,0.45)" fontSize="8">
          W3
        </text>
        <text x="248" y="96" fill="rgba(255,255,255,0.45)" fontSize="8">
          W4
        </text>
      </svg>
      <ul className="mt-3 flex flex-wrap gap-3 text-[0.625rem] text-white/60">
        <li className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-cta" /> Interaktionen
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#4A8FD4]" /> Aufrufe
        </li>
        <li className="rounded-full bg-white/10 px-2 py-0.5">Status: Beispiel</li>
      </ul>
    </div>
  );
}