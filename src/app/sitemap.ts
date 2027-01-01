import { getListedPortfolioProjects } from "@/data/projects";
import {
  getArticlePath,
  getPublishedArticles,
  ratgeberPath,
} from "@/data/ratgeber";
import { serviceLandings, getServicePath } from "@/data/services";
import { isRedirectSource } from "@/lib/redirects";
import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

const STATIC_PATHS = [
  "/",
  "/leistungen",
  "/webdesign",
  "/landingpage-erstellen-lassen",
  "/lokale-seo",
  "/corporate-design",
  "/digitale-loesungen",
  "/betreuung",
  "/portfolio",
  "/uber-mich",
  "/kontakt",
  "/impressum",
  "/datenschutz",
  ratgeberPath,
] as const;

/**
 * Nur für Seiten, deren Inhalt wesentlich überarbeitet wurde.
 * Ein pauschales Build-Datum würde das Signal für Google entwerten.
 */
const LAST_MODIFIED: Record<string, string> = {
  "/website-relaunch": "2026-12-15",
  "/seo-darmstadt": "2026-12-30",
  "/webdesign/darmstadt": "2026-12-30",
  "/website-optimierung": "2026-12-30",
  "/webdesign-handwerker": "2027-01-01",
  "/leistungen/google-unternehmensprofil": "2026-12-15",
  "/immobilienmakler-webdesign": "2026-12-15",
};

function entry(path: string, lastModified?: string) {
  const modified = lastModified ?? LAST_MODIFIED[path];
  return {
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    ...(modified ? { lastModified: modified } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  const servicePaths = new Set(
    serviceLandings.map((service) => getServicePath(service)),
  );

  const staticEntries = STATIC_PATHS.map((path) =>
    path === ratgeberPath
      ? entry(path, articles[0]?.updatedAt ?? articles[0]?.publishedAt)
      : entry(path),
  );

  const extraServiceEntries = [...servicePaths]
    .filter((path) => !STATIC_PATHS.includes(path as (typeof STATIC_PATHS)[number]))
    .map((path) => entry(path));

  const articleEntries = articles.map((article) =>
    entry(getArticlePath(article), article.updatedAt ?? article.publishedAt),
  );

  const projectEntries = getListedPortfolioProjects().map((project) =>
    entry(project.href),
  );

  return [
    ...staticEntries,
    ...extraServiceEntries,
    ...articleEntries,
    ...projectEntries,
  ].filter((item) => {
    const path = item.url === SITE_URL ? "/" : item.url.slice(SITE_URL.length);
    return !isRedirectSource(path);
  });
}
