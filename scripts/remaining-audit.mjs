/**
 * Restliche Abschlussprüfungen gegen lokalen Production-Build und Live-Site.
 * Keine Secrets ausgeben.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const LIVE = "https://www.319webdesign.de";
const OUT = path.join(ROOT, "docs", "final-audit", "remaining.json");

async function fetchText(url, options) {
  const response = await fetch(url, { redirect: "manual", ...options });
  const text = await response.text();
  return { status: response.status, headers: Object.fromEntries(response.headers), text, location: response.headers.get("location") };
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const sitemap = await fetchText(`${BASE}/sitemap.xml`);
const robots = await fetchText(`${BASE}/robots.txt`);
const home = await fetchText(`${BASE}/`);
const notFound = await fetchText(`${BASE}/diese-seite-gibt-es-nicht`);
const unknownProject = await fetchText(`${BASE}/portfolio/unbekanntes-projekt`);
const unknownArticle = await fetchText(`${BASE}/ratgeber/unbekannter-artikel`);
const reviews = await fetchText(`${BASE}/api/google-reviews`);
const designSystem = await fetchText(`${BASE}/design-system`);
const kontaktQuery = await fetchText(`${BASE}/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=webdesign`);

const localLocs = extractLocs(sitemap.text);
let liveSitemap = null;
let liveHome = null;
try {
  liveSitemap = await fetchText(`${LIVE}/sitemap.xml`);
  liveHome = await fetchText(`${LIVE}/`);
} catch (error) {
  liveSitemap = { error: error instanceof Error ? error.message : String(error) };
}

const oldUrls = [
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
];

const redirects = [];
for (const source of oldUrls) {
  const local = await fetchText(`${BASE}${source}`);
  let live = null;
  try {
    live = await fetchText(`${LIVE}${source}`);
  } catch (error) {
    live = { error: error instanceof Error ? error.message : String(error) };
  }
  redirects.push({
    source,
    localStatus: local.status,
    localLocation: local.location,
    liveStatus: live.status ?? null,
    liveLocation: live.location ?? live.error ?? null,
  });
}

const publicPaths = localLocs.map((url) => url.replace("https://www.319webdesign.de", "") || "/");
const contentHits = [];
const duPattern = /\b(du|dein|deine|deinen|deinem|deiner|dir|dich)\b/i;
const issues = [
  { id: "lorem", re: /lorem ipsum/i },
  { id: "todo", re: /\bTODO\b|\bFIXME\b|\bTBD\b/ },
  { id: "oldPhone", re: /0171|0151|06157|123456/ },
  { id: "oldMail", re: /info@319webdesign|kontakt@319webdesign|hello@/i },
  { id: "betreuung50", re: /50\s*€|50 Euro/i },
  { id: "pirsch", re: /pirsch/i },
];

for (const pagePath of publicPaths) {
  const page = await fetchText(`${BASE}${pagePath === "/" ? "/" : pagePath}`);
  const text = page.text.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  const visible = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  if (duPattern.test(visible)) {
    const match = visible.match(/.{0,40}\b(du|dein|deine|deinen|deinem|deiner|dir|dich)\b.{0,40}/i);
    contentHits.push({ path: pagePath, type: "du", sample: match?.[0] ?? "" });
  }
  for (const issue of issues) {
    if (issue.re.test(visible) || issue.re.test(page.text)) {
      contentHits.push({ path: pagePath, type: issue.id });
    }
  }
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
await page.route("**/*googletagmanager.com/**", (route) =>
  route.fulfill({ status: 200, contentType: "application/javascript", body: "window.__gtagMock=true;" }),
);
await page.route("**/*google-analytics.com/**", (route) => route.fulfill({ status: 204, body: "" }));
await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Alle akzeptieren" }).click();
await page.waitForTimeout(700);

async function clickAndEvents(selector) {
  const before = await page.evaluate(() => (window.dataLayer ?? []).length);
  const locator = page.locator(selector).first();
  const count = await locator.count();
  if (!count) return { found: false, events: [] };
  await locator.click({ modifiers: ["Control"] }).catch(async () => {
    await locator.evaluate((el) => el.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  });
  await page.waitForTimeout(300);
  const events = await page.evaluate((start) =>
    (window.dataLayer ?? []).slice(start).map((entry) => {
      try {
        return Array.from(entry);
      } catch {
        return entry;
      }
    }),
  before);
  return { found: true, events: events.filter((e) => Array.isArray(e) && e[0] === "event").map((e) => e[1]) };
}

const phone = await clickAndEvents('a[href^="tel:"]');
const email = await clickAndEvents('a[href^="mailto:"]');
const whatsapp = await clickAndEvents('a[href*="wa.me"], a[href*="whatsapp"]');

await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
const afterNav = await page.evaluate(() =>
  (window.dataLayer ?? [])
    .map((entry) => {
      try {
        return Array.from(entry);
      } catch {
        return entry;
      }
    })
    .filter((e) => Array.isArray(e) && e[0] === "event" && e[1] === "page_view")
    .map((e) => e[2]?.page_path ?? null),
);

await context.close();
await browser.close();

let reviewsJson = null;
try {
  reviewsJson = JSON.parse(reviews.text);
} catch {
  reviewsJson = { parseError: true, preview: reviews.text.slice(0, 200) };
}

const result = {
  generatedAt: new Date().toISOString(),
  headers: {
    xContentTypeOptions: home.headers["x-content-type-options"] ?? null,
    referrerPolicy: home.headers["referrer-policy"] ?? null,
    xFrameOptions: home.headers["x-frame-options"] ?? null,
    permissionsPolicy: home.headers["permissions-policy"] ?? null,
    csp: home.headers["content-security-policy"] ?? null,
    hsts: home.headers["strict-transport-security"] ?? null,
    xRobots: home.headers["x-robots-tag"] ?? null,
  },
  sitemap: {
    status: sitemap.status,
    count: localLocs.length,
    urls: localLocs,
    hasQuery: localLocs.some((url) => url.includes("?")),
    hasApi: localLocs.some((url) => url.includes("/api/")),
    duplicates: localLocs.filter((url, i) => localLocs.indexOf(url) !== i),
  },
  robots: { status: robots.status, body: robots.text },
  notFound: { status: notFound.status },
  unknownProject: { status: unknownProject.status },
  unknownArticle: { status: unknownArticle.status },
  designSystemRobots: (designSystem.text.match(/<meta[^>]*name="robots"[^>]*>/i) ?? [null])[0],
  kontaktCanonical: (kontaktQuery.text.match(/<link[^>]*rel="canonical"[^>]*>/i) ?? [null])[0],
  reviews: {
    status: reviews.status,
    reviewCount: Array.isArray(reviewsJson?.reviews) ? reviewsJson.reviews.length : reviewsJson?.reviews?.length ?? null,
    keys: reviewsJson && typeof reviewsJson === "object" ? Object.keys(reviewsJson) : [],
  },
  live: {
    sitemapCount: liveSitemap?.text ? extractLocs(liveSitemap.text).length : null,
    sitemapUrls: liveSitemap?.text ? extractLocs(liveSitemap.text) : [],
    homeHasOgImage: liveHome?.text ? /property="og:image"/.test(liveHome.text) : null,
    liveLokaleSeoTitle: null,
  },
  redirects,
  contentHits,
  clicks: { phone, email, whatsapp },
  pageViewsAfterNav: afterNav,
};

try {
  const liveSeo = await fetchText(`${LIVE}/lokale-seo`);
  result.live.liveLokaleSeoTitle = (liveSeo.text.match(/<title>([^<]+)<\/title>/i) ?? [null, null])[1];
} catch {
  result.live.liveLokaleSeoTitle = null;
}

fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
console.log(JSON.stringify({
  sitemap: result.sitemap.count,
  robots: result.robots.status,
  notFound: result.notFound.status,
  unknownProject: result.unknownProject.status,
  unknownArticle: result.unknownArticle.status,
  reviews: result.reviews,
  contentHits: result.contentHits.length,
  clicks: result.clicks,
  pageViewsAfterNav: result.pageViewsAfterNav,
  headers: result.headers,
  liveSitemap: result.live.sitemapCount,
  liveOg: result.live.homeHasOgImage,
  liveTitle: result.live.liveLokaleSeoTitle,
}, null, 2));
