import { contactLeistungOnly, contactQuelleOnly } from "@/lib/build-contact-url";
import { ratgeberArticleQuelle } from "@/data/contact-sources";
import { handwerkerWebsite } from "./artikel/was-braucht-eine-handwerker-website";
import { relaunchOhneSeoVerluste } from "./artikel/website-relaunch-ohne-seo-verluste";
import { wieLangeDauertSeo } from "./artikel/wie-lange-dauert-seo";
import type {
  RatgeberArticle,
  RatgeberBlock,
  RatgeberCategory,
  RatgeberCategorySlug,
} from "./types";

export type * from "./types";

export const ratgeberPath = "/ratgeber";

export const ratgeberMeta = {
  title: "Ratgeber: Webdesign, SEO und lokale Sichtbarkeit",
  description:
    "Ratgeber zu Webdesign, SEO, Website-Relaunch und lokaler Sichtbarkeit bei Google: Praxiswissen von 319Webdesign aus Trebur, verständlich erklärt.",
} as const;

/** Filter-Chips auf der Übersicht (nur Kategorien mit veröffentlichten Artikeln). */
export const ratgeberOverviewFilterSlugs = [
  "webdesign",
  "seo",
  "website-relaunch",
] as const;

export type RatgeberOverviewFilterSlug =
  (typeof ratgeberOverviewFilterSlugs)[number];

export function getRatgeberOverviewFilters(): {
  slug: RatgeberOverviewFilterSlug | "all";
  label: string;
}[] {
  const active = new Set(getPublishedArticles().map((a) => a.category));
  const items: { slug: RatgeberOverviewFilterSlug | "all"; label: string }[] = [
    { slug: "all", label: "Alle Artikel" },
  ];
  for (const slug of ratgeberOverviewFilterSlugs) {
    if (active.has(slug)) {
      items.push({ slug, label: getCategory(slug).label });
    }
  }
  return items;
}

export function articleContactQuelle(slug: string): string {
  return ratgeberArticleQuelle(slug);
}

export const ratgeberContact = {
  title: "Sie haben eine konkrete Frage zu Ihrer Website?",
  lead: "Lassen Sie uns gemeinsam herausfinden, welche Schritte für Ihr Unternehmen sinnvoll sind.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactQuelleOnly("ratgeber"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Persönlich · Unverbindlich · Aus Trebur für Rhein-Main",
} as const;

export function articleContactHref(
  slug: string,
  leistung?: Parameters<typeof contactLeistungOnly>[0],
): string {
  if (leistung) {
    return contactLeistungOnly(leistung, articleContactQuelle(slug));
  }
  return contactQuelleOnly(articleContactQuelle(slug));
}

export const ratgeberCategories: RatgeberCategory[] = [
  {
    slug: "webdesign",
    label: "Webdesign",
    description: "Was eine Website braucht, damit sie Anfragen bringt.",
  },
  {
    slug: "seo",
    label: "SEO",
    description: "Wie Suchmaschinenoptimierung funktioniert und was realistisch ist.",
  },
  {
    slug: "website-relaunch",
    label: "Website-Relaunch",
    description: "Bestehende Websites erneuern, ohne Sichtbarkeit zu verlieren.",
  },
  {
    slug: "lokale-sichtbarkeit",
    label: "Lokale Sichtbarkeit",
    description: "Google Maps, Unternehmensprofil und regionale Suche.",
  },
  {
    slug: "digitalisierung",
    label: "Digitalisierung",
    description: "Digitale Abläufe für kleine und mittlere Unternehmen.",
  },
];

const allArticles: RatgeberArticle[] = [
  wieLangeDauertSeo,
  relaunchOhneSeoVerluste,
  handwerkerWebsite,
];

const byDateDesc = (a: RatgeberArticle, b: RatgeberArticle) =>
  (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt);

/** Entwürfe sind nicht erreichbar, nicht verlinkt und nicht in der Sitemap. */
export function getPublishedArticles(): RatgeberArticle[] {
  return allArticles.filter((a) => a.status === "published").sort(byDateDesc);
}

export function getArticleBySlug(slug: string): RatgeberArticle | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getArticlePath(article: RatgeberArticle | string): string {
  const slug = typeof article === "string" ? article : article.slug;
  return `${ratgeberPath}/${slug}`;
}

export function getCategory(slug: RatgeberCategorySlug): RatgeberCategory {
  return ratgeberCategories.find((c) => c.slug === slug)!;
}

/** Nur Kategorien mit mindestens einem veröffentlichten Artikel. */
export function getActiveCategories(): RatgeberCategory[] {
  const used = new Set(getPublishedArticles().map((a) => a.category));
  return ratgeberCategories.filter((c) => used.has(c.slug));
}

export function getFeaturedArticle(): RatgeberArticle | undefined {
  const published = getPublishedArticles();
  return published.find((a) => a.featured) ?? published[0];
}

export function getRelatedArticles(article: RatgeberArticle): RatgeberArticle[] {
  return article.relatedArticles
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is RatgeberArticle => Boolean(a));
}

function blockText(block: RatgeberBlock): string {
  switch (block.type) {
    case "p":
    case "h3":
      return block.text;
    case "list":
    case "checklist":
      return block.items.join(" ");
    case "table":
      return [...block.head, ...block.rows.flat()].join(" ");
    case "callout":
      return `${block.title} ${block.text}`;
    case "timeline":
      return block.items.map((i) => `${i.title} ${i.text}`).join(" ");
    case "example":
      return `${block.title} ${block.text}`;
    case "infographic":
      return "";
  }
}

/** Lesedauer in Minuten bei rund 200 Wörtern pro Minute. */
export function getReadingTime(article: RatgeberArticle): number {
  const text = [
    article.intro,
    article.shortAnswer,
    ...article.keyTakeaways,
    ...article.sections.flatMap((s) => [s.title, ...s.blocks.map(blockText)]),
    ...article.faq.flatMap((f) => [f.question, f.answer]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatGermanDate(iso: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(iso));
}
