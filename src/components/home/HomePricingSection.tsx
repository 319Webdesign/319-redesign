import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import {
  homePricingIntro,
  homePricingMoreServices,
  homePricingPackages,
} from "@/data/home-page";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HomePricingSection() {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="home-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={homePricingIntro.eyebrow}
          title={homePricingIntro.title}
          lead={homePricingIntro.lead}
          titleId="home-pricing-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {homePricingPackages.map((pkg) => (
            <li key={pkg.id}>
              <article
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-[20px] border bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)] transition-shadow duration-300 motion-safe:hover:shadow-[0_22px_52px_-24px_rgba(15,23,42,0.26)]",
                  pkg.featured
                    ? "border-brand ring-1 ring-brand/20"
                    : "border-border",
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-muted">
                  <Image
                    src={pkg.image.src}
                    alt={pkg.image.alt}
                    width={pkg.image.width}
                    height={pkg.image.height}
                    className="h-full w-full object-cover object-top"
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-brand-dark">
                      {pkg.name}
                    </h3>
                    <p className="shrink-0 text-right text-sm font-semibold text-brand-dark sm:text-base">
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-2.5 text-sm leading-snug text-ink"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-cta"
                          strokeWidth={2.25}
                          aria-hidden
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 pt-2">
                    <Link
                      href={pkg.href}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      {pkg.ctaLabel}
                      <ArrowRight
                        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <nav
          aria-label="Weitere Leistungen"
          className="mt-8 border-t border-border pt-8 lg:mt-10"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {homePricingMoreServices.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link
              href="/leistungen"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand"
            >
              Alle Leistungen ansehen
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </p>
        </nav>
      </div>
    </section>
  );
}