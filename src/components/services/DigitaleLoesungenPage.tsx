import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { DigitaleAutomationSection } from "@/components/service/digitale/DigitaleAutomationSection";
import { DigitaleOsSection } from "@/components/service/digitale/DigitaleOsSection";
import { DigitalePricingSection } from "@/components/service/digitale/DigitalePricingSection";
import { DigitaleSolutionsSection } from "@/components/service/digitale/DigitaleSolutionsSection";
import { DigitaleTechSection } from "@/components/service/digitale/DigitaleTechSection";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  digitaleAbout,
  digitaleChallenges,
  digitaleContact,
  digitaleContextLinks,
  digitaleFaqSection,
  digitaleHeroCopyClassName,
  digitaleHeroLeadClassName,
  digitaleHeroSectionClassName,
  digitaleHeroTitleClassName,
  digitaleLoesungenPageHero,
  digitalePageFaq,
  digitaleProcessContent,
} from "@/data/digitale-loesungen-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { FolderKanban, RefreshCcw, ScanSearch } from "lucide-react";

const digitaleBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Digitale Lösungen" },
] as const;

const challengeIcons = [FolderKanban, RefreshCcw, ScanSearch] as const;

export function DigitaleLoesungenPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={digitaleLoesungenPageHero}
          breadcrumbs={digitaleBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={digitaleHeroCopyClassName}
          titleClassName={digitaleHeroTitleClassName}
          leadClassName={digitaleHeroLeadClassName}
          sectionClassName={digitaleHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={digitaleChallenges.eyebrow}
          title={digitaleChallenges.title}
          lead={digitaleChallenges.lead}
          items={digitaleChallenges.items}
          icons={challengeIcons}
        />

        <DigitaleSolutionsSection />

        <DigitaleOsSection />

        <DigitaleAutomationSection />

        <DigitalePricingSection />

        <DigitaleTechSection />

        <HomeProcessSection
          emphasizedStepNumbers
          content={digitaleProcessContent}
          sectionId="ablauf"
          showCta={false}
        />

        <ServiceAboutSection content={digitaleAbout} />

        <ServiceFaqSection
          eyebrow={digitaleFaqSection.eyebrow}
          title={digitaleFaqSection.title}
          items={digitalePageFaq}
        />

        <ServiceContextLinksSection
          title={digitaleContextLinks.title}
          links={digitaleContextLinks.links}
        />

        <ServiceContactSection content={digitaleContact} />
      </main>
    </SiteShell>
  );
}