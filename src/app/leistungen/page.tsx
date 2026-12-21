import { HeroSection } from "@/components/home/HeroSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { CompactOfferCards } from "@/components/offers";
import {
  CtaBlock,
  Reveal,
  ServiceItem,
} from "@/components/ui";
import { inquiries } from "@/data/offers";
import { getServicePath, serviceLandings } from "@/data/services";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import {
  Building2,
  Globe,
  MapPinned,
  MousePointerClick,
  Palette,
  RefreshCw,
  Search,
  Settings2,
  Shield,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Leistungen für Webdesign, SEO und Betreuung",
  description:
    "Leistungen von 319Webdesign: Webdesign, Corporate Design, Digitale Lösungen, SEO, Website-Betreuung, Website Relaunch, gezielte Verbesserung bestehender Websites, Homepage für Handwerker und Google Unternehmensprofil.",
  alternates: { canonical: "/leistungen" },
  openGraph: defaultOpenGraph(
    "Leistungen für Webdesign, SEO und Betreuung",
    "Leistungen von 319Webdesign: Webdesign, Corporate Design, Digitale Lösungen, SEO, Website-Betreuung, Website Relaunch, gezielte Verbesserung bestehender Websites, Homepage für Handwerker und Google Unternehmensprofil.",
    "/leistungen",
  ),
};

const icons: Record<string, ReactNode> = {
  webdesign: <Globe className="size-7" strokeWidth={1.5} />,
  "lokale-seo": <Search className="size-7" strokeWidth={1.5} />,
  "corporate-design": <Palette className="size-7" strokeWidth={1.5} />,
  "digitale-loesungen": <Settings2 className="size-7" strokeWidth={1.5} />,
  "webdesign-darmstadt": <Globe className="size-7" strokeWidth={1.5} />,
  "seo-darmstadt": <Search className="size-7" strokeWidth={1.5} />,
  "website-relaunch": <RefreshCw className="size-7" strokeWidth={1.5} />,
  "website-optimierung": (
    <MousePointerClick className="size-7" strokeWidth={1.5} />
  ),
  "homepage-handwerker": <Wrench className="size-7" strokeWidth={1.5} />,
  "website-wartung": <Shield className="size-7" strokeWidth={1.5} />,
  "google-unternehmensprofil": (
    <MapPinned className="size-7" strokeWidth={1.5} />
  ),
  "immobilienmakler-webdesign": (
    <Building2 className="size-7" strokeWidth={1.5} />
  ),
};

export default function LeistungenPage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
        ])}
      />
      <main>
        <HeroSection
          eyebrow="Leistungen"
          headline="Was ich für deinen Betrieb umsetze"
          lead="Klare Angebote für Handwerk und regionale Unternehmen — von Webdesign bis lokaler Sichtbarkeit."
          inquiry={inquiries.allgemein}
          showTrust={false}
          breadcrumbs={[
            { label: "Start", href: "/" },
            { label: "Leistungen" },
          ]}
        >
          <Reveal variant="fade" delay={0.08}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 md:mx-0 sm:text-lg">
              Regionale Schwerpunkte sind{" "}
              <Link
                href="/webdesign/darmstadt"
                className="font-medium text-white underline-offset-4 transition-motion hover:underline"
              >
                professionelles Webdesign in Darmstadt
              </Link>{" "}
              und{" "}
              <Link
                href="/seo-darmstadt"
                className="font-medium text-white underline-offset-4 transition-motion hover:underline"
              >
                Suchmaschinenoptimierung in Darmstadt
              </Link>
              . Für Handwerksbetriebe gibt es{" "}
              <Link
                href="/webdesign-handwerker"
                className="font-medium text-white underline-offset-4 transition-motion hover:underline"
              >
                Webdesign für Handwerker
              </Link>
              .
            </p>
          </Reveal>
        </HeroSection>

        <CompactOfferCards
          title="Angebote schnell unterscheiden"
          lead="Preis, Ergebnis und der Weg zur passenden Detailseite."
        />

        <section className="border-b border-border bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-14">
            {serviceLandings.map((service, index) => (
              <Reveal key={service.slug} variant="slide" delay={index * 0.03}>
                <ServiceItem
                  icon={icons[service.slug]}
                  title={service.title}
                  description={service.hero.lead}
                  href={getServicePath(service)}
                  ctaLabel="Zur Leistung"
                />
              </Reveal>
            ))}
          </div>
        </section>

        <CtaBlock
          title="Nicht sicher, welche Leistung du brauchst?"
          lead="Schreib mir kurz dein Vorhaben. Ich sage dir, welches Angebot dazu passt."
          inquiry={inquiries.allgemein}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
