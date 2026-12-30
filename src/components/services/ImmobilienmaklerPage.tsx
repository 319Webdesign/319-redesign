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
import { ServicePricingSection } from "@/components/service/ServicePricingSection";
import { ImmobilienPricingContextNote } from "@/components/service/immobilienmakler/ImmobilienPricingContextNote";
import { ImmobilienReferenceSection } from "@/components/service/immobilienmakler/ImmobilienReferenceSection";
import { ImmobilienSoftwareSection } from "@/components/service/immobilienmakler/ImmobilienSoftwareSection";
import { ServiceImmobilienHeroPreview } from "@/components/service/immobilienmakler/ServiceImmobilienHeroPreview";
import { immobilienmaklerTitle } from "@/data/immobilienmakler";
import {
  immobilienmaklerAbout,
  immobilienmaklerClientLogos,
  immobilienmaklerContact,
  immobilienmaklerContextLinks,
  immobilienmaklerFaqSection,
  immobilienmaklerFeatures,
  immobilienmaklerHeroAsideClassName,
  immobilienmaklerHeroCopyClassName,
  immobilienmaklerHeroGridClassName,
  immobilienmaklerHeroLeadClassName,
  immobilienmaklerHeroSectionClassName,
  immobilienmaklerHeroTitleClassName,
  immobilienmaklerPageFaq,
  immobilienmaklerPageHero,
  immobilienmaklerPricingExtras,
  immobilienmaklerPricingPackages,
  immobilienmaklerPricingSection,
  immobilienmaklerProblems,
  immobilienmaklerProcessContent,
  immobilienmaklerProcessCta,
  immobilienmaklerReferenceSection,
  immobilienmaklerSoftwareSection,
} from "@/data/immobilienmakler-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { Building2, RefreshCw, Users } from "lucide-react";

const problemIcons = [Building2, Users, RefreshCw];

const breadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: immobilienmaklerTitle },
] as const;

export function ImmobilienmaklerPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={immobilienmaklerPageHero}
          breadcrumbs={breadcrumbs}
          reviews={reviews}
          showProjectShowcase={false}
          copyClassName={immobilienmaklerHeroCopyClassName}
          titleClassName={immobilienmaklerHeroTitleClassName}
          leadClassName={immobilienmaklerHeroLeadClassName}
          asideGridClassName={immobilienmaklerHeroGridClassName}
          asideColumnClassName={immobilienmaklerHeroAsideClassName}
          sectionClassName={immobilienmaklerHeroSectionClassName}
          aside={<ServiceImmobilienHeroPreview />}
        />

        <ClientLogosSection logos={immobilienmaklerClientLogos} />

        <ServiceProblemSection
          eyebrow={immobilienmaklerProblems.eyebrow}
          title={immobilienmaklerProblems.title}
          items={immobilienmaklerProblems.items}
          icons={problemIcons}
        />

        <ServiceFeaturesSection
          eyebrow={immobilienmaklerFeatures.eyebrow}
          title={immobilienmaklerFeatures.title}
          rows={immobilienmaklerFeatures.rows}
        />

        <ImmobilienReferenceSection {...immobilienmaklerReferenceSection} />

        <ImmobilienSoftwareSection {...immobilienmaklerSoftwareSection} />

        <ServicePricingSection
          sectionId={immobilienmaklerPricingSection.id}
          eyebrow={immobilienmaklerPricingSection.eyebrow}
          title={immobilienmaklerPricingSection.title}
          lead={immobilienmaklerPricingSection.lead}
          comparisonLabel={immobilienmaklerPricingSection.comparisonLabel}
          packages={immobilienmaklerPricingPackages}
          contextNote={
            <ImmobilienPricingContextNote
              extras={immobilienmaklerPricingExtras}
            />
          }
        />

        <HomeProcessSection
          content={immobilienmaklerProcessContent}
          cta={immobilienmaklerProcessCta}
          emphasizedStepNumbers
        />

        <ServiceAboutSection content={immobilienmaklerAbout} />

        <ServiceFaqSection
          eyebrow={immobilienmaklerFaqSection.eyebrow}
          title={immobilienmaklerFaqSection.title}
          items={immobilienmaklerPageFaq}
        />

        <ServiceContextLinksSection
          title={immobilienmaklerContextLinks.title}
          links={immobilienmaklerContextLinks.links}
        />

        <ServiceContactSection content={immobilienmaklerContact} />
      </main>
    </SiteShell>
  );
}