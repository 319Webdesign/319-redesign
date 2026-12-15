import { AboutSection } from "@/components/home/AboutSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { DesignProposalCta } from "@/components/home/DesignProposalCta";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ReferencesSection } from "@/components/home/ReferencesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhySection } from "@/components/home/WhySection";
import { SiteShell } from "@/components/layout/SiteShell";
import { CtaBlock, RelatedLinks } from "@/components/ui";
import { faqItems, siteConfig } from "@/data/site";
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
      <JsonLd data={faqJsonLd(faqItems)} />
      <main>
        <HeroSection />
        <ClientLogosSection />
        <ProblemSection />
        <DesignProposalCta />
        <WhySection />
        <ProcessSection />
        <ServicesSection />
        <RelatedLinks
          eyebrow="Orientierung"
          title="Das könnte Sie ebenfalls interessieren"
          lead="Je nachdem, ob eine neue Website, ein Handwerksbetrieb oder die Sichtbarkeit in Darmstadt im Vordergrund steht."
          items={[
            {
              label: "Webdesign für Handwerker",
              text: "Leistungsseiten, Einsatzgebiet und ein kurzer Weg zur Anfrage für Handwerksbetriebe.",
              href: "/webdesign-handwerker",
            },
            {
              label: "Professionelles Webdesign in Darmstadt",
              text: "Für Unternehmen, die in Darmstadt eine Website planen oder erneuern lassen.",
              href: "/webdesign/darmstadt",
            },
            {
              label: "Suchmaschinenoptimierung in Darmstadt",
              text: "Regionale Sichtbarkeit für Betriebe, deren Kunden in Darmstadt suchen.",
              href: "/seo-darmstadt",
            },
            {
              label: "Lokale Sichtbarkeit bei Google",
              text: "Die allgemeine Leistung, wenn Website und Google-Profil zusammen gedacht werden.",
              href: "/lokale-seo",
            },
          ]}
        />
        <ReferencesSection />
        <AboutSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaBlock
          whatsappHref={siteConfig.whatsappHref}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
