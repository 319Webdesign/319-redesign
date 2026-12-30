import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { CorporateBrandUnitySection } from "@/components/service/corporate/CorporateBrandUnitySection";
import { CorporateDesignPricingSection } from "@/components/service/corporate/CorporateDesignPricingSection";
import { CorporateDesignWebSection } from "@/components/service/corporate/CorporateDesignWebSection";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  corporateDesignAbout,
  corporateDesignBenefits,
  corporateDesignContact,
  corporateDesignContextLinks,
  corporateDesignFaqSection,
  corporateDesignFeatures,
  corporateDesignHeroCopyClassName,
  corporateDesignHeroLeadClassName,
  corporateDesignHeroSectionClassName,
  corporateDesignHeroTitleClassName,
  corporateDesignPageFaq,
  corporateDesignPageHero,
  corporateDesignProcessContent,
} from "@/data/corporate-design-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { Layers, Sparkles, ScanEye } from "lucide-react";

const corporateBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Corporate Design" },
] as const;

const corporateBenefitIcons = [ScanEye, Sparkles, Layers] as const;

export function CorporateDesignPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={corporateDesignPageHero}
          breadcrumbs={corporateBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={corporateDesignHeroCopyClassName}
          titleClassName={corporateDesignHeroTitleClassName}
          leadClassName={corporateDesignHeroLeadClassName}
          sectionClassName={corporateDesignHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={corporateDesignBenefits.eyebrow}
          title={corporateDesignBenefits.title}
          lead={corporateDesignBenefits.lead}
          items={corporateDesignBenefits.items}
          icons={corporateBenefitIcons}
        />

        <ServiceFeaturesSection
          eyebrow={corporateDesignFeatures.eyebrow}
          title={corporateDesignFeatures.title}
          rows={corporateDesignFeatures.rows}
        />

        <CorporateBrandUnitySection />

        <CorporateDesignPricingSection />

        <CorporateDesignWebSection />

        <HomeProcessSection
          emphasizedStepNumbers
          content={corporateDesignProcessContent}
          sectionId="ablauf"
          showCta={false}
        />

        <ServiceAboutSection content={corporateDesignAbout} />

        <ServiceFaqSection
          eyebrow={corporateDesignFaqSection.eyebrow}
          title={corporateDesignFaqSection.title}
          items={corporateDesignPageFaq}
        />

        <ServiceContextLinksSection
          title={corporateDesignContextLinks.title}
          links={corporateDesignContextLinks.links}
        />

        <ServiceContactSection content={corporateDesignContact} />
      </main>
    </SiteShell>
  );
}