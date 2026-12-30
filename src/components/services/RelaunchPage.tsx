import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import { ServiceReferencesSection } from "@/components/service/ServiceReferencesSection";
import { ServiceRelaunchBeforeAfterSection } from "@/components/service/ServiceRelaunchBeforeAfterSection";
import { ServiceRelaunchHeroPreview } from "@/components/service/ServiceRelaunchHeroPreview";
import { ServiceRelaunchOfferSection } from "@/components/service/ServiceRelaunchOfferSection";
import {
  relaunchBeforeAfter,
  relaunchContact,
  relaunchContextLinks,
  relaunchFaqSection,
  relaunchFeatures,
  relaunchOfferSection,
  relaunchPageFaq,
  relaunchHeroAsideClassName,
  relaunchHeroContainerClassName,
  relaunchHeroCopyClassName,
  relaunchHeroGridClassName,
  relaunchHeroSectionClassName,
  relaunchHeroLeadClassName,
  relaunchHeroTitleClassName,
  relaunchPageHero,
  relaunchProblems,
  relaunchProcessContent,
  relaunchProcessCta,
  relaunchReferencesSection,
} from "@/data/relaunch-page";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";

const relaunchBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Website-Relaunch" },
] as const;

export function RelaunchPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={relaunchPageHero}
          breadcrumbs={relaunchBreadcrumbs}
          reviews={reviews}
          showProjectShowcase={false}
          copyClassName={relaunchHeroCopyClassName}
          titleClassName={relaunchHeroTitleClassName}
          leadClassName={relaunchHeroLeadClassName}
          containerClassName={relaunchHeroContainerClassName}
          sectionClassName={relaunchHeroSectionClassName}
          asideGridClassName={relaunchHeroGridClassName}
          asideColumnClassName={relaunchHeroAsideClassName}
          aside={<ServiceRelaunchHeroPreview />}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={relaunchProblems.eyebrow}
          title={relaunchProblems.title}
          lead={relaunchProblems.lead}
          items={relaunchProblems.items}
          layout="six-grid"
        />

        <ServiceRelaunchBeforeAfterSection {...relaunchBeforeAfter} />

        <ServiceFeaturesSection
          eyebrow={relaunchFeatures.eyebrow}
          title={relaunchFeatures.title}
          rows={relaunchFeatures.rows}
        />

        <ServiceReferencesSection
          eyebrow={relaunchReferencesSection.eyebrow}
          title={relaunchReferencesSection.title}
          portfolioHref={relaunchReferencesSection.portfolioHref}
          portfolioLabel={relaunchReferencesSection.portfolioLabel}
          projectIds={[...relaunchReferencesSection.projectIds]}
          reviews={reviews}
        />

        <ServiceRelaunchOfferSection {...relaunchOfferSection} />

        <HomeProcessSection
          emphasizedStepNumbers
          content={relaunchProcessContent}
          sectionId="ablauf"
          showCta
          cta={relaunchProcessCta}
        />

        <ServiceFaqSection
          eyebrow={relaunchFaqSection.eyebrow}
          title={relaunchFaqSection.title}
          items={relaunchPageFaq}
          titleClassName="max-w-none text-balance lg:text-[2.35rem] xl:whitespace-nowrap"
        />

        <ServiceContextLinksSection
          title={relaunchContextLinks.title}
          links={relaunchContextLinks.links}
        />

        <ServiceContactSection content={relaunchContact} />
      </main>
    </SiteShell>
  );
}