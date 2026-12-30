import type { ContactLeistung } from "@/lib/build-contact-url";
import { corporateDesignPackages } from "@/data/corporate-design-page";
import {
  digitalSolutionPricing,
  googleProfilPackages,
  maintenancePackages,
  seoPackages,
  websitePackages,
  type SeoPackageId,
  type WebsitePackageId,
} from "@/data/offers";

export type ResolvedContactPaket = {
  id: string;
  leistung: ContactLeistung;
  name: string;
  /** Anzeige inkl. Preis, z. B. „ab 1.340 €“ oder „89 € / Monat“ */
  priceLine: string;
};

const seoIds = new Set<string>(seoPackages.map((p) => p.id));
const digitalIds = new Set<string>(digitalSolutionPricing.map((p) => p.id));
const corporateIds = new Set<string>(corporateDesignPackages.map((p) => p.id));

function websitePaket(id: WebsitePackageId): ResolvedContactPaket | null {
  const pkg = websitePackages.find((entry) => entry.id === id);
  if (!pkg) return null;
  return {
    id,
    leistung: "webdesign",
    name: pkg.name,
    priceLine: pkg.priceLabel,
  };
}

function maintenancePaket(
  id: "business" | "premium",
): ResolvedContactPaket | null {
  const pkg = maintenancePackages[id];
  if (!pkg) return null;
  return {
    id,
    leistung: "betreuung",
    name: `Betreuung ${pkg.name}`,
    priceLine: pkg.priceLabel,
  };
}

function seoPaket(id: SeoPackageId): ResolvedContactPaket | null {
  const pkg = seoPackages.find((entry) => entry.id === id);
  if (!pkg) return null;
  const suffix = pkg.priceSuffix ? ` · ${pkg.priceSuffix}` : "";
  return {
    id,
    leistung: "seo",
    name: pkg.name,
    priceLine: `${pkg.priceLabel}${suffix}`,
  };
}

function googleProfilPaket(id: string): ResolvedContactPaket | null {
  if (id === "profilpflege") {
    const care = googleProfilPackages.care;
    return {
      id: "profilpflege",
      leistung: "seo",
      name: care.name,
      priceLine: `${care.priceLabel} ${care.priceSuffix}`,
    };
  }
  if (id === "einrichtung" || id === "google-unternehmensprofil") {
    const setup = googleProfilPackages.setup;
    return {
      id:
        id === "einrichtung" ? "einrichtung" : "google-unternehmensprofil",
      leistung: "seo",
      name: "Google Unternehmensprofil",
      priceLine: `${setup.priceLabel} ${setup.priceSuffix}`,
    };
  }
  return null;
}

function corporatePaket(id: string): ResolvedContactPaket | null {
  const pkg = corporateDesignPackages.find((entry) => entry.id === id);
  if (!pkg) return null;
  return {
    id,
    leistung: "corporate-design",
    name: pkg.name,
    priceLine: pkg.priceLabel,
  };
}

function digitalPaket(id: string): ResolvedContactPaket | null {
  const row = digitalSolutionPricing.find((entry) => entry.id === id);
  if (!row) return null;
  return {
    id,
    leistung: "digitale-loesungen",
    name: row.name,
    priceLine: row.priceLabel,
  };
}

export function resolveContactPaket(
  leistung: ContactLeistung | undefined,
  paketId: string | undefined,
): ResolvedContactPaket | null {
  if (!leistung || !paketId?.trim()) return null;
  const id = paketId.trim();

  if (leistung === "webdesign") {
    if (id === "landingpage" || id === "firmenwebsite" || id === "business") {
      return websitePaket(id);
    }
    return null;
  }

  if (leistung === "betreuung") {
    if (id === "business" || id === "premium") {
      return maintenancePaket(id);
    }
    return null;
  }

  if (leistung === "seo") {
    if (
      id === "google-unternehmensprofil" ||
      id === "einrichtung" ||
      id === "profilpflege"
    ) {
      return googleProfilPaket(id);
    }
    if (seoIds.has(id)) {
      return seoPaket(id as SeoPackageId);
    }
    return null;
  }

  if (leistung === "corporate-design" && corporateIds.has(id)) {
    return corporatePaket(id);
  }

  if (leistung === "digitale-loesungen" && digitalIds.has(id)) {
    return digitalPaket(id);
  }

  if (leistung === "relaunch") {
    if (id === "firmenwebsite" || id === "relaunch") {
      return {
        id,
        leistung: "relaunch",
        name: id === "relaunch" ? "Website-Relaunch" : "Firmenwebsite (Relaunch)",
        priceLine: websitePackages.find((p) => p.id === "firmenwebsite")
          ?.priceLabel ?? "ab 1.340 €",
      };
    }
  }

  if (leistung === "landingpage") {
    return websitePaket("landingpage");
  }

  return null;
}

export function leistungRequiredService(leistung: ContactLeistung): string {
  const map: Record<ContactLeistung, string> = {
    webdesign: "neue-website",
    landingpage: "neue-website",
    relaunch: "relaunch",
    seo: "seo",
    "corporate-design": "corporate-design",
    "digitale-loesungen": "digitale-loesungen",
    betreuung: "betreuung",
  };
  return map[leistung];
}

export function isPaketCompatibleWithServices(
  paket: ResolvedContactPaket | null,
  serviceIds: readonly string[],
): boolean {
  if (!paket) return true;
  const required = leistungRequiredService(paket.leistung);
  return serviceIds.includes(required);
}

export const kontaktLeistungEmailLabel: Record<ContactLeistung, string> = {
  webdesign: "Webdesign",
  landingpage: "Webdesign",
  relaunch: "Website-Relaunch",
  seo: "Google & SEO",
  "corporate-design": "Corporate Design",
  "digitale-loesungen": "Digitale Lösungen",
  betreuung: "Betreuung & Wartung",
};