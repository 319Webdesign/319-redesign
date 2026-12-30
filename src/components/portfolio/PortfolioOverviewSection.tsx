import { PortfolioProjectShowcase } from "@/components/portfolio/PortfolioProjectShowcase";
import {
  homeReferenceProjects,
  type HomeReferenceProjectId,
} from "@/data/home-references";
import { getPortfolioOverviewItems } from "@/data/portfolio-overview";
import type { GoogleReview } from "@/lib/google-reviews";

function resolveReview(
  reviews: GoogleReview[],
  projectId: HomeReferenceProjectId,
): GoogleReview | undefined {
  const config = homeReferenceProjects.find((p) => p.id === projectId);
  if (!config) return undefined;

  return reviews.find((entry) => {
    if (entry.author_name !== config.reviewMatch.authorName) return false;
    if (config.reviewMatch.textIncludes) {
      return entry.text?.includes(config.reviewMatch.textIncludes);
    }
    return Boolean(entry.text?.trim());
  });
}

export function PortfolioOverviewSection({
  reviews,
}: {
  reviews: GoogleReview[];
}) {
  const items = getPortfolioOverviewItems();

  return (
    <section className="bg-[#F8F8F6]" aria-label="Kundenprojekte">
      {items.map((item, index) => (
        <PortfolioProjectShowcase
          key={item.slug}
          item={item}
          priority={index === 0}
          anchorId={index === 0 ? "projekte" : `projekt-${item.slug}`}
          review={
            item.reviewProjectId
              ? resolveReview(reviews, item.reviewProjectId)
              : undefined
          }
        />
      ))}
    </section>
  );
}