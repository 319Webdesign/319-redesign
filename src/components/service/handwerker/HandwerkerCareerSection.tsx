import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

export function HandwerkerCareerSection({
  eyebrow,
  title,
  lead,
  points,
  note,
  ctaLabel,
  ctaHref,
  image,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  points: readonly string[];
  note: string;
  ctaLabel: string;
  ctaHref: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-brand">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <HomeSectionHeader
              eyebrow={eyebrow}
              title={title}
              lead={lead}
              onDark
            />
            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2.5 text-sm text-white/88 sm:text-base"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-cta"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/65">{note}</p>
            <p className="mt-8">
              <Button
                href={ctaHref}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-white/15 bg-[#0c1f38] shadow-[0_28px_56px_-24px_rgba(0,0,0,0.55)]">
            <div className="relative aspect-[10/11] sm:aspect-[4/5] lg:aspect-[5/6]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                style={{
                  objectPosition: image.objectPosition ?? "center 42%",
                }}
                sizes="(min-width: 1024px) 42vw, 92vw"
                loading="lazy"
              />
            </div>
            <p className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-white/60">
              Ausschnitt aus dem Karriere- und Bewerbungsbereich von
              Elektrotechnik Mager – als Orientierung für den digitalen
              Bewerbungsprozess.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}