import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { HandwerkerLocalSeoSection } from "@/components/service/handwerker/HandwerkerLocalSeoSection";
import { HandwerkerReferencesSection } from "@/components/service/handwerker/HandwerkerReferencesSection";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLokaleSeoProcessSection } from "@/components/service/ServiceLokaleSeoProcessSection";
import { ServicePricingSection } from "@/components/service/ServicePricingSection";
import { WebdesignPricingContextNote } from "@/components/service/ServicePricingSection";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  webdesignDarmstadtAbout,
  webdesignDarmstadtContact,
  webdesignDarmstadtContextLinks,
  webdesignDarmstadtFaqSection,
  webdesignDarmstadtFeatures,
  webdesignDarmstadtHeroCopyClassName,
  webdesignDarmstadtHeroLeadClassName,
  webdesignDarmstadtHeroSectionClassName,
  webdesignDarmstadtHeroTitleClassName,
  webdesignDarmstadtLocalSeo,
  webdesignDarmstadtPageFaq,
  webdesignDarmstadtPageHero,
  webdesignDarmstadtPricingPackages,
  webdesignDarmstadtPricingSection,
  webdesignDarmstadtProblems,
  webdesignDarmstadtProcessContent,
  webdesignDarmstadtProcessCta,
  webdesignDarmstadtReferencesSection,
} from "@/data/webdesign-darmstadt-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { MousePointerClick, MapPin, Sparkles } from "lucide-react";

const webdesignDarmstadtBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Webdesign Darmstadt" },
] as const;

const webdesignDarmstadtProblemIcons = [Sparkles, MapPin, MousePointerClick] as const;

export function WebdesignDarmstadtPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  const refs = webdesignDarmstadtReferencesSection;

  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={webdesignDarmstadtPageHero}
          breadcrumbs={webdesignDarmstadtBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={webdesignDarmstadtHeroCopyClassName}
          titleClassName={webdesignDarmstadtHeroTitleClassName}
          leadClassName={webdesignDarmstadtHeroLeadClassName}
          sectionClassName={webdesignDarmstadtHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={webdesignDarmstadtProblems.eyebrow}
          title={webdesignDarmstadtProblems.title}
          lead={webdesignDarmstadtProblems.lead}
          items={webdesignDarmstadtProblems.items}
          icons={[...webdesignDarmstadtProblemIcons]}
        />

        <ServiceFeaturesSection
          eyebrow={webdesignDarmstadtFeatures.eyebrow}
          title={webdesignDarmstadtFeatures.title}
          rows={webdesignDarmstadtFeatures.rows}
        />

        <HandwerkerReferencesSection
          sectionId={refs.sectionId}
          eyebrow={refs.eyebrow}
          title={refs.title}
          portfolioHref={refs.portfolioHref}
          portfolioLabel={refs.portfolioLabel}
          projects={[...refs.projects]}
        />

        <ServicePricingSection
          sectionId={webdesignDarmstadtPricingSection.id}
          eyebrow={webdesignDarmstadtPricingSection.eyebrow}
          title={webdesignDarmstadtPricingSection.title}
          lead={webdesignDarmstadtPricingSection.lead}
          comparisonLabel={webdesignDarmstadtPricingSection.comparisonLabel}
          packages={webdesignDarmstadtPricingPackages}
          contextNote={<WebdesignPricingContextNote />}
        />

        <HandwerkerLocalSeoSection {...webdesignDarmstadtLocalSeo} />

        <ServiceLokaleSeoProcessSection
          content={webdesignDarmstadtProcessContent}
          cta={webdesignDarmstadtProcessCta}
          stepNumberClassName="text-brand/28"
        />

        <ServiceAboutSection content={webdesignDarmstadtAbout} />

        <ServiceFaqSection
          eyebrow={webdesignDarmstadtFaqSection.eyebrow}
          title={webdesignDarmstadtFaqSection.title}
          items={webdesignDarmstadtPageFaq}
        />

        <ServiceContextLinksSection
          title={webdesignDarmstadtContextLinks.title}
          links={webdesignDarmstadtContextLinks.links}
        />

        <ServiceContactSection content={webdesignDarmstadtContact} />
      </main>
    </SiteShell>
  );
}