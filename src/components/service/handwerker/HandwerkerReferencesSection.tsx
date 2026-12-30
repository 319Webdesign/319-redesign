import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PortfolioProjectShowcase } from "@/components/portfolio/PortfolioProjectShowcase";
import {
  getPortfolioOverviewItems,
  type PortfolioOverviewDeliverable,
} from "@/data/portfolio-overview";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HandwerkerReferencesSection({
  sectionId,
  eyebrow,
  title,
  portfolioHref,
  portfolioLabel,
  projects,
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  portfolioHref: string;
  portfolioLabel: string;
  projects: readonly {
    slug: string;
    description: string;
    deliverables: readonly [string, string, string];
  }[];
}) {
  const overview = getPortfolioOverviewItems();

  const items = projects
    .map((config) => {
      const base = overview.find((entry) => entry.slug === config.slug);
      if (!base) return null;
      return {
        ...base,
        description: config.description,
        deliverables: config.deliverables,
      } satisfies PortfolioOverviewDeliverable;
    })
    .filter((item): item is PortfolioOverviewDeliverable => item !== null);

  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-b border-border bg-[#F8F8F6]"
    >
      <div className="site-container pb-4 pt-8 md:pb-6 md:pt-12">
        <HomeSectionHeader eyebrow={eyebrow} title={title} />
      </div>
      {items.map((item, index) => (
        <div key={item.slug}>
          {index > 0 ? (
            <div className="site-container" aria-hidden>
              <hr className="border-0 border-t border-border/70" />
            </div>
          ) : null}
          <PortfolioProjectShowcase
            item={item}
            priority={index === 0}
            anchorId={undefined}
            compact
          />
        </div>
      ))}
      <div className="site-container pb-10 pt-2 md:pb-14">
        <p>
          <Link
            href={portfolioHref}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand/25 underline-offset-4 transition-colors hover:text-brand"
          >
            {portfolioLabel}
            <ArrowRight
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </p>
      </div>
    </section>
  );
}