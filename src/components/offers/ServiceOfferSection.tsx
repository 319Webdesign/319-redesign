import { OfferIncludes } from "@/components/offers/OfferIncludes";
import { WebsitePackagesSection } from "@/components/offers/WebsitePackagesSection";
import {
  clientProvidesNote,
  inquiries,
  seoOffer,
  seoPriceLabel,
  websitePackages,
} from "@/data/offers";
import type { ServiceSlug } from "@/data/services";
import Link from "next/link";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-motion hover:text-brand-dark";

export function getServiceOfferConfig(slug: ServiceSlug) {
  switch (slug) {
    case "website-relaunch":
      return {
        inquiry: inquiries.relaunch,
      };
    case "seo-darmstadt":
      return {
        inquiry: inquiries.seoDarmstadt,
      };
    case "webdesign-darmstadt":
      return {
        inquiry: inquiries.darmstadt,
      };
    case "immobilienmakler-webdesign":
      return {
        inquiry: inquiries.immobilien,
      };
    case "google-unternehmensprofil":
      return {
        inquiry: inquiries.allgemein,
      };
    default:
      return null;
  }
}

export function ServiceOfferSection({ slug }: { slug: ServiceSlug }) {
  if (slug === "website-relaunch") {
    return (
      <WebsitePackagesSection
        title="Dieselben Pakete für den Relaunch"
        lead="Ein Relaunch nutzt dieselben Website-Pakete. Die Tabelle zeigt, was bei welchem Preis enthalten ist."
      >
        <p>
          Schick in der Anfrage bitte den Link zur bestehenden Website. Den
          ausführlichen Paketvergleich findest du auch auf der{" "}
          <Link href="/webdesign#pakete" className={textLink}>
            Webdesign-Seite
          </Link>
          .
        </p>
      </WebsitePackagesSection>
    );
  }

  if (slug === "seo-darmstadt") {
    return (
      <OfferIncludes
        items={seoOffer.includes}
        lead={`${seoOffer.result} Bearbeitet wird eine bestehende Leistungsseite deiner Website.`}
        note={[seoOffer.googleNote, seoOffer.extraNote]}
        priceLabel={seoPriceLabel}
      />
    );
  }

  if (slug === "webdesign-darmstadt") {
    return (
      <WebsitePackagesSection
        title="Preise für Webdesign in Darmstadt"
        lead="Dieselben Website-Pakete wie auf der Hauptseite. Die Tabelle zeigt, was bei welchem Preis enthalten ist."
      />
    );
  }

  if (slug === "immobilienmakler-webdesign") {
    return (
      <WebsitePackagesSection
        title="Welcher Umfang passt zu deinem Maklerbüro?"
        lead="Die Pakete bleiben dieselben. Eine Objektanbindung oder viele Zusatzseiten gehören in der Regel zur Business-Website."
      >
        <p>{clientProvidesNote}</p>
      </WebsitePackagesSection>
    );
  }

  if (slug === "google-unternehmensprofil") {
    return (
      <OfferIncludes
        items={[
          "Prüfung von Kategorien, Daten, Fotos und Bewertungen",
          "Vollständige Angaben passend zur Website",
          "Abstimmung von Leistungen, Kontakt und Region",
          "Kurzer Plan für Fotos und Bewertungen",
        ]}
        lead="Du bekommst ein Profil, das Leistungen, Ort und Kontakt vollständig zeigt."
        note="Eine Position in der lokalen Suche oder in Maps lässt sich nicht zusagen."
        priceLabel="Preis auf Anfrage"
      />
    );
  }

  return null;
}

export function websitePackageSummary() {
  return websitePackages.map((item) => `${item.name} ${item.priceLabel}`).join(" · ");
}
