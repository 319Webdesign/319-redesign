import { HeroGoogleRating } from "@/components/home/HeroGoogleRating";
import { HomeHeroFrame } from "@/components/home/HomeHeroFrame";
import { Button } from "@/components/ui/Button";
import type { HeroShowcaseImage } from "@/data/hero-showcase";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { cn } from "@/lib/cn";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type ServiceHeroBreadcrumb = {
  label: string;
  href?: string;
};

export type ServiceHeroContent = {
  eyebrow: string;
  title: string;
  /** Optional manuelle Zeilen — nur z. B. Relaunch-Hero */
  titleLines?: readonly string[];
  lead: string;
  priceHint?: string;
  /** Z. B. regionale Ergänzung unter dem Lead */
  regionLine?: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
};

export type ServiceHeroPreviewImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function ServiceHero({
  content,
  breadcrumbs,
  reviews,
  previewImage,
  aside,
  copyClassName,
  titleClassName,
  showcaseLeftColumn,
  showcaseRightColumn,
  showProjectShowcase,
  asideGridClassName,
  containerClassName,
  asideColumnClassName,
  leadClassName,
  sectionClassName,
}: {
  content: ServiceHeroContent;
  breadcrumbs: readonly ServiceHeroBreadcrumb[];
  reviews: GoogleReviewsResponse;
  previewImage?: ServiceHeroPreviewImage;
  aside?: ReactNode;
  copyClassName?: string;
  titleClassName?: string;
  showcaseLeftColumn?: readonly HeroShowcaseImage[];
  showcaseRightColumn?: readonly HeroShowcaseImage[];
  /** Startseiten-Projektgalerie (HeroProjectShowcase) statt statischem Aside-Bild */
  showProjectShowcase?: boolean;
  asideGridClassName?: string;
  containerClassName?: string;
  asideColumnClassName?: string;
  leadClassName?: string;
  sectionClassName?: string;
}) {
  const useProjectShowcase = showProjectShowcase === true;

  const heroAside = useProjectShowcase
    ? undefined
    : aside ??
      (previewImage ? (
      <div className="relative rotate-[2deg] overflow-hidden rounded-xl shadow-[0_28px_60px_-22px_rgba(0,0,0,0.48)]">
        <Image
          src={previewImage.src}
          alt={previewImage.alt}
          width={previewImage.width}
          height={previewImage.height}
          className="block h-auto w-full"
          sizes="(min-width: 1024px) 32vw, 88vw"
          priority
        />
      </div>
      ) : null);

  return (
    <HomeHeroFrame
      aside={heroAside}
      copyClassName={copyClassName}
      asideGridClassName={asideGridClassName}
      containerClassName={containerClassName}
      asideColumnClassName={asideColumnClassName}
      sectionClassName={sectionClassName}
      showProjectShowcase={useProjectShowcase}
      showcaseLeftColumn={showcaseLeftColumn}
      showcaseRightColumn={showcaseRightColumn}
    >
      <>
        <nav aria-label="Brotkrumen" className="mb-6 text-left text-sm text-white/55">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((crumb, index) => (
              <li
                key={`${crumb.label}-${index}`}
                className="flex items-center gap-2"
              >
                {index > 0 ? <span aria-hidden>/</span> : null}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="hero-home-rating relative z-10 mx-auto lg:mx-0">
          <HeroGoogleRating className="mx-auto lg:mx-0" prefetched={reviews} />
        </div>

        <p className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/80 lg:justify-start">
          <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
          {content.eyebrow}
        </p>

        <h1
          className={cn(
            "hero-home-title mt-4 text-white",
            content.titleLines?.length ? "text-balance" : "",
            titleClassName,
          )}
        >
          {content.titleLines?.length ? (
            <>
              {content.titleLines.map((line) => (
                <span
                  key={line}
                  className="block w-full max-w-none [text-wrap:wrap]"
                >
                  {line}
                </span>
              ))}
            </>
          ) : (
            content.title
          )}
        </h1>

        <p
          className={cn(
            "hero-home-lead mx-auto mt-4 max-w-none lg:mx-0",
            leadClassName,
          )}
        >
          {content.lead}
        </p>

        {content.regionLine ? (
          <p className="mt-4 text-sm font-medium text-white/80 sm:text-[0.9375rem]">
            {content.regionLine}
          </p>
        ) : null}

        {content.priceHint ? (
          <p className="mt-3 text-sm font-medium text-white/85 sm:text-base">
            {content.priceHint}
          </p>
        ) : null}

        <div className="hero-home-ctas mx-auto mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-start sm:gap-4 lg:mx-0">
          <Button
            href={content.primaryHref}
            variant="primary"
            size="md"
            className="hero-home-cta group w-full shrink-0 sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              {content.primaryCta}
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>

          <Button
            href={content.secondaryHref}
            variant="secondary"
            size="md"
            className="hero-home-cta group w-full shrink-0 border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              {content.secondaryCta}
              <ArrowDownRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-y-px"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>
        </div>
      </>
    </HomeHeroFrame>
  );
}