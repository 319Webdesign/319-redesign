import { Check, Search } from "lucide-react";
import Image from "next/image";

const checks = ["Klare Leistungen", "Region & Profil", "Saubere Technik"] as const;

export function RatgeberHeroIllustration() {
  return (
    <figure
      className="relative mx-auto w-full max-w-[28rem] lg:max-w-none"
      aria-labelledby="ratgeber-hero-visual-label"
    >
      <p id="ratgeber-hero-visual-label" className="sr-only">
        Illustration mit Website-Vorschau, SEO-Grafik und Checkliste
      </p>
      <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-auto lg:min-h-[22rem]">
        <div className="absolute left-0 top-0 z-10 w-[72%] rotate-[-2deg] overflow-hidden rounded-2xl border border-white/20 bg-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]">
          <Image
            src="/hero/tierhotel-preview.webp"
            alt=""
            width={560}
            height={360}
            className="h-auto w-full object-cover"
            sizes="(min-width: 1024px) 340px, 72vw"
          />
          <p className="bg-[#0F172A]/90 px-3 py-1.5 text-[0.625rem] font-medium text-white/80">
            Kundenprojekt · Vorschau
          </p>
        </div>

        <aside
          className="absolute bottom-[8%] right-0 z-20 w-[58%] rounded-2xl border border-white/15 bg-[linear-gradient(148deg,#07182E_0%,#123A6B_100%)] p-3.5 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)] sm:p-4"
          aria-hidden
        >
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-white/55">
            Beispiel · Sichtbarkeit
          </p>
          <HeroMiniChart />
          <div className="mt-2 flex items-center gap-1.5 text-[0.625rem] text-white/70">
            <Search className="size-3.5 text-cta" aria-hidden />
            Schematische Kurve
          </div>
        </aside>

        <ul
          className="absolute bottom-0 left-[6%] z-30 max-w-[58%] space-y-1.5 rounded-xl border border-white/25 bg-white/95 p-3 shadow-lg backdrop-blur-sm"
          aria-hidden
        >
          {checks.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-ink">
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-cta/30">
                <Check className="size-2.5 text-brand-dark" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function HeroMiniChart() {
  const points = "4,36 28,30 52,32 76,22 100,24";
  return (
    <svg viewBox="0 0 108 40" className="mt-2 h-10 w-full" aria-hidden>
      <polyline
        fill="none"
        stroke="#FACC15"
        strokeWidth="2"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}