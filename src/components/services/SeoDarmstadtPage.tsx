import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { HandwerkerLocalSeoSection } from "@/components/service/handwerker/HandwerkerLocalSeoSection";
import { SeoDarmstadtExtendedSections } from "@/components/service/seo-darmstadt/SeoDarmstadtExtendedSections";
import { ServiceAboutSection } from "@/components/service/ServiceAboutSection";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceContextLinksSection } from "@/components/service/ServiceContextLinksSection";
import { ServiceFaqSection } from "@/components/service/ServiceFaqSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceLokaleSeoPackagesCrossSell } from "@/components/service/ServiceLokaleSeoPackagesCrossSell";
import { ServiceProblemSection } from "@/components/service/ServiceProblemSection";
import { ServiceSeoOfferSection } from "@/components/service/ServiceSeoOfferSection";
import {
  seoDarmstadtAbout,
  seoDarmstadtContact,
  seoDarmstadtContextLinks,
  seoDarmstadtFaqSection,
  seoDarmstadtFaqTitleClassName,
  seoDarmstadtFeatures,
  seoDarmstadtHeroCopyClassName,
  seoDarmstadtHeroLeadClassName,
  seoDarmstadtHeroSectionClassName,
  seoDarmstadtHeroTitleClassName,
  seoDarmstadtLokaleSeoCrossSell,
  seoDarmstadtPageFaq,
  seoDarmstadtPageHero,
  seoDarmstadtProblems,
  seoDarmstadtSearchExample,
} from "@/data/seo-darmstadt-page";
import { inquiries } from "@/data/offers";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { Link2, MapPin, Search, Users } from "lucide-react";

const seoDarmstadtBreadcrumbs = [
  { label: "Start", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "SEO Darmstadt" },
] as const;

const seoDarmstadtProblemIcons = [Search, Users, MapPin, Link2] as const;

export function SeoDarmstadtPage({
  reviews,
}: {
  reviews: GoogleReviewsResponse;
}) {
  return (
    <SiteShell>
      <main>
        <ServiceHero
          content={seoDarmstadtPageHero}
          breadcrumbs={seoDarmstadtBreadcrumbs}
          reviews={reviews}
          showProjectShowcase
          copyClassName={seoDarmstadtHeroCopyClassName}
          titleClassName={seoDarmstadtHeroTitleClassName}
          leadClassName={seoDarmstadtHeroLeadClassName}
          sectionClassName={seoDarmstadtHeroSectionClassName}
        />

        <ClientLogosSection />

        <ServiceProblemSection
          eyebrow={seoDarmstadtProblems.eyebrow}
          title={seoDarmstadtProblems.title}
          lead={seoDarmstadtProblems.lead}
          items={seoDarmstadtProblems.items}
          icons={[...seoDarmstadtProblemIcons]}
        />

        <ServiceFeaturesSection
          eyebrow={seoDarmstadtFeatures.eyebrow}
          title={seoDarmstadtFeatures.title}
          rows={seoDarmstadtFeatures.rows}
        />

        <HandwerkerLocalSeoSection {...seoDarmstadtSearchExample} />

        <SeoDarmstadtExtendedSections />

        <ServiceSeoOfferSection inquiry={inquiries.seoDarmstadt} />

        <ServiceLokaleSeoPackagesCrossSell
          lead={seoDarmstadtLokaleSeoCrossSell.lead}
        />

        <ServiceAboutSection content={seoDarmstadtAbout} />

        <ServiceFaqSection
          eyebrow={seoDarmstadtFaqSection.eyebrow}
          title={seoDarmstadtFaqSection.title}
          items={seoDarmstadtPageFaq}
          titleClassName={seoDarmstadtFaqTitleClassName}
        />

        <ServiceContextLinksSection
          title={seoDarmstadtContextLinks.title}
          links={seoDarmstadtContextLinks.links}
        />

        <ServiceContactSection content={seoDarmstadtContact} />
      </main>
    </SiteShell>
  );
}