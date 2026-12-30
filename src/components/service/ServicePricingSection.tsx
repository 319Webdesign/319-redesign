import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { WebsitePackageTable } from "@/components/offers/WebsitePackageTable";
import {
  PricingPackageCards,
  type PricingPackageCardData,
} from "@/components/pricing/PricingPackageCards";
import { websitePackageNotes } from "@/data/offers";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-dark";

export function ServicePricingSection({
  sectionId,
  eyebrow,
  title,
  lead,
  comparisonLabel,
  packages,
  contextNote,
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  lead: string;
  comparisonLabel: string;
  packages: readonly PricingPackageCardData[];
  contextNote?: ReactNode;
}) {
  return (
    <section
      id={sectionId}
      className="relative scroll-mt-24 border-b border-border bg-bg"
      aria-labelledby="service-pricing-heading"
    >
      <span
        id="pakete"
        className="pointer-events-none absolute top-0 scroll-mt-24"
        aria-hidden
      />
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          titleId="service-pricing-heading"
        />

        <PricingPackageCards packages={packages} ctaVariant="inquiry" />

        <details className="group mt-10 rounded-[20px] border border-border bg-white shadow-[0_12px_40px_-28px_rgba(15,23,42,0.18)] lg:mt-12">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg font-medium tracking-tight text-brand-dark sm:text-xl">
              {comparisonLabel}
            </span>
            <ChevronDown
              className="size-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>

          <div className="border-t border-border px-3 pb-6 pt-4 sm:px-5 sm:pb-8">
            <WebsitePackageTable embedded />

            <PackageNotes className="mt-6">
              {websitePackageNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
              {contextNote}
            </PackageNotes>
          </div>
        </details>
      </div>
    </section>
  );
}

export function WebdesignPricingContextNote() {
  return (
    <p>
      Für zwei Branchen gibt es eigene Seiten:{" "}
      <Link href="/webdesign-handwerker" className={textLink}>
        Webdesign für Handwerker
      </Link>{" "}
      und{" "}
      <Link href="/immobilienmakler-webdesign" className={textLink}>
        Webdesign für Immobilienmakler
      </Link>
      . Regionale Landingpages, zum Beispiel{" "}
      <Link href="/webdesign/darmstadt" className={textLink}>
        Webdesign in Darmstadt
      </Link>
      , ergänzen das Angebot bei lokalem Suchbedarf.
    </p>
  );
}