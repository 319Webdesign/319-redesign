import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLokaleSeoProcessSection } from "@/components/service/ServiceLokaleSeoProcessSection";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import { ServiceSeoOfferSection } from "@/components/service/ServiceSeoOfferSection";
import { WebsiteOptimierungExampleSection } from "@/components/service/website-optimierung/WebsiteOptimierungExampleSection";
import { WebsiteOptimierungRelaunchSection } from "@/components/service/website-optimierung/WebsiteOptimierungRelaunchSection";
import { inquiries } from "@/data/offers";
import {
  websiteOptimierungAbout,
  websiteOptimierungContact,
  websiteOptimierungContextLinks,
  websiteOptimierungFaqSection,
  websiteOptimierungFeatures,
  websiteOptimierungHeroCopyClassName,
  websiteOptimierungHeroLeadClassName,
  websiteOptimierungHeroSectionClassName,
  websiteOptimierungHeroTitleClassName,
  websiteOptimierungPageFaq,
  websiteOptimierungPageHero,
  websiteOptimierungProblems,
  websiteOptimierungProcessContent,
  websiteOptimierungProcessCta,
  websiteOptimierungTitle,
} from "@/data/website-optimierung-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { FileQuestion, LayoutList, MousePointerClick } from "lucide-react";

const websiteOptimierungBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: websiteOptimierungTitle },
] as const;

const websiteOptimierungProblemIcons = [
  FileQuestion,
  LayoutList,
  MousePointerClick,
] as const;

export function WebsiteOptimierungPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={websiteOptimierungPageHero}
          breadcrumbs={websiteOptimierungBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={websiteOptimierungHeroCopyClassName}
          titleClassName={websiteOptimierungHeroTitleClassName}
          leadClassName={websiteOptimierungHeroLeadClassName}
          sectionClassName={websiteOptimierungHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={websiteOptimierungProblems.eyebrow}
          title={websiteOptimierungProblems.title}
          lead={websiteOptimierungProblems.lead}
          items={websiteOptimierungProblems.items}
          icons={[...websiteOptimierungProblemIcons]}
        />

        <ServiceFeaturesSection
          eyebrow={websiteOptimierungFeatures.eyebrow}
          title={websiteOptimierungFeatures.title}
          rows={websiteOptimierungFeatures.rows}
        />

        <WebsiteOptimierungExampleSection />

        <ServiceSeoOfferSection inquiry={inquiries.seo} />

        <WebsiteOptimierungRelaunchSection />

        <ServiceLokaleSeoProcessSection
          content={websiteOptimierungProcessContent}
          cta={websiteOptimierungProcessCta}
          stepNumberClassName="text-brand/28"
        />

        <ServiceAboutSection content={websiteOptimierungAbout} />

        <ServiceFaqSection
          eyebrow={websiteOptimierungFaqSection.eyebrow}
          title={websiteOptimierungFaqSection.title}
          items={websiteOptimierungPageFaq}
        />

        <ServiceContextLinksSection
          title={websiteOptimierungContextLinks.title}
          links={websiteOptimierungContextLinks.links}
        />

        <ServiceContactSection content={websiteOptimierungContact} />
      </main>
    </SiteShell>
  );
}