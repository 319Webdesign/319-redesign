"use client";

import { ReferenceReview } from "@/components/home/reference/ReferenceReview";
import { ReferenceWebsitePreview } from "@/components/home/reference/ReferenceWebsitePreview";
import { Button } from "@/components/ui/Button";
import type { HomeReferenceSlide } from "@/data/home-references";
import { cn } from "@/lib/cn";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";

type ReferenceProjectCardProps = {
  slide: HomeReferenceSlide;
  priorityImage?: boolean;
};

function RatingStars({ rating }: { rating: number }) {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));

  return (
    <span className="flex gap-0.5 text-cta" aria-hidden>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "size-3.5",
            index < filled ? "fill-current" : "fill-none text-white/35",
          )}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

export function ReferenceProjectCard({
  slide,
  priorityImage = false,
}: ReferenceProjectCardProps) {
  const { review } = slide;
  const logoSrc = slide.logoSrc ?? review.profile_photo_url ?? undefined;
  const logoUnoptimized =
    logoSrc?.startsWith("http") || logoSrc?.endsWith(".svg");

  return (
    <article
      className="reference-project-card group/ref-card flex w-full flex-col overflow-hidden rounded-[24px] shadow-[0_24px_64px_-22px_rgba(15,23,42,0.28)] lg:h-[28.75rem] lg:min-h-0 lg:flex-row lg:items-stretch"
      style={{ backgroundColor: slide.backgroundColor }}
    >
      <div className="flex min-h-0 flex-col p-5 sm:p-6 lg:w-[54%] lg:justify-center lg:py-8 lg:pl-9 lg:pr-6 xl:pl-10">
        <header className="order-1 flex items-center gap-2.5 sm:gap-3">
          {logoSrc ? (
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 sm:size-12">
              <span className="relative h-full w-full">
                <Image
                  src={logoSrc}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain object-center"
                  unoptimized={logoUnoptimized}
                />
              </span>
            </span>
          ) : null}
          <span className="min-w-0">
            <p className="font-display text-base font-semibold text-white sm:text-lg">
              {slide.name}
            </p>
            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <RatingStars rating={review.rating} />
              <span className="sr-only">
                {review.rating} von 5 Sternen
              </span>
              <span className="text-xs text-white/75 sm:text-sm">
                Google-Bewertung
              </span>
            </span>
          </span>
        </header>

        <div className="order-2 mt-4 lg:hidden">
          <ReferenceWebsitePreview
            slide={slide}
            priority={priorityImage}
            variant="mobile"
          />
        </div>

        <ReferenceReview
          quote={review.text.trim()}
          authorName={review.author_name}
          companyName={slide.name}
          photoUrl={review.profile_photo_url}
          density="compact"
          className="order-3 mt-4 lg:order-2 lg:mt-5"
        />

        <div className="order-4 mt-4 lg:order-3 lg:mt-5">
          <Button
            href={slide.websiteUrl}
            variant="primary"
            size="md"
            className="hero-home-cta group h-[3.125rem] min-h-[3rem] w-full px-6 sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              Website anschauen
              <ArrowUpRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>
        </div>
      </div>

      <div className="relative hidden min-h-0 overflow-hidden lg:block lg:w-[46%] lg:shrink-0">
        <ReferenceWebsitePreview
          slide={slide}
          priority={priorityImage}
          variant="desktop"
        />
      </div>
    </article>
  );
}