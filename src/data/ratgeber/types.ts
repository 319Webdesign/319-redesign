/**
 * Datenmodell für den Ratgeber.
 * Fließtexte unterstützen `[Ankertext](/pfad)` und `**fett**` (siehe RichText).
 */

export type RatgeberCategorySlug =
  | "webdesign"
  | "seo"
  | "website-relaunch"
  | "lokale-sichtbarkeit"
  | "digitalisierung";

export type RatgeberCategory = {
  slug: RatgeberCategorySlug;
  label: string;
  description: string;
};

export type RatgeberLink = { label: string; href: string };

export type RatgeberInfographicVariant =
  | "seo-zeitplan"
  | "handwerker-website"
  | "relaunch-phasen";

export type RatgeberBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "checklist"; title?: string; items: string[] }
  | {
      type: "table";
      caption: string;
      head: string[];
      rows: string[][];
    }
  | {
      type: "callout";
      tone: "info" | "warning" | "tip";
      title: string;
      text: string;
    }
  | {
      type: "timeline";
      items: { period: string; title: string; text: string }[];
    }
  | { type: "example"; label: string; title: string; text: string; link?: RatgeberLink }
  | { type: "infographic"; variant: RatgeberInfographicVariant };

export type RatgeberSection = {
  /** Anker für das Inhaltsverzeichnis. */
  id: string;
  title: string;
  blocks: RatgeberBlock[];
};

export type RatgeberArticle = {
  slug: string;
  status: "published" | "draft";
  category: RatgeberCategorySlug;
  /** H1 der Artikelseite. */
  title: string;
  /** Teaser für Übersicht und verwandte Artikel. */
  description: string;
  seoTitle: string;
  metaDescription: string;
  /** Nur setzen, wenn der Artikel bewusst auf eine andere URL kanonisiert wird. */
  canonical?: string;
  publishedAt: string;
  updatedAt?: string;
  author: "maik-schmidt";
  image?: { src: string; alt: string; width: number; height: number };
  intro: string;
  /** Direkte Antwort auf die Titelfrage, steht vor dem eigentlichen Artikel. */
  shortAnswer: string;
  keyTakeaways: string[];
  sections: RatgeberSection[];
  faq: { question: string; answer: string }[];
  sources: RatgeberLink[];
  relatedServices: { label: string; text: string; href: string }[];
  relatedArticles: string[];
  cta: {
    title: string;
    lead: string;
    primaryLabel: string;
    primaryHref?: string;
  };
  /** Eine kompakte Kontaktmöglichkeit im Artikelfluss (nach Abschnitt). */
  inArticleCta?: {
    afterSectionId: string;
    text: string;
    buttonLabel: string;
    href: string;
  };
  featured?: boolean;
};
