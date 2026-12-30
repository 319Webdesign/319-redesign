import { ProjectDevicePreview } from "@/components/portfolio/ProjectDevicePreview";
import type { PortfolioOverviewDeliverable } from "@/data/portfolio-overview";
import type { GoogleReview } from "@/lib/google-reviews";
import { cn } from "@/lib/cn";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";

type PortfolioProjectShowcaseProps = {
  item: PortfolioOverviewDeliverable;
  review?: GoogleReview;
  priority?: boolean;
  anchorId?: string;
  /** Reduzierte Abstände für eingebettete Listen (z. B. Handwerker-Landingpage) */
  compact?: boolean;
};

function RatingStars({ rating }: { rating: number }) {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));

  return (
    <span className="flex gap-0.5 text-cta" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-3.5",
            i < filled ? "fill-current" : "fill-none text-ink-subtle",
          )}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

const linkClass =
  "group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand/50";

export function PortfolioProjectShowcase({
  item,
  review,
  priority,
  anchorId,
  compact = false,
}: PortfolioProjectShowcaseProps) {
  const quote = review?.text?.trim();

  return (
    <article
      id={anchorId}
      className={cn(
        "scroll-mt-24",
        compact
          ? "py-8 sm:py-9 lg:py-10"
          : "border-b border-border/80 py-12 last:border-b-0 sm:py-14 lg:py-[4.65rem]",
      )}
    >
      <div className="site-container">
          <div
            className={cn(
              "flex flex-col lg:grid lg:grid-cols-[minmax(0,52%)_minmax(0,48%)] lg:items-center",
              compact
                ? "gap-6 lg:gap-12 xl:gap-14"
                : "gap-8 lg:gap-14 xl:gap-[4.25rem]",
            )}
          >
            <header className="lg:col-start-2 lg:row-start-1">
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-cta"
                  aria-hidden
                />
                {item.categoryLabel}
              </p>
              <h2 className="mt-3 font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2.25rem] lg:text-[2.625rem] lg:leading-[1.08]">
                {item.name}
              </h2>
            </header>

            <div className="group/preview lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:scale-[1.04] lg:origin-center">
              <ProjectDevicePreview
                desktop={item.desktop}
                mobile={item.mobile}
                priority={priority}
                className={cn(compact && "lg:max-w-[108%] lg:-translate-x-[2%]")}
                mobileClassName={cn(
                  compact &&
                    "sm:right-6 sm:-bottom-6 sm:w-[32%] sm:max-w-[10.5rem]",
                )}
              />
            </div>

            <div className="lg:col-start-2 lg:row-start-2">
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {item.description}
              </p>

              {item.metric ? (
                <div className="mt-8">
                  <p className="font-display text-3xl font-medium tracking-tight text-brand-dark sm:text-4xl">
                    {item.metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-cta">
                    {item.metric.label}
                  </p>
                  {item.metric.note ? (
                    <p className="mt-1 text-xs text-ink-subtle">
                      {item.metric.note}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-7 lg:mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Was umgesetzt wurde
                </p>
                <ul className="mt-3 divide-y divide-border/80 border-y border-border/80">
                  {item.deliverables.map((line) => (
                    <li
                      key={line}
                      className="py-3.5 text-sm leading-relaxed text-ink sm:text-[0.9375rem]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {quote && review ? (
                <figure className="mt-8 border-l-2 border-cta/80 pl-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <RatingStars rating={review.rating} />
                    <span className="sr-only">
                      {review.rating} von 5 Sternen
                    </span>
                    <span className="text-xs text-ink-subtle">
                      Google-Bewertung
                    </span>
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-ink-muted">
                    „{quote.length > 220 ? `${quote.slice(0, 217)}…` : quote}“
                  </blockquote>
                  <figcaption className="mt-2 text-sm font-medium text-ink">
                    {review.author_name}
                  </figcaption>
                </figure>
              ) : null}

              <p className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                {item.detailHref ? (
                  <Link href={item.detailHref} className={linkClass}>
                    Projekt entdecken
                    <ArrowRight
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                ) : null}
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Website besuchen
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                      aria-hidden
                    />
                  </a>
                ) : null}
              </p>
            </div>
          </div>
        </div>
    </article>
  );
}