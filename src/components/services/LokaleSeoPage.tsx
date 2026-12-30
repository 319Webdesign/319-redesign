import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { ServiceLokaleSeoProcessSection } from "@/components/service/ServiceLokaleSeoProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import {
  problemIconSearchMapPinStar,
  ServiceProblemSection,
} from "@/components/service/ServiceProblemSection";
import { ServiceSeoPricingSection } from "@/components/service/ServiceSeoPricingSection";
import { ServiceSeoReportSection } from "@/components/service/ServiceSeoReportSection";
import { ServiceLokaleSeoHeroPreview } from "@/components/service/seo/ServiceLokaleSeoHeroPreview";
import {
  lokaleSeoBenefits,
  lokaleSeoContact,
  lokaleSeoContextLinks,
  lokaleSeoFaqSection,
  lokaleSeoFeatures,
  lokaleSeoPageFaq,
  lokaleSeoFaqTitleClassName,
  lokaleSeoHeroAsideClassName,
  lokaleSeoHeroCopyClassName,
  lokaleSeoHeroGridClassName,
  lokaleSeoHeroLeadClassName,
  lokaleSeoHeroSectionClassName,
  lokaleSeoHeroTitleClassName,
  lokaleSeoPageHero,
  lokaleSeoPricingSection,
  lokaleSeoProcessContent,
  lokaleSeoProcessCta,
  lokaleSeoReportSection,
} from "@/data/lokale-seo-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const lokaleSeoBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Lokale SEO" },
] as const;

export function LokaleSeoPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={lokaleSeoPageHero}
          breadcrumbs={lokaleSeoBreadcrumbs}
          reviews={reviews}
          showProjectShowcase={false}
          copyClassName={lokaleSeoHeroCopyClassName}
          titleClassName={lokaleSeoHeroTitleClassName}
          leadClassName={lokaleSeoHeroLeadClassName}
          asideGridClassName={lokaleSeoHeroGridClassName}
          asideColumnClassName={lokaleSeoHeroAsideClassName}
          sectionClassName={lokaleSeoHeroSectionClassName}
          aside={<ServiceLokaleSeoHeroPreview />}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={lokaleSeoBenefits.eyebrow}
          title={lokaleSeoBenefits.title}
          lead={lokaleSeoBenefits.lead}
          items={lokaleSeoBenefits.items}
          icons={problemIconSearchMapPinStar}
        />

        <ServiceFeaturesSection
          eyebrow={lokaleSeoFeatures.eyebrow}
          title={lokaleSeoFeatures.title}
          rows={lokaleSeoFeatures.rows}
        />

        <ServiceSeoPricingSection
          sectionId={lokaleSeoPricingSection.id}
          eyebrow={lokaleSeoPricingSection.eyebrow}
          title={lokaleSeoPricingSection.title}
          lead={lokaleSeoPricingSection.lead}
        />

        <ServiceSeoReportSection
          eyebrow={lokaleSeoReportSection.eyebrow}
          title={lokaleSeoReportSection.title}
          lead={lokaleSeoReportSection.lead}
          bullets={lokaleSeoReportSection.bullets}
        />

        <ServiceLokaleSeoProcessSection
          content={lokaleSeoProcessContent}
          cta={lokaleSeoProcessCta}
        />

        <ServiceFaqSection
          eyebrow={lokaleSeoFaqSection.eyebrow}
          title={lokaleSeoFaqSection.title}
          items={lokaleSeoPageFaq}
          titleClassName={lokaleSeoFaqTitleClassName}
        />

        <ServiceContextLinksSection
          title={lokaleSeoContextLinks.title}
          links={lokaleSeoContextLinks.links}
        />

        <ServiceContactSection content={lokaleSeoContact} />
      </main>
    </SiteShell>
  );
}