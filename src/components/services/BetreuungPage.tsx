import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { BetreuungExamplesSection } from "@/components/service/betreuung/BetreuungExamplesSection";
import { BetreuungPricingSection } from "@/components/service/betreuung/BetreuungPricingSection";
import { BetreuungReportSection } from "@/components/service/betreuung/BetreuungReportSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLokaleSeoProcessSection } from "@/components/service/ServiceLokaleSeoProcessSection";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import {
  betreuungContact,
  betreuungFaqSection,
  betreuungFeatures,
  betreuungHeroCopyClassName,
  betreuungHeroLeadClassName,
  betreuungHeroSectionClassName,
  betreuungHeroTitleClassName,
  betreuungPageFaq,
  betreuungFaqTitleClassName,
  betreuungPageHero,
  betreuungProblems,
  betreuungProcessContent,
  betreuungProcessCta,
} from "@/data/betreuung-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { Clock, ListTodo, UserRound } from "lucide-react";

const betreuungBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Betreuung" },
] as const;

const betreuungProblemIcons = [ListTodo, Clock, UserRound] as const;

export function BetreuungPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={betreuungPageHero}
          breadcrumbs={betreuungBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={betreuungHeroCopyClassName}
          titleClassName={betreuungHeroTitleClassName}
          leadClassName={betreuungHeroLeadClassName}
          sectionClassName={betreuungHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={betreuungProblems.eyebrow}
          title={betreuungProblems.title}
          items={betreuungProblems.items}
          icons={betreuungProblemIcons}
        />

        <ServiceFeaturesSection
          eyebrow={betreuungFeatures.eyebrow}
          title={betreuungFeatures.title}
          rows={betreuungFeatures.rows}
        />

        <BetreuungPricingSection />

        <BetreuungExamplesSection />

        <BetreuungReportSection />

        <ServiceLokaleSeoProcessSection
          content={betreuungProcessContent}
          cta={betreuungProcessCta}
          stepNumberClassName="text-brand/28"
        />

        <ServiceFaqSection
          eyebrow={betreuungFaqSection.eyebrow}
          title={betreuungFaqSection.title}
          items={betreuungPageFaq}
          titleClassName={betreuungFaqTitleClassName}
        />

        <ServiceContactSection content={betreuungContact} />
      </main>
    </SiteShell>
  );
}