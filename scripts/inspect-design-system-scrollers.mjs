import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
const reject = page.getByRole("button", { name: "Alle ablehnen" });
if (await reject.isVisible().catch(() => false)) await reject.click();

const result = await page.evaluate(() => {
  const found = [];
  for (const el of document.querySelectorAll("body *")) {
    if (!(el instanceof HTMLElement)) continue;
    if (el.scrollWidth > el.clientWidth + 1) {
      found.push({
        tag: el.tagName.toLowerCase(),
        className: String(el.className).slice(0, 180),
        text: (el.textContent || "").trim().slice(0, 80),
        clientWidth: el.clientWidth,
        scrollWidth: el.scrollWidth,
        overflowX: getComputedStyle(el).overflowX,
      });
    }
  }
  return found;
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
