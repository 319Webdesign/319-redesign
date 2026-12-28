import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeBenefitsSection } from "@/components/home/HomeBenefitsSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePricingSection } from "@/components/home/HomePricingSection";
import { HomeProcessSection } from "@/components/home/HomeProcessSection";
import { HomeReferencesSection } from "@/components/home/HomeReferencesSection";
import { HomeTopicsSection } from "@/components/home/HomeTopicsSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/data/site";
import { homeFaqItems } from "@/data/home-page";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} · Websites für regionale Unternehmen`,
  },
  description:
    "319Webdesign entwickelt Websites für Handwerk und regionale Unternehmen im Rhein-Main-Gebiet. Persönliche Betreuung aus Trebur – von Webdesign über lokale Sichtbarkeit bis zur Betreuung.",
  alternates: {
    canonical: "/",
  },
  openGraph: defaultOpenGraph(
    `${siteConfig.name} · Websites für regionale Unternehmen`,
    "Persönliche Betreuung für Handwerk und regionale Unternehmen im Rhein-Main-Gebiet. Webdesign, lokale Sichtbarkeit und Betreuung aus einer Hand.",
    "/",
  ),
};

export default function HomePage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Start", path: "/" }])}
      />
      <JsonLd data={faqJsonLd(homeFaqItems)} />
      <main>
        <HomeHero />
        <ClientLogosSection />
        <HomeBenefitsSection />
        <HomeReferencesSection />
        <HomePricingSection />
        <HomeProcessSection />
        <HomeTopicsSection />
        <HomeAboutSection />
        <HomeFaqSection />
        <HomeContactSection />
      </main>
    </SiteShell>
  );
}