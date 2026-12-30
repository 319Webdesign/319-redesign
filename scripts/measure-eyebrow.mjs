import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
await page.goto("http://127.0.0.1:3020/webdesign-handwerker", { waitUntil: "networkidle" });
const reject = page.getByRole("button", { name: "Alle ablehnen" });
if (await reject.isVisible().catch(() => false)) await reject.click();
const info = await page.evaluate(() => {
  const eyebrows = [...document.querySelectorAll("p")].filter((p) =>
    (p.textContent || "").includes("Lokale Suchmaschinenoptimierung"),
  );
  return eyebrows.map((p) => {
    const rect = p.getBoundingClientRect();
    return {
      text: p.textContent,
      width: rect.width,
      right: rect.right,
      scrollWidth: p.scrollWidth,
      className: p.className,
    };
  });
});
console.log(JSON.stringify(info, null, 2));

await page.goto("http://127.0.0.1:3020/digitale-loesungen", { waitUntil: "networkidle" });
if (await reject.isVisible().catch(() => false)) await reject.click();
const digitale = await page.evaluate(() => {
  const cards = [...document.querySelectorAll("article")].slice(0, 3).map((el) => ({
    width: el.getBoundingClientRect().width,
    scrollWidth: el.scrollWidth,
    right: el.getBoundingClientRect().right,
  }));
  return {
    cards,
    htmlScroll: document.documentElement.scrollWidth,
  };
});
console.log(JSON.stringify({ digitale }, null, 2));

await page.goto("http://127.0.0.1:3020/design-system", { waitUntil: "networkidle" });
const ds = await page.evaluate(() => {
  const wide = [...document.querySelectorAll("body *")]
    .filter((el) => el instanceof HTMLElement && el.getBoundingClientRect().right > 321)
    .slice(0, 15)
    .map((el) => ({
      tag: el.tagName,
      className: String(el.className).slice(0, 100),
      right: Math.round(el.getBoundingClientRect().right),
      width: Math.round(el.getBoundingClientRect().width),
      text: (el.textContent || "").trim().slice(0, 60),
    }));
  return { htmlScroll: document.documentElement.scrollWidth, wide };
});
console.log(JSON.stringify({ ds }, null, 2));
await browser.close();
