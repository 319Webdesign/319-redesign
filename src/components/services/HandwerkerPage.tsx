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
import { Clock, Image as ImageIcon, MapPin } from "lucide-react";

const handwerkerProblemIcons = [Clock, ImageIcon, MapPin];
import {
  ServicePricingSection,
} from "@/components/service/ServicePricingSection";
import { HandwerkerCareerSection } from "@/components/service/handwerker/HandwerkerCareerSection";
import { HandwerkerLocalSeoSection } from "@/components/service/handwerker/HandwerkerLocalSeoSection";
import { HandwerkerPricingContextNote } from "@/components/service/handwerker/HandwerkerPricingContextNote";
import { HandwerkerReferencesSection } from "@/components/service/handwerker/HandwerkerReferencesSection";
import { ServiceHandwerkerHeroPreview } from "@/components/service/handwerker/ServiceHandwerkerHeroPreview";
import { handwerkerTitle } from "@/data/handwerker";
import {
  handwerkerAbout,
  handwerkerCareerSection,
  handwerkerClientLogos,
  handwerkerClientLogosLead,
  handwerkerContact,
  handwerkerContextLinks,
  handwerkerFaqSection,
  handwerkerFeatures,
  handwerkerHeroAsideClassName,
  handwerkerHeroCopyClassName,
  handwerkerHeroGridClassName,
  handwerkerHeroLeadClassName,
  handwerkerHeroSectionClassName,
  handwerkerHeroTitleClassName,
  handwerkerLocalSeoSection,
  handwerkerPageFaq,
  handwerkerPageHero,
  handwerkerPricingExtras,
  handwerkerPricingPackages,
  handwerkerPricingSection,
  handwerkerProblems,
  handwerkerProcessContent,
  handwerkerProcessCta,
  handwerkerReferencesSection,
} from "@/data/handwerker-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const handwerkerBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: handwerkerTitle },
] as const;

export function HandwerkerPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={handwerkerPageHero}
          breadcrumbs={handwerkerBreadcrumbs}
          reviews={reviews}
          showProjectShowcase={false}
          copyClassName={handwerkerHeroCopyClassName}
          titleClassName={handwerkerHeroTitleClassName}
          leadClassName={handwerkerHeroLeadClassName}
          asideGridClassName={handwerkerHeroGridClassName}
          asideColumnClassName={handwerkerHeroAsideClassName}
          sectionClassName={handwerkerHeroSectionClassName}
          aside={<ServiceHandwerkerHeroPreview />}
        />

        <ClientLogosSection
          logos={handwerkerClientLogos}
          lead={handwerkerClientLogosLead}
        />

        <ServiceProblemSection
          eyebrow={handwerkerProblems.eyebrow}
          title={handwerkerProblems.title}
          items={handwerkerProblems.items}
          icons={handwerkerProblemIcons}
        />

        <ServiceFeaturesSection
          eyebrow={handwerkerFeatures.eyebrow}
          title={handwerkerFeatures.title}
          rows={handwerkerFeatures.rows}
        />

        <HandwerkerReferencesSection {...handwerkerReferencesSection} />

        <HandwerkerCareerSection {...handwerkerCareerSection} />

        <HandwerkerLocalSeoSection {...handwerkerLocalSeoSection} />

        <ServicePricingSection
          sectionId={handwerkerPricingSection.id}
          eyebrow={handwerkerPricingSection.eyebrow}
          title={handwerkerPricingSection.title}
          lead={handwerkerPricingSection.lead}
          comparisonLabel={handwerkerPricingSection.comparisonLabel}
          packages={handwerkerPricingPackages}
          contextNote={
            <HandwerkerPricingContextNote extras={handwerkerPricingExtras} />
          }
        />

        <HomeProcessSection
          content={handwerkerProcessContent}
          cta={handwerkerProcessCta}
          emphasizedStepNumbers
        />

        <ServiceAboutSection content={handwerkerAbout} />

        <ServiceFaqSection
          eyebrow={handwerkerFaqSection.eyebrow}
          title={handwerkerFaqSection.title}
          items={handwerkerPageFaq}
        />

        <ServiceContextLinksSection
          title={handwerkerContextLinks.title}
          links={handwerkerContextLinks.links}
        />

        <ServiceContactSection content={handwerkerContact} />
      </main>
    </SiteShell>
  );
}