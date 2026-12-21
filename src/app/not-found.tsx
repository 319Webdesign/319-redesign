import { HeroSection } from "@/components/home/HeroSection";
import { SiteShell } from "@/components/layout/SiteShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main>
        <HeroSection
          eyebrow="404"
          headline="Seite nicht gefunden"
          lead="Diese Adresse gibt es nicht oder sie wurde verschoben. Über die Startseite oder die Leistungen finden Sie den passenden Inhalt."
          primaryCta="Zur Startseite"
          primaryHref="/"
          secondaryCta="Leistungen ansehen"
          secondaryHref="/leistungen"
          showTrust={false}
        />
      </main>
    </SiteShell>
  );
}
