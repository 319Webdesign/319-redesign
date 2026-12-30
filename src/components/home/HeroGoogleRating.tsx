import { siteConfig } from "@/data/site";
import { getGoogleReviews } from "@/lib/google-reviews";
import { cn } from "@/lib/cn";
import { GoogleIcon } from "@/components/ui/GoogleIcon";
import { Star } from "lucide-react";
import Link from "next/link";

function formatRating(value: number) {
  return value.toFixed(1).replace(".", ",");
}

export async function HeroGoogleRating({
  className,
  prefetched,
}: {
  className?: string;
  prefetched?: Awaited<ReturnType<typeof getGoogleReviews>>;
}) {
  const data = prefetched ?? (await getGoogleReviews());

  if (data.rating == null || data.userRatingsTotal == null) {
    return null;
  }

  const filledStars = Math.min(5, Math.max(0, Math.round(data.rating)));

  return (
    <Link
      href={siteConfig.googleMapsReviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex max-w-full items-start gap-3 text-left transition-opacity duration-150 hover:opacity-95 sm:items-center sm:gap-3.5",
        className,
      )}
    >
      <GoogleIcon className="mt-0.5 size-7 shrink-0 sm:mt-0 sm:size-8" />

      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="flex gap-0.5 text-cta" aria-hidden>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={cn(
                  "size-4",
                  index < filledStars
                    ? "fill-current"
                    : "fill-none text-white/35",
                )}
                strokeWidth={1.5}
              />
            ))}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
            {formatRating(data.rating)}{" "}
            <span className="font-medium text-white/80">/ 5</span>
          </span>
        </span>
        <span className="mt-1 block text-sm text-white/75 transition-colors group-hover:text-white/90">
          {data.userRatingsTotal} Google-Bewertungen
        </span>
      </span>
    </Link>
  );
}