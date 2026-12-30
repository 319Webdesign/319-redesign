import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
const reject = page.getByRole("button", { name: "Alle ablehnen" });
if (await reject.isVisible().catch(() => false)) await reject.click();

const result = await page.evaluate(() => {
  const wide = [];
  for (const el of document.querySelectorAll("body *")) {
    const html = el;
    const offsetWidth = html.offsetWidth ?? 0;
    const scrollWidth = html.scrollWidth ?? 0;
    const rect = html.getBoundingClientRect?.() ?? { width: 0, right: 0, left: 0 };
    if (offsetWidth > 320 || scrollWidth > 320 || rect.width > 320.5 || rect.right > 320.5) {
      wide.push({
        tag: el.tagName.toLowerCase(),
        className: String(el.className).slice(0, 180),
        text: (el.textContent || "").trim().slice(0, 70),
        offsetWidth,
        scrollWidth,
        clientWidth: html.clientWidth ?? null,
        rectWidth: Math.round(rect.width * 10) / 10,
        left: Math.round(rect.left * 10) / 10,
        right: Math.round(rect.right * 10) / 10,
      });
    }
  }
  return wide;
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
