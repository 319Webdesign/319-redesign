import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { DigitaleSolutionVisual } from "@/components/service/digitale/DigitaleSolutionVisuals";
import { digitaleSolutionsSection } from "@/data/digitale-loesungen-page";
import { digitalSolutionPricing } from "@/data/offers";

export function DigitaleSolutionsSection() {
  const priceById = Object.fromEntries(
    digitalSolutionPricing.map((row) => [row.id, row.priceLabel]),
  ) as Record<string, string>;

  return (
    <section
      id={digitaleSolutionsSection.id}
      className="scroll-mt-24 border-b border-border bg-[#F7F8FA]"
      aria-labelledby="digitale-solutions-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={digitaleSolutionsSection.eyebrow}
          title={digitaleSolutionsSection.title}
          titleId="digitale-solutions-heading"
        />

        <ul className="mt-8 grid list-none gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-10 xl:gap-7">
          {digitaleSolutionsSection.items.map((item) => (
            <li key={item.id} className="min-w-0">
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_16px_48px_-30px_rgba(15,23,42,0.2)]">
                <div className="border-b border-border/80 bg-[#EEF2F7] p-3 pb-3 sm:p-4">
                  <DigitaleSolutionVisual kind={item.visual} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-brand-dark">
                      {item.title}
                    </h3>
                    <p className="shrink-0 text-sm font-semibold tabular-nums text-brand">
                      {priceById[item.id]}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
                    {item.examples.map((ex) => (
                      <li key={ex} className="flex gap-2 text-sm text-ink">
                        <span className="text-cta" aria-hidden>
                          ·
                        </span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}