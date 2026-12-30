import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLandingpageOfferSection } from "@/components/service/ServiceLandingpageOfferSection";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import { ServiceProjectSpotlightSection } from "@/components/service/ServiceProjectSpotlightSection";
import { ServiceWebsiteTypeCompareSection } from "@/components/service/ServiceWebsiteTypeCompareSection";
import {
  landingpageCompare,
  landingpageContact,
  landingpageContextLinks,
  landingpageFaqSection,
  landingpageFeatures,
  landingpageHeroCopyClassName,
  landingpageHeroShowcaseLeft,
  landingpageHeroShowcaseRight,
  landingpageHeroTitleClassName,
  landingpageOfferSection,
  landingpagePageFaq,
  landingpagePageHero,
  landingpageProcessContent,
  landingpageProjectSpotlight,
  landingpageUseCases,
} from "@/data/landingpage-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const landingpageBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Landingpage erstellen lassen" },
] as const;

export function LandingpagePage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={landingpagePageHero}
          breadcrumbs={landingpageBreadcrumbs}
          reviews={reviews}
          copyClassName={landingpageHeroCopyClassName}
          titleClassName={landingpageHeroTitleClassName}
          showcaseLeftColumn={landingpageHeroShowcaseLeft}
          showcaseRightColumn={landingpageHeroShowcaseRight}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={landingpageUseCases.eyebrow}
          title={landingpageUseCases.title}
          items={landingpageUseCases.items}
        />

        <ServiceFeaturesSection
          eyebrow={landingpageFeatures.eyebrow}
          title={landingpageFeatures.title}
          rows={landingpageFeatures.rows}
        />

        <ServiceProjectSpotlightSection {...landingpageProjectSpotlight} />

        <ServiceLandingpageOfferSection {...landingpageOfferSection} />

        <ServiceWebsiteTypeCompareSection
          title={landingpageCompare.title}
          columns={landingpageCompare.columns}
        />

        <HomeProcessSection
          emphasizedStepNumbers
          content={landingpageProcessContent}
          sectionId="ablauf"
          showCta={false}
        />

        <ServiceFaqSection
          eyebrow={landingpageFaqSection.eyebrow}
          title={landingpageFaqSection.title}
          items={landingpagePageFaq}
          titleClassName="max-w-none text-balance lg:text-[2.35rem] xl:whitespace-nowrap"
        />

        <ServiceContextLinksSection
          title={landingpageContextLinks.title}
          links={landingpageContextLinks.links}
        />

        <ServiceContactSection content={landingpageContact} />
      </main>
    </SiteShell>
  );
}