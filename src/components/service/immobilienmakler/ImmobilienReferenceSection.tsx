import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ProjectDevicePreview } from "@/components/portfolio/ProjectDevicePreview";
import { getPortfolioOverviewItems } from "@/data/portfolio-overview";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const linkClass =
  "group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand/50";

export function ImmobilienReferenceSection({
  sectionId,
  eyebrow,
  title,
  categoryLabel,
  name,
  liveUrl,
  liveLabel,
  summary,
  deliverables,
  detailHref,
  detailLabel,
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  categoryLabel: string;
  name: string;
  liveUrl: string;
  liveLabel: string;
  summary: string;
  deliverables: readonly [string, string, string, string];
  detailHref: string;
  detailLabel: string;
}) {
  const preview = getPortfolioOverviewItems().find(
    (entry) => entry.slug === "he-immologis",
  );
  if (!preview) return null;

  return (
    <section
      id={sectionId}
      className="relative scroll-mt-24 border-b border-border bg-[#F8F8F6]"
    >
      <span
        id="referenz-immobilien"
        className="pointer-events-none absolute top-0 scroll-mt-24"
        aria-hidden
      />
      <div className="site-container py-8 md:pb-3 md:pt-12">
        <HomeSectionHeader eyebrow={eyebrow} title={title} />
      </div>

      <article className="pb-10 pt-1 md:pb-12">
        <div className="site-container">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,54%)_minmax(0,46%)] lg:items-center lg:gap-10 xl:gap-12">
            <div className="group/preview">
              <ProjectDevicePreview
                desktop={preview.desktop}
                mobile={preview.mobile}
                priority
                className="lg:max-w-[118%] lg:-translate-x-[3%]"
                mobileClassName="sm:right-7 sm:-bottom-7 sm:w-[34%] sm:max-w-[11.5rem]"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-cta"
                  aria-hidden
                />
                {categoryLabel}
              </p>
              <h2 className="mt-3 font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2rem]">
                {name}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                {summary}
              </p>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Zentrale Leistungen
              </p>
              <ul className="mt-3 divide-y divide-border/80 border-y border-border/80">
                {deliverables.map((line) => (
                  <li
                    key={line}
                    className="py-3 text-sm leading-snug text-ink sm:text-[0.9375rem]"
                  >
                    {line}
                  </li>
                ))}
              </ul>

              <nav
                className="mt-7 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8"
                aria-label="Projektlinks"
              >
                <Link href={detailHref} className={linkClass}>
                  {detailLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {liveLabel}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </nav>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}