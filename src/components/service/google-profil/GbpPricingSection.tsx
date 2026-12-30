import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import {
  googleProfilCarePackageContent,
  googleProfilPricingSection,
  googleProfilSetupPackageContent,
} from "@/data/google-unternehmensprofil-page";
import {
  googleProfilPackageNotes,
  googleProfilPackages,
} from "@/data/offers";
import { buildContactUrl } from "@/lib/build-contact-url";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";

export function GbpPricingSection() {
  const setup = googleProfilPackages.setup;
  const care = googleProfilPackages.care;

  return (
    <section
      id={googleProfilPricingSection.id}
      className="scroll-mt-24 border-b border-border bg-bg"
      aria-labelledby="gbp-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={googleProfilPricingSection.eyebrow}
          title={googleProfilPricingSection.title}
          lead={googleProfilPricingSection.lead}
          titleId="gbp-pricing-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <li className="flex">
            <PackageCard
              id={setup.id}
              name={setup.name}
              priceLabel={`${setup.priceLabel} ${setup.priceSuffix}`}
              description={googleProfilSetupPackageContent.description}
              features={googleProfilSetupPackageContent.features}
              footnote={googleProfilSetupPackageContent.footnote}
              ctaLabel={setup.ctaLabel}
              href={buildContactUrl({
                leistung: "seo",
                paket: "google-unternehmensprofil",
                quelle: "google-unternehmensprofil",
              })}
              featured={false}
            />
          </li>
          <li className="flex">
            <PackageCard
              id={care.id}
              name={care.name}
              priceLabel={`${care.priceLabel} ${care.priceSuffix}`}
              description={googleProfilCarePackageContent.description}
              features={googleProfilCarePackageContent.features}
              footnote={googleProfilCarePackageContent.contractNote}
              ctaLabel={care.ctaLabel}
              href={buildContactUrl({
                leistung: "seo",
                paket: "profilpflege",
                quelle: "google-unternehmensprofil",
              })}
              featured
            />
          </li>
        </ul>

        <PackageNotes className="mt-8 lg:mt-10">
          {googleProfilPackageNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </PackageNotes>
      </div>
    </section>
  );
}

function PackageCard({
  id,
  name,
  priceLabel,
  description,
  features,
  footnote,
  ctaLabel,
  href,
  featured,
}: {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  features: readonly string[];
  footnote: string;
  ctaLabel: string;
  href: string;
  featured: boolean;
}) {
  return (
    <article
      id={id}
      className={cn(
        "scroll-mt-28 flex h-full w-full flex-col overflow-hidden rounded-[22px] border shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)]",
        featured
          ? "border-white/10 bg-[linear-gradient(148deg,#07182E_0%,#0D2949_52%,#173F69_100%)] text-white"
          : "border-border bg-white",
      )}
    >
      <div
        className={cn(
          "border-b px-7 py-6 sm:px-8 sm:py-7",
          featured ? "border-white/10" : "border-border bg-[#F4F6F9]",
        )}
      >
        <h3
          className={cn(
            "font-display text-xl font-semibold tracking-tight",
            featured ? "text-white" : "text-brand-dark",
          )}
        >
          {name}
        </h3>
        <p
          className={cn(
            "mt-2 font-display text-2xl font-semibold tabular-nums sm:text-[1.875rem]",
            featured ? "text-white" : "text-brand-dark",
          )}
        >
          {priceLabel}
        </p>
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed",
            featured ? "text-white/78" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-7 py-6 sm:px-8 sm:py-7">
        <ul className="space-y-2.5">
          {features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm leading-snug">
              <Check
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  featured ? "text-cta" : "text-cta",
                )}
                strokeWidth={2.25}
                aria-hidden
              />
              <span className={featured ? "text-white/92" : "text-ink"}>{feature}</span>
            </li>
          ))}
        </ul>
        <p
          className={cn(
            "mt-5 text-xs leading-relaxed",
            featured ? "text-white/55" : "text-ink-subtle",
          )}
        >
          {footnote}
        </p>
        <p className="mt-auto border-t border-border/80 pt-6">
          <Button
            href={href}
            variant="primary"
            size="md"
            className={cn(
              "hero-home-cta group w-full max-w-none rounded-full",
              featured && "!shadow-[0_14px_32px_-12px_rgba(250,204,21,0.55)]",
            )}
          >
            <span className="inline-flex w-full items-center justify-center gap-2">
              {ctaLabel}
              <ArrowRight
                className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </Button>
        </p>
      </div>
    </article>
  );
}