import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { GbpPricingSection } from "@/components/service/google-profil/GbpPricingSection";
import { GbpProfilePreviewSection } from "@/components/service/google-profil/GbpProfilePreviewSection";
import { GbpReportSection } from "@/components/service/google-profil/GbpReportSection";
import { GbpSeoCrossSellSection } from "@/components/service/google-profil/GbpSeoCrossSellSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLokaleSeoProcessSection } from "@/components/service/ServiceLokaleSeoProcessSection";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  googleProfilBenefits,
  googleProfilContact,
  googleProfilContextLinks,
  googleProfilFaqSection,
  googleProfilFaqTitleClassName,
  googleProfilFeatures,
  googleProfilHeroCopyClassName,
  googleProfilHeroLeadClassName,
  googleProfilHeroSectionClassName,
  googleProfilHeroTitleClassName,
  googleProfilPageFaq,
  googleProfilPageHero,
  googleProfilProcessContent,
  googleProfilProcessCta,
} from "@/data/google-unternehmensprofil-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { MapPin, Phone, Star } from "lucide-react";

const googleProfilBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Google Unternehmensprofil" },
] as const;

const googleProfilBenefitIcons = [MapPin, Phone, Star] as const;

export function GoogleUnternehmensprofilPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={googleProfilPageHero}
          breadcrumbs={googleProfilBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={googleProfilHeroCopyClassName}
          titleClassName={googleProfilHeroTitleClassName}
          leadClassName={googleProfilHeroLeadClassName}
          sectionClassName={googleProfilHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={googleProfilBenefits.eyebrow}
          title={googleProfilBenefits.title}
          lead={googleProfilBenefits.lead}
          items={googleProfilBenefits.items}
          icons={[...googleProfilBenefitIcons]}
        />

        <GbpProfilePreviewSection />

        <ServiceFeaturesSection
          eyebrow={googleProfilFeatures.eyebrow}
          title={googleProfilFeatures.title}
          rows={googleProfilFeatures.rows}
        />

        <GbpPricingSection />

        <GbpReportSection />

        <GbpSeoCrossSellSection />

        <ServiceLokaleSeoProcessSection
          content={googleProfilProcessContent}
          cta={googleProfilProcessCta}
          stepNumberClassName="text-brand/28"
        />

        <ServiceFaqSection
          eyebrow={googleProfilFaqSection.eyebrow}
          title={googleProfilFaqSection.title}
          items={googleProfilPageFaq}
          titleClassName={googleProfilFaqTitleClassName}
        />

        <ServiceContextLinksSection
          title={googleProfilContextLinks.title}
          links={googleProfilContextLinks.links}
        />

        <ServiceContactSection content={googleProfilContact} />
      </main>
    </SiteShell>
  );
}