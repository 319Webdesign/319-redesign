/**
 * Interner Link-Crawl und URL-Status für den Abschluss-Audit.
 * Voraussetzung: Production-Server.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT = path.join(ROOT, "docs", "final-audit", "crawl.json");

const START_PATHS = [
  "/",
  "/leistungen",
  "/webdesign",
  "/landingpage-erstellen-lassen",
  "/website-relaunch",
  "/website-optimierung",
  "/lokale-seo",
  "/seo-darmstadt",
  "/webdesign/darmstadt",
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
  "/ratgeber",
  "/ratgeber/wie-lange-dauert-seo",
  "/impressum",
  "/datenschutz",
];

const OLD_URLS = [
  "/ueber-mich",
  "/leistungen/webdesign",
  "/leistungen/webdesign-launch",
  "/leistungen/website-wartung",
  "/leistungen/strategische-begleitung",
  "/leistungen/wachstum-seo",
  "/leistungen/webdesign-darmstadt",
  "/leistungen/seo-darmstadt",
  "/leistungen/website-relaunch",
  "/leistungen/homepage-handwerker",
  "/unser-angebot",
  "/angebot",
  "/preise",
  "/blog",
  "/webdesign/pfungstadt",
  "/webdesign/griesheim",
  "/webdesign/weiterstadt",
  "/webdesign/trebur",
  "/webdesign/gross-gerau",
  "/webdesign/rhein-main",
  "/webdesign/suedhessen",
  "/portfolio/1klang-massage",
  "/kontakt/",
  "/webdesign/",
];

function abs(href, fromPath) {
  try {
    return new URL(href, `${BASE}${fromPath}`);
  } catch {
    return null;
  }
}

async function fetchManual(url) {
  const res = await fetch(url, { redirect: "manual" });
  return res;
}

async function main() {
  const pages = {};
  const queue = [...START_PATHS];
  const seen = new Set();
  const broken = [];
  const redirects = [];
  const anchors = [];

  while (queue.length) {
    const current = queue.shift();
    if (!current || seen.has(current)) continue;
    seen.add(current);

    const res = await fetchManual(`${BASE}${current}`);
    const status = res.status;
    const location = res.headers.get("location");
    const html = status === 200 ? await res.text() : "";
    pages[current] = { status, location };

    if (status >= 300 && status < 400) {
      redirects.push({ from: current, status, location });
      continue;
    }
    if (status !== 200) {
      broken.push({ from: current, status });
      continue;
    }

    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const ids = new Set(
      [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]),
    );

    for (const href of hrefs) {
      if (
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("https://") ||
        href.startsWith("http://") ||
        href.startsWith("javascript:")
      ) {
        continue;
      }
      const url = abs(href, current);
      if (!url || url.origin !== new URL(BASE).origin) continue;
      const pathWithQuery = `${url.pathname}${url.search}`;
      if (url.hash) {
        anchors.push({
          from: current,
          href,
          hash: url.hash.slice(1),
          samePage: url.pathname === current.split("?")[0],
          idPresent: url.pathname === current.split("?")[0] ? ids.has(url.hash.slice(1)) : null,
        });
      }
      if (!seen.has(url.pathname) && !url.pathname.startsWith("/api/")) {
        queue.push(url.pathname);
      }
      if (url.search && url.pathname === "/kontakt") {
        pages[pathWithQuery] = pages[pathWithQuery] ?? { queued: true };
      }
    }
  }

  const oldUrlResults = [];
  for (const oldPath of OLD_URLS) {
    const res = await fetchManual(`${BASE}${oldPath}`);
    oldUrlResults.push({
      path: oldPath,
      status: res.status,
      location: res.headers.get("location"),
    });
  }

  const sitemapRes = await fetch(`${BASE}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );

  const robotsRes = await fetch(`${BASE}/robots.txt`);
  const robotsTxt = await robotsRes.text();

  const result = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE,
    crawled: Object.keys(pages).length,
    pages,
    broken,
    redirects,
    anchorsMissing: anchors.filter((a) => a.samePage && a.idPresent === false),
    oldUrlResults,
    sitemapUrls,
    robotsTxt,
  };

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
  console.log(
    JSON.stringify(
      {
        crawled: result.crawled,
        broken: broken.length,
        redirects: redirects.length,
        missingAnchors: result.anchorsMissing.length,
        sitemap: sitemapUrls.length,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
