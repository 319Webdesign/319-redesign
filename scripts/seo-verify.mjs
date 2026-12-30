/**
 * SEO-Nachprüfung gegen den lokalen Production-Server.
 */
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";

const pages = [
  "/",
  "/leistungen",
  "/webdesign",
  "/landingpage-erstellen-lassen",
  "/website-relaunch",
  "/lokale-seo",
  "/seo-darmstadt",
  "/website-optimierung",
  "/leistungen/google-unternehmensprofil",
  "/webdesign-handwerker",
  "/immobilienmakler-webdesign",
  "/corporate-design",
  "/digitale-loesungen",
  "/betreuung",
  "/portfolio",
  "/portfolio/he-immologis",
  "/uber-mich",
  "/kontakt",
  "/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=webdesign",
  "/ratgeber",
  "/ratgeber/wie-lange-dauert-seo",
  "/impressum",
  "/datenschutz",
];

function extract(html, regex) {
  return html.match(regex)?.[1] ?? null;
}

function count(html, regex) {
  return [...html.matchAll(regex)].length;
}

const results = [];

for (const path of pages) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  const html = await res.text();
  const title = extract(html, /<title>([^<]*)<\/title>/i);
  const description = extract(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i)
    ?? extract(html, /<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
  const canonical = extract(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i)
    ?? extract(html, /<link[^>]+href="([^"]*)"[^>]+rel="canonical"/i);
  const ogImage = extract(html, /<meta[^>]+property="og:image"[^>]+content="([^"]*)"/i)
    ?? extract(html, /<meta[^>]+content="([^"]*)"[^>]+property="og:image"/i);
  const robots = extract(html, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i);
  const h1 = count(html, /<h1[\s>]/gi);
  const lang = extract(html, /<html[^>]+lang="([^"]*)"/i);
  const doubledBrand = title ? (title.match(/319Webdesign/g) || []).length > 1 : false;
  results.push({
    path,
    status: res.status,
    title,
    description,
    canonical,
    ogImage,
    robots,
    h1,
    lang,
    doubledBrand,
    titleLength: title?.length ?? 0,
    descriptionLength: description?.length ?? 0,
  });
}

const sitemap = await fetch(`${BASE}/sitemap.xml`).then((r) => r.text());
const robotsTxt = await fetch(`${BASE}/robots.txt`).then((r) => r.text());
const notFound = await fetch(`${BASE}/diese-seite-gibt-es-nicht-xyz`, { redirect: "manual" });
const unknownProject = await fetch(`${BASE}/portfolio/unbekanntes-projekt-xyz`, { redirect: "manual" });
const unknownArticle = await fetch(`${BASE}/ratgeber/unbekannter-artikel-xyz`, { redirect: "manual" });

const titles = results.filter((r) => !r.path.includes("?")).map((r) => r.title);
const duplicateTitles = titles.filter((t, i) => t && titles.indexOf(t) !== i);

const report = {
  generatedAt: new Date().toISOString(),
  results,
  duplicateTitles: [...new Set(duplicateTitles)],
  doubledBrand: results.filter((r) => r.doubledBrand).map((r) => r.path),
  h1Issues: results.filter((r) => r.h1 !== 1).map((r) => ({ path: r.path, h1: r.h1 })),
  missingCanonical: results.filter((r) => !r.path.includes("?") && !r.canonical).map((r) => r.path),
  localhostCanonical: results.filter((r) => r.canonical?.includes("localhost") || r.canonical?.includes("127.0.0.1")),
  missingOgImage: results.filter((r) => !r.ogImage).map((r) => r.path),
  kontaktCanonical: results.find((r) => r.path.startsWith("/kontakt?"))?.canonical,
  sitemapHasQuery: sitemap.includes("?"),
  sitemapHasLocalhost: sitemap.includes("localhost"),
  robotsTxt,
  notFoundStatus: notFound.status,
  unknownProjectStatus: unknownProject.status,
  unknownArticleStatus: unknownArticle.status,
};

console.log(JSON.stringify(report, null, 2));
