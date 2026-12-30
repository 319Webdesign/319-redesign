import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ReferenceProjectList } from "@/components/home/reference/ReferenceProjectList";
import type { HomeReferenceProjectId } from "@/data/home-references";
import { resolveHomeReferenceSlides } from "@/data/home-references";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

export function ServiceReferencesSection({
  eyebrow,
  title,
  portfolioLabel,
  portfolioHref,
  projectIds,
  reviews,
}: {
  eyebrow: string;
  title: string;
  portfolioLabel: string;
  portfolioHref: string;
  projectIds: readonly HomeReferenceProjectId[];
  reviews: GoogleReviewsResponse;
}) {
  const { slides: allSlides, missing } = resolveHomeReferenceSlides(
    reviews.reviews,
  );
  const idSet = new Set(projectIds);
  const slides = allSlides.filter((slide) => idSet.has(slide.id));

  if (slides.length === 0) {
    return null;
  }

  if (missing.length > 0 && process.env.NODE_ENV === "development") {
    console.warn(
      "[ServiceReferencesSection] Fehlende Bewertungszuordnung für:",
      missing.join(", "),
    );
  }

  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="service-references-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          titleId="service-references-heading"
        />

        <ReferenceProjectList
          slides={slides}
          portfolioHref={portfolioHref}
          portfolioLabel={portfolioLabel}
        />
      </div>
    </section>
  );
}