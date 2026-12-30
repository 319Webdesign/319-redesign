import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import { maintenancePackageNotes } from "@/data/offers";
import {
  contactBetreuungPaket,
  contactLeistungOnly,
} from "@/lib/build-contact-url";
import {
  betreuungAdHocOffer,
  betreuungContractDetails,
  betreuungContractHighlights,
  betreuungExcludedSection,
  betreuungMaintenanceCards,
  betreuungPricingSection,
} from "@/data/betreuung-page";
import { cn } from "@/lib/cn";
import {
  ArrowRight,
  BadgeEuro,
  Calendar,
  CalendarCheck,
  Check,
  Clock,
  Minus,
  Timer,
} from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Card = (typeof betreuungMaintenanceCards)[number];

const highlightIcons: LucideIcon[] = [
  Calendar,
  CalendarCheck,
  BadgeEuro,
  Timer,
];

function MaintenancePackageCard({ pkg }: { pkg: Card }) {
  const featured = pkg.featured === true;

  return (
    <article
      id={pkg.id}
      className={cn(
        "scroll-mt-28 flex h-full flex-col overflow-hidden rounded-[22px] border shadow-[0_16px_48px_-28px_rgba(15,23,42,0.22)]",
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
          {pkg.name}
        </h3>
        <p
          className={cn(
            "mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight sm:text-[1.875rem]",
            featured ? "text-white" : "text-brand-dark",
          )}
        >
          {pkg.priceLabel}
        </p>
        <div
          className={cn(
            "mt-4 flex items-center gap-3 rounded-2xl px-4 py-3.5 ring-1",
            featured
              ? "bg-white/10 text-white ring-white/20"
              : "bg-white text-brand-dark ring-brand/12 shadow-[0_10px_28px_-20px_rgba(27,79,140,0.35)]",
          )}
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl",
              featured ? "bg-white/15 text-cta" : "bg-brand/10 text-brand",
            )}
            aria-hidden
          >
            <Clock className="size-5" strokeWidth={2} />
          </span>
          <p className="min-w-0">
            <span className="block font-display text-lg font-semibold tabular-nums tracking-tight sm:text-xl">
              {pkg.minutesPerMonth} Minuten
            </span>
            <span
              className={cn(
                "mt-0.5 block text-xs font-medium sm:text-sm",
                featured ? "text-white/75" : "text-ink-muted",
              )}
            >
              monatliche Änderungszeit
            </span>
          </p>
        </div>
      </div>

      <div className="flex min-h-[24rem] flex-1 flex-col p-7 sm:min-h-[25rem] sm:p-8">
        <p
          className={cn(
            "text-sm leading-relaxed sm:text-[0.9375rem]",
            featured ? "text-white/75" : "text-ink-muted",
          )}
        >
          {pkg.description}
        </p>

        <ul className="mt-6 space-y-3">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className={cn(
                "flex gap-2.5 text-sm leading-snug",
                featured ? "text-white/90" : "text-ink",
              )}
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

        <p
          className={cn(
            "mt-auto border-t pt-7",
            featured ? "border-white/10" : "border-border",
          )}
        >
          <Button
            href={contactBetreuungPaket(pkg.id, "betreuung")}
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

function BetreuungContractNotes() {
  const { title, items, links } = betreuungExcludedSection;

  return (
    <PackageNotes className="mt-8 lg:mt-10">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {betreuungContractHighlights.map((text, index) => {
          const Icon = highlightIcons[index] ?? Calendar;
          return (
            <li
              key={text}
              className="flex gap-3 rounded-xl border border-border/80 bg-white px-4 py-3.5 text-sm font-medium text-brand-dark shadow-[0_8px_24px_-20px_rgba(15,23,42,0.18)]"
            >
              <Icon
                className="mt-0.5 size-4 shrink-0 stroke-[1.75] text-brand"
                aria-hidden
              />
              {text}
            </li>
          );
        })}
      </ul>

      <ul className="mt-5 space-y-2 border-t border-border/80 pt-5 text-sm leading-relaxed text-ink-muted">
        {betreuungContractDetails.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="text-ink-subtle" aria-hidden>
              —
            </span>
            {line}
          </li>
        ))}
      </ul>

      {maintenancePackageNotes.map((note) => (
        <p key={note} className="text-sm leading-relaxed text-ink-muted">
          {note}
        </p>
      ))}

      <div className="mt-6 border-t border-border/80 pt-5">
        <h4 className="font-display text-base font-semibold text-brand-dark">
          {title}
        </h4>
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm text-ink-muted"
            >
              <Minus className="mt-0.5 size-3.5 shrink-0 text-ink-subtle" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark"
              >
                {link.label}
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PackageNotes>
  );
}

export function BetreuungPricingSection() {
  const adHoc = betreuungAdHocOffer;

  return (
    <section
      id={betreuungPricingSection.id}
      className="scroll-mt-24 border-b border-border bg-bg"
      aria-labelledby="betreuung-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={betreuungPricingSection.eyebrow}
          title={betreuungPricingSection.title}
          lead={betreuungPricingSection.lead}
          titleId="betreuung-pricing-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          {betreuungMaintenanceCards.map((pkg) => (
            <li key={pkg.id} className="flex">
              <MaintenancePackageCard pkg={pkg} />
            </li>
          ))}
        </ul>

        <BetreuungContractNotes />

        <div className="mt-8 rounded-[22px] border border-brand/15 bg-gradient-to-br from-[#EEF4FA] via-[#F3F7FB] to-[#E8F0F8] px-6 py-8 sm:px-9 sm:py-9 lg:mt-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_auto] lg:gap-10">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-brand-dark sm:text-xl">
                {adHoc.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                {adHoc.lead}
              </p>
            </div>
            <p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-brand-dark sm:text-[2rem] lg:text-center">
              {adHoc.priceLabel}
            </p>
            <p className="shrink-0 lg:justify-self-end">
              <Button
                href={contactLeistungOnly("betreuung", "betreuung")}
                variant="secondary"
                size="md"
                className="group w-full rounded-full lg:w-auto"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  {adHoc.ctaLabel}
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
