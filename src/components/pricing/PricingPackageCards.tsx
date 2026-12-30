import { PricingCardCtaFooter } from "@/components/pricing/PricingCardCtaFooter";
import type { OfferInquiry } from "@/data/offers";
import { cn } from "@/lib/cn";
import { Check } from "lucide-react";
import Image from "next/image";

export type PricingPackageCardData = {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  features: readonly string[];
  featured?: boolean;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
  ctaLabel: string;
  href: string;
  inquiry?: OfferInquiry;
  inquiryHref?: string;
};

export function PricingPackageCards({
  packages,
  ctaVariant = "link",
}: {
  packages: readonly PricingPackageCardData[];
  ctaVariant?: "link" | "inquiry";
}) {
  return (
    <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-7">
      {packages.map((pkg) => (
        <li key={pkg.id}>
          <article
            id={pkg.id}
            className={cn(
              "scroll-mt-28 flex h-full flex-col overflow-hidden rounded-[20px] border bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)] transition-shadow duration-300 motion-safe:hover:shadow-[0_22px_52px_-24px_rgba(15,23,42,0.26)]",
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
                className="h-full w-full object-cover"
                style={{
                  objectPosition: pkg.image.objectPosition ?? "center top",
                }}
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

              {ctaVariant === "inquiry" && pkg.inquiry ? (
                <PricingCardCtaFooter
                  mode="inquiry"
                  inquiry={pkg.inquiry}
                  inquiryHref={pkg.inquiryHref}
                />
              ) : (
                <PricingCardCtaFooter
                  mode="link"
                  href={pkg.href}
                  linkLabel={pkg.ctaLabel}
                />
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}