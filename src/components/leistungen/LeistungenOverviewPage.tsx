import { SiteShell } from "@/components/layout/SiteShell";
import { LeistungenAdvisorySection } from "@/components/leistungen/LeistungenAdvisorySection";
import { LeistungenBranchRegionSection } from "@/components/leistungen/LeistungenBranchRegionSection";
import { LeistungenCategorySection } from "@/components/leistungen/LeistungenCategorySection";
import { LeistungenQuickNav } from "@/components/leistungen/LeistungenQuickNav";
import { ServiceHero } from "@/components/service/ServiceHero";
import {
  leistungenHeroCopyClassName,
  leistungenHeroLeadClassName,
  leistungenHeroSectionClassName,
  leistungenHeroTitleClassName,
  leistungenPageHero,
} from "@/data/service-overview";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const breadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen" },
] as const;

export function LeistungenOverviewPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main id="inhalt">
        <ServiceHero
          content={leistungenPageHero}
          breadcrumbs={breadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={leistungenHeroCopyClassName}
          titleClassName={leistungenHeroTitleClassName}
          leadClassName={leistungenHeroLeadClassName}
          sectionClassName={leistungenHeroSectionClassName}
        />

        <LeistungenQuickNav />

        <LeistungenCategorySection categoryId="webdesign" />
        <LeistungenCategorySection categoryId="sichtbarkeit" />
        <LeistungenCategorySection categoryId="design-betreuung" />

        <LeistungenBranchRegionSection />
        <LeistungenAdvisorySection />
      </main>
    </SiteShell>
  );
}