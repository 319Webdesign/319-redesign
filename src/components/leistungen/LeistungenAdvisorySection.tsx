import { Button } from "@/components/ui/Button";
import { leistungenAdvisory } from "@/data/service-overview";
import { siteConfig } from "@/data/site";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";

export function LeistungenAdvisorySection() {
  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="leistungen-advisory-heading"
    >
      <div className="site-container max-w-6xl py-10 sm:py-12 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-h-[22rem] w-full max-w-sm overflow-hidden rounded-[20px] bg-bg-muted lg:mx-0 lg:max-h-[26rem]">
              <Image
                src={leistungenAdvisory.image.src}
                alt={leistungenAdvisory.image.alt}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 38vw, 85vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              {leistungenAdvisory.eyebrow}
            </p>
            <h2
              id="leistungen-advisory-heading"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-brand-dark sm:text-3xl"
            >
              {leistungenAdvisory.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {leistungenAdvisory.lead}
            </p>

            <ul className="mt-6 space-y-3">
              {leistungenAdvisory.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm font-medium text-brand-dark sm:text-base"
                >
                  <Check
                    className="mt-0.5 size-5 shrink-0 text-brand"
                    strokeWidth={2}
                    aria-hidden
                  />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={leistungenAdvisory.primaryHref}
                variant="primary"
                size="md"
                className="group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {leistungenAdvisory.primaryCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
              <Button
                href={siteConfig.whatsappHref}
                variant="secondary"
                size="md"
                className="group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  Per WhatsApp schreiben
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}