import { Button } from "@/components/ui/Button";
import { contactQuelleOnly } from "@/lib/build-contact-url";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import Image from "next/image";

const heroScreens = [
  {
    src: "/hero/he-immologis-preview.webp",
    alt: "",
    width: 1600,
    height: 1000,
    className:
      "relative z-20 w-[58%] rotate-[-4deg] shadow-[0_24px_52px_-20px_rgba(0,0,0,0.45)]",
  },
  {
    src: "/hero/tierhotel-preview.webp",
    alt: "",
    width: 1600,
    height: 1000,
    className:
      "absolute left-[8%] top-[14%] z-10 w-[54%] rotate-[3deg] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.4)]",
  },
  {
    src: "/hero/mager-preview.webp",
    alt: "",
    width: 1600,
    height: 1000,
    className:
      "absolute right-0 top-[28%] z-30 w-[50%] rotate-[-2deg] shadow-[0_22px_50px_-20px_rgba(0,0,0,0.42)]",
  },
] as const;

export function PortfolioPageHero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="absolute inset-0 bg-[linear-gradient(128deg,#07182E_0%,#0D2949_48%,#173F69_100%)]"
        aria-hidden
      />

      <div className="site-container relative z-10 flex min-h-[23.75rem] flex-col justify-center py-10 sm:min-h-[26rem] sm:py-12 lg:min-h-[28.75rem] lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <p className="flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/80 lg:justify-start">
              <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
              Referenzen
            </p>

            <h1 className="mt-4 font-display text-[2rem] font-medium leading-[1.1] tracking-tight text-white sm:text-[2.5rem] lg:text-[2.75rem]">
              Webdesign, das für sich spricht.
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
              Entdecken Sie ausgewählte Websites, die ich für Handwerksbetriebe,
              Selbstständige und Unternehmen aus unterschiedlichen Branchen
              umgesetzt habe.
            </p>

            <div className="hero-home-ctas mx-auto mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-start sm:gap-4 lg:mx-0">
              <Button
                href={contactQuelleOnly("portfolio")}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full shrink-0 sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  Eigenes Projekt besprechen
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>

              <Button
                href="#projekte"
                variant="secondary"
                size="md"
                className="hero-home-cta group w-full shrink-0 border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  Referenzen entdecken
                  <ArrowDownRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-y-px"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
            </div>
          </div>

          <div
            className="relative mx-auto aspect-[4/3] w-full max-w-md lg:max-w-none lg:min-h-[17rem]"
            aria-hidden
          >
            {heroScreens.map((screen) => (
              <div
                key={screen.src}
                className={`overflow-hidden rounded-xl ${screen.className}`}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  className="block h-auto w-full"
                  sizes="(min-width: 1024px) 28vw, 70vw"
                  priority
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}