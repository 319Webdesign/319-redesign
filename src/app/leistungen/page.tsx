import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  CtaBlock,
  Reveal,
  SectionHeader,
  ServiceItem,
} from "@/components/ui";
import { getServicePath, serviceLandings } from "@/data/services";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import {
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
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Leistungen · Webdesign, SEO & mehr in Darmstadt",
  description:
    "Leistungen von 319Webdesign: Webdesign, Corporate Design, Digitale Lösungen, SEO, Website-Betreuung, Website Relaunch, gezielte Verbesserung bestehender Websites, Homepage für Handwerker und Google Unternehmensprofil.",
  alternates: { canonical: "/leistungen" },
  openGraph: defaultOpenGraph(
    "Leistungen · Webdesign, SEO & mehr in Darmstadt",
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
        <section className="border-b border-border bg-[linear-gradient(180deg,#ffffff_0%,#f4f7fb_100%)]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
            <Reveal variant="slide">
              <SectionHeader
                eyebrow="Leistungen"
                title="Was ich für deinen Betrieb umsetze"
                lead="Klare Angebote für Handwerk und regionale Unternehmen — von Webdesign bis lokaler Sichtbarkeit."
                as="h1"
                className="mx-auto text-center md:mx-0 md:text-left"
              />
            </Reveal>
            <Reveal variant="fade" delay={0.1}>
              <div className="mt-10 flex justify-center md:justify-start">
                <Button
                  href="/kontakt"
                  variant="primary"
                  size="lg"
                  className="w-full md:w-auto"
                >
                  Kostenloses Erstgespräch
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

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
          lead="Im Erstgespräch klären wir das in 20 Minuten — ehrlich und ohne Verkaufsshow."
          whatsappHref={siteConfig.whatsappHref}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
