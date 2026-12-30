import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
const reject = page.getByRole("button", { name: "Alle ablehnen" });
if (await reject.isVisible().catch(() => false)) await reject.click();
await page.waitForTimeout(200);

const result = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const overflowing = [];
  for (const el of document.querySelectorAll("body *")) {
    if (!(el instanceof HTMLElement)) continue;
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (rect.right > vw + 0.5 || rect.left < -0.5 || el.scrollWidth > vw + 0.5) {
      overflowing.push({
        tag: el.tagName.toLowerCase(),
        className: String(el.className).slice(0, 180),
        text: (el.textContent || "").trim().slice(0, 60),
        left: Math.round(rect.left * 10) / 10,
        right: Math.round(rect.right * 10) / 10,
        width: Math.round(rect.width * 10) / 10,
        scrollWidth: el.scrollWidth,
        minWidth: style.minWidth,
        overflowX: style.overflowX,
        position: style.position,
      });
    }
  }
  return {
    clientWidth: vw,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    overflowing: overflowing.slice(0, 40),
  };
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
