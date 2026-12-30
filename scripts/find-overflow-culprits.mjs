import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const routes = ["/webdesign-handwerker", "/digitale-loesungen", "/design-system"];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });

for (const route of routes) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  const reject = page.getByRole("button", { name: "Alle ablehnen" });
  if (await reject.isVisible().catch(() => false)) await reject.click();
  await page.waitForTimeout(200);
  const culprits = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const found = [];
    for (const el of document.querySelectorAll("body *")) {
      if (!(el instanceof HTMLElement)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) continue;
      if (rect.right > vw + 1 || rect.left < -1) {
        const style = getComputedStyle(el);
        found.push({
          tag: el.tagName.toLowerCase(),
          className: String(el.className).slice(0, 140),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          overflowX: style.overflowX,
          position: style.position,
        });
      }
    }
    return found.slice(0, 20);
  });
  console.log(JSON.stringify({ route, culprits }, null, 2));
}

await browser.close();
