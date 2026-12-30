import { WebdesignQuoteConversion } from "@/components/analytics/WebdesignQuoteConversion";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  ServicePricingSection,
  WebdesignPricingContextNote,
} from "@/components/service/ServicePricingSection";
import { ServiceReferencesSection } from "@/components/service/ServiceReferencesSection";
import {
  webdesignAbout,
  webdesignContact,
  webdesignContextLinks,
  webdesignFeatures,
  webdesignFaqSection,
  webdesignPageFaq,
  webdesignPageHero,
  webdesignPricingPackages,
  webdesignPricingSection,
  webdesignProblems,
  webdesignReferencesSection,
} from "@/data/webdesign-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const webdesignBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Webdesign" },
] as const;

export function WebdesignPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <WebdesignQuoteConversion />
      <main>
        <ServiceHero
          content={webdesignPageHero}
          breadcrumbs={webdesignBreadcrumbs}
          reviews={reviews}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={webdesignProblems.eyebrow}
          title={webdesignProblems.title}
          items={webdesignProblems.items}
        />

        <ServiceFeaturesSection
          eyebrow={webdesignFeatures.eyebrow}
          title={webdesignFeatures.title}
          rows={webdesignFeatures.rows}
        />

        <ServiceReferencesSection
          eyebrow={webdesignReferencesSection.eyebrow}
          title={webdesignReferencesSection.title}
          portfolioHref={webdesignReferencesSection.portfolioHref}
          portfolioLabel={webdesignReferencesSection.portfolioLabel}
          projectIds={webdesignReferencesSection.projectIds}
          reviews={reviews}
        />

        <ServicePricingSection
          sectionId={webdesignPricingSection.id}
          eyebrow={webdesignPricingSection.eyebrow}
          title={webdesignPricingSection.title}
          lead={webdesignPricingSection.lead}
          comparisonLabel={webdesignPricingSection.comparisonLabel}
          packages={webdesignPricingPackages}
          contextNote={<WebdesignPricingContextNote />}
        />

        <HomeProcessSection emphasizedStepNumbers />

        <ServiceAboutSection content={webdesignAbout} />

        <ServiceFaqSection
          eyebrow={webdesignFaqSection.eyebrow}
          title={webdesignFaqSection.title}
          items={webdesignPageFaq}
        />

        <ServiceContextLinksSection
          title={webdesignContextLinks.title}
          links={webdesignContextLinks.links}
        />

        <ServiceContactSection content={webdesignContact} />
      </main>
    </SiteShell>
  );
}