import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import { buildContactUrl } from "@/lib/build-contact-url";
import {
  CorporateBrandboardIllustration,
  CorporateLogoPresentation,
  CorporateStationeryIllustration,
} from "@/components/service/corporate/CorporateDesignFeatureIllustrations";
import {
  corporateDesignPackages,
  corporateDesignPricingSection,
} from "@/data/corporate-design-page";
import { corporateDesignPackageNotes } from "@/data/offers";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";

type Pkg = (typeof corporateDesignPackages)[number];

const headerBackdrop: Record<Pkg["headerKey"], string> = {
  logo: "bg-[#D4DCE8]",
  brand: "bg-[#E8EEF6]",
  business: "bg-[#CCD4DF]",
};

function PackageHeaderVisual({ headerKey }: { headerKey: Pkg["headerKey"] }) {
  const Visual =
    headerKey === "logo"
      ? CorporateLogoPresentation
      : headerKey === "brand"
        ? CorporateBrandboardIllustration
        : CorporateStationeryIllustration;

  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden",
        headerBackdrop[headerKey],
      )}
    >
      <div className="h-full w-[108%] max-w-none shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
        <Visual layout="pricing" />
      </div>
    </div>
  );
}

function CorporatePackageCard({ pkg }: { pkg: Pkg }) {
  const featured = pkg.featured === true;

  return (
    <article
      id={pkg.id}
      className={cn(
        "scroll-mt-28 flex h-full flex-col overflow-hidden rounded-[20px] border bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)]",
        featured ? "border-brand ring-1 ring-brand/20" : "border-border",
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden ring-1 ring-inset ring-black/5">
        <PackageHeaderVisual headerKey={pkg.headerKey} />
      </div>

      <div className="flex min-h-[22rem] flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-brand-dark">
              {pkg.name}
            </h3>
            {"featuredHint" in pkg && pkg.featuredHint ? (
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand">
                {pkg.featuredHint}
              </p>
            ) : null}
          </div>
          <p className="shrink-0 text-right font-display text-lg font-semibold tabular-nums text-brand-dark sm:text-xl">
            {pkg.priceLabel}
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
          {pkg.description}
        </p>

        <ul className="mt-5 flex-1 space-y-2.5">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm leading-snug text-ink">
              <Check
                className="mt-0.5 size-4 shrink-0 text-cta"
                strokeWidth={2.25}
                aria-hidden
              />
              {feature}
            </li>
          ))}
        </ul>

        <p className="mt-auto border-t border-border pt-6">
          <Button
            href={buildContactUrl({
              leistung: "corporate-design",
              paket: pkg.id,
              quelle: "corporate-design",
            })}
            variant="primary"
            size="md"
            className="hero-home-cta group w-full max-w-none rounded-full"
          >
            <span className="inline-flex w-full items-center justify-center gap-2">
              {pkg.ctaLabel}
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>
        </p>
      </div>
    </article>
  );
}

export function CorporateDesignPricingSection() {
  return (
    <section
      id={corporateDesignPricingSection.id}
      className="scroll-mt-24 border-b border-border bg-bg"
      aria-labelledby="corporate-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={corporateDesignPricingSection.eyebrow}
          title={corporateDesignPricingSection.title}
          lead={corporateDesignPricingSection.lead}
          titleId="corporate-pricing-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {corporateDesignPackages.map((pkg) => (
            <li key={pkg.id} className="flex">
              <CorporatePackageCard pkg={pkg} />
            </li>
          ))}
        </ul>

        <PackageNotes className="mt-8 lg:mt-10">
          {corporateDesignPackageNotes.map((note: string) => (
            <p key={note}>{note}</p>
          ))}
        </PackageNotes>
      </div>
    </section>
  );
}