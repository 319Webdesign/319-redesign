import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import { seoPackageNotes, seoPackages, type SeoPackage } from "@/data/offers";
import { contactSeoPaket } from "@/lib/build-contact-url";
import type { ContactQuelle } from "@/data/contact-sources";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";

function SeoPackageCard({
  pkg,
  contactQuelle,
}: {
  pkg: SeoPackage;
  contactQuelle: ContactQuelle;
}) {
  const featured = pkg.featured === true;

  return (
    <article
      id={pkg.id}
      className={cn(
        "scroll-mt-28 flex h-full flex-col overflow-hidden rounded-[20px] border shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)]",
        featured
          ? "border-white/10 bg-[linear-gradient(148deg,#07182E_0%,#0D2949_52%,#173F69_100%)] text-white"
          : "border-border bg-white",
      )}
    >
      <div
        className={cn(
          "border-b px-6 py-5 sm:px-7",
          featured ? "border-white/10" : "border-border bg-[#F4F6F9]",
        )}
      >
        {pkg.featuredBadge ? (
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cta">
            {pkg.featuredBadge}
          </p>
        ) : pkg.priceSuffix ? (
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.12em]",
              featured ? "text-white/65" : "text-ink-subtle",
            )}
          >
            {pkg.priceSuffix}
          </p>
        ) : null}
        <h3
          className={cn(
            "font-display text-xl font-semibold tracking-tight",
            featured ? "text-white" : "text-brand-dark",
          )}
        >
          {pkg.name}
        </h3>
        <p
          className={cn(
            "mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight sm:text-[1.75rem]",
            featured ? "text-white" : "text-brand-dark",
          )}
        >
          {pkg.priceLabel}
        </p>
        {pkg.contractBadge ? (
          <p
            className={cn(
              "mt-2 inline-flex rounded-md px-2 py-1 text-xs font-semibold",
              featured
                ? "bg-white/10 text-cta"
                : "bg-brand/8 text-brand-dark",
            )}
          >
            {pkg.contractBadge}
          </p>
        ) : null}
      </div>

      <div className="flex min-h-[22rem] flex-1 flex-col p-6 sm:p-7 lg:min-h-[24rem]">
        <p
          className={cn(
            "text-sm leading-relaxed sm:text-[0.9375rem]",
            featured ? "text-white/75" : "text-ink-muted",
          )}
        >
          {pkg.description}
        </p>

        <ul className="mt-5 space-y-2.5">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className={cn(
                "flex gap-2.5 text-sm leading-snug",
                featured ? "text-white/90" : "text-ink",
              )}
            >
              <Check
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  featured ? "text-cta" : "text-cta",
                )}
                strokeWidth={2.25}
                aria-hidden
              />
              {feature}
            </li>
          ))}
        </ul>

        {pkg.footnote ? (
          <p
            className={cn(
              "mt-5 text-xs leading-relaxed sm:text-[0.8125rem]",
              featured ? "text-white/60" : "text-ink-subtle",
            )}
          >
            {pkg.footnote}
          </p>
        ) : null}

        <p
          className={cn(
            "mt-auto border-t pt-6",
            featured ? "border-white/10" : "border-border",
          )}
        >
          <Button
            href={contactSeoPaket(pkg.id, contactQuelle)}
            variant="primary"
            size="md"
            className={cn(
              "hero-home-cta group w-full max-w-none rounded-full",
              featured &&
                "!shadow-[0_14px_32px_-12px_rgba(250,204,21,0.55)]",
            )}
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

export function ServiceSeoPricingSection({
  sectionId,
  eyebrow,
  title,
  lead,
  contactQuelle = "lokale-seo",
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  lead: string;
  contactQuelle?: ContactQuelle;
}) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-b border-border bg-bg"
      aria-labelledby="seo-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          titleId="seo-pricing-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {seoPackages.map((pkg) => (
            <li key={pkg.id}>
              <SeoPackageCard pkg={pkg} contactQuelle={contactQuelle} />
            </li>
          ))}
        </ul>

        <PackageNotes className="mt-8 lg:mt-10">
          {seoPackageNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </PackageNotes>
      </div>
    </section>
  );
}