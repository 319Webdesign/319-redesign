/** Validierte Herkunftskennungen für Kontaktanfragen (nicht im Formular sichtbar). */
export const CONTACT_QUELLEN = [
  "startseite",
  "webdesign",
  "landingpage",
  "relaunch",
  "lokale-seo",
  "seo-darmstadt",
  "website-optimierung",
  "google-unternehmensprofil",
  "corporate-design",
  "digitale-loesungen",
  "betreuung",
  "leistungen",
  "portfolio",
  "ueber-mich",
  "handwerker",
  "immobilienmakler",
  "webdesign-darmstadt",
  "ratgeber",
] as const;

export type ContactQuelle = (typeof CONTACT_QUELLEN)[number];

const quelleSet = new Set<string>(CONTACT_QUELLEN);

export function isContactQuelle(value: string): value is ContactQuelle {
  return quelleSet.has(value);
}

/** Portfolio-Detailseiten: `projekt-<slug>` */
export function isPortfolioProjectQuelle(value: string): boolean {
  return /^projekt-[a-z0-9-]+$/.test(value) && value.length <= 80;
}

/** Ratgeber-Artikel: `ratgeber-<slug>` */
export function isRatgeberArticleQuelle(value: string): boolean {
  return /^ratgeber-[a-z0-9-]+$/.test(value) && value.length <= 96;
}

export function isValidContactQuelle(value: string): boolean {
  return (
    isContactQuelle(value) ||
    isPortfolioProjectQuelle(value) ||
    isRatgeberArticleQuelle(value)
  );
}

export function ratgeberArticleQuelle(slug: string): string {
  const normalized = slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `ratgeber-${normalized}`;
}

export function portfolioProjectQuelle(slug: string): string {
  const normalized = slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `projekt-${normalized}`;
}

const quelleLabels: Record<ContactQuelle, string> = {
  startseite: "Startseite",
  webdesign: "Webdesign",
  landingpage: "Landingpage",
  relaunch: "Website-Relaunch",
  "lokale-seo": "Lokale SEO",
  "seo-darmstadt": "SEO Darmstadt",
  "website-optimierung": "Website-Optimierung",
  "google-unternehmensprofil": "Google Unternehmensprofil",
  "corporate-design": "Corporate Design",
  "digitale-loesungen": "Digitale Lösungen",
  betreuung: "Betreuung & Wartung",
  leistungen: "Leistungsübersicht",
  portfolio: "Portfolio",
  "ueber-mich": "Über mich",
  handwerker: "Webdesign für Handwerker",
  immobilienmakler: "Webdesign für Immobilienmakler",
  "webdesign-darmstadt": "Webdesign Darmstadt",
  ratgeber: "Ratgeber-Übersicht",
};

export function contactQuelleLabel(quelle: string): string {
  if (isContactQuelle(quelle)) {
    return quelleLabels[quelle];
  }
  if (isPortfolioProjectQuelle(quelle)) {
    const slug = quelle.replace(/^projekt-/, "");
    return `Portfolio-Referenz (${slug})`;
  }
  if (isRatgeberArticleQuelle(quelle)) {
    const slug = quelle.replace(/^ratgeber-/, "");
    return `Ratgeber (${slug})`;
  }
  return quelle;
}