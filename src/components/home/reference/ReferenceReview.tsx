"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useId, useState } from "react";

type ReferenceReviewProps = {
  quote: string;
  authorName: string;
  companyName: string;
  photoUrl?: string;
  className?: string;
  density?: "default" | "compact";
};

export function ReferenceReview({
  quote,
  authorName,
  companyName,
  photoUrl,
  className,
  density = "default",
}: ReferenceReviewProps) {
  const compact = density === "compact";
  const [expanded, setExpanded] = useState(false);
  const quoteId = useId();
  const needsToggle = quote.length > 220;

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-[#fafbfc]",
        compact ? "p-6" : "p-7 sm:p-8",
        className,
      )}
    >
      <figure
        className={cn(
          "relative border-l-2 border-cta/80",
          compact ? "pl-4 sm:pl-5" : "pl-5 sm:pl-6",
        )}
      >
        <blockquote
          id={quoteId}
          className={cn(
            "text-pretty leading-[1.6] text-ink",
            compact
              ? "text-base sm:text-[1.0625rem]"
              : "text-base leading-[1.65] sm:text-[1.0625rem]",
            !expanded && needsToggle && "line-clamp-4",
          )}
        >
          „{quote}&quot;
        </blockquote>
        {needsToggle ? (
          <button
            type="button"
            className="mt-3 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            aria-expanded={expanded}
            aria-controls={quoteId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? "Weniger anzeigen" : "Mehr lesen"}
          </button>
        ) : null}
      </figure>

      <figcaption
        className={cn(
          "flex items-center gap-3 border-t border-border/80",
          compact ? "mt-4 pt-4" : "mt-6 pt-5",
        )}
      >
        {photoUrl ? (
          <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-bg-muted">
            <Image
              src={photoUrl}
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
        ) : null}
        <span className="min-w-0">
          <span className="block font-semibold text-ink">{authorName}</span>
          <span className="block text-sm text-ink-muted">{companyName}</span>
        </span>
      </figcaption>
    </div>
  );
}