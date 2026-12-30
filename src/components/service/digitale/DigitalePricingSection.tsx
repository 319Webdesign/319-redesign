import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import {
  digitalePricingRows,
  digitalePricingSection,
} from "@/data/digitale-loesungen-page";
import { digitalSolutionPricingNotes } from "@/data/offers";
import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  ArrowRight,
  GitBranch,
  LayoutDashboard,
  PanelsTopLeft,
  Plug,
  Users,
} from "lucide-react";

const pricingIcons: Record<(typeof digitalePricingRows)[number]["id"], LucideIcon> = {
  forms: PanelsTopLeft,
  automation: GitBranch,
  api: Plug,
  dashboard: LayoutDashboard,
  portal: Users,
  webapp: AppWindow,
};

export function DigitalePricingSection() {
  return (
    <section
      id={digitalePricingSection.id}
      className="scroll-mt-24 border-b border-border bg-[#F7F8FA]"
      aria-labelledby="digitale-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={digitalePricingSection.eyebrow}
          title={digitalePricingSection.title}
          lead={digitalePricingSection.lead}
          titleId="digitale-pricing-heading"
        />

        <div className="mt-8 overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_16px_48px_-30px_rgba(15,23,42,0.18)] lg:mt-10">
          <ul className="divide-y divide-border">
            {digitalePricingRows.map((row) => {
              const Icon = pricingIcons[row.id];
              return (
                <li
                  key={row.id}
                  className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:px-7 sm:py-5"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-ink sm:text-base">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FA]">
                      <Icon className="size-[1.125rem] stroke-[1.6] text-brand" aria-hidden />
                    </span>
                    {row.name}
                  </span>
                  <span className="pl-12 font-display text-lg font-bold tabular-nums text-brand-dark sm:pl-0 sm:text-xl">
                    {row.priceLabel}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <PackageNotes className="mt-8 lg:mt-10">
          {digitalSolutionPricingNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </PackageNotes>

        <p className="mt-8 text-center">
          <Button
            href={digitalePricingSection.ctaHref}
            variant="primary"
            size="md"
            className="hero-home-cta group w-full max-w-md rounded-full sm:w-auto"
          >
            <span className="inline-flex items-center justify-center gap-2">
              {digitalePricingSection.ctaLabel}
              <ArrowRight
                className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </Button>
        </p>
      </div>
    </section>
  );
}