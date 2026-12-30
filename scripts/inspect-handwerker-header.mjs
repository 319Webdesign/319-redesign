import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
await page.goto("http://127.0.0.1:3020/webdesign-handwerker", { waitUntil: "networkidle" });
const reject = page.getByRole("button", { name: "Alle ablehnen" });
if (await reject.isVisible().catch(() => false)) await reject.click();
const info = await page.evaluate(() => {
  const p = [...document.querySelectorAll("p")].find((el) =>
    (el.textContent || "").includes("Lokale Suchmaschinenoptimierung"),
  );
  const chain = [];
  let el = p;
  while (el) {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    chain.push({
      tag: el.tagName.toLowerCase(),
      className: String(el.className).slice(0, 120),
      width: Math.round(rect.width),
      minWidth: style.minWidth,
      overflowWrap: style.overflowWrap,
      wordBreak: style.wordBreak,
    });
    el = el.parentElement;
  }
  return chain;
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
