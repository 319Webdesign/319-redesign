import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const routes = [
  "/",
  "/webdesign-handwerker",
  "/digitale-loesungen",
  "/design-system",
  "/seo-darmstadt",
  "/lokale-seo",
  "/immobilienmakler-webdesign",
  "/portfolio/he-immologis",
  "/kontakt",
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });

for (const route of routes) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  const reject = page.getByRole("button", { name: "Alle ablehnen" });
  if (await reject.isVisible().catch(() => false)) await reject.click();
  await page.waitForTimeout(300);
  const metrics = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  }));
  console.log(JSON.stringify({ route, ...metrics }));
}

await browser.close();
