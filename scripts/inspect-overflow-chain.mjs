import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 320, height: 568 } });

for (const route of ["/", "/webdesign-handwerker", "/digitale-loesungen", "/design-system"]) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  const reject = page.getByRole("button", { name: "Alle ablehnen" });
  if (await reject.isVisible().catch(() => false)) await reject.click();
  const info = await page.evaluate(() => {
    const html = document.documentElement;
    const body = document.body;
    const track = document.querySelector(".logo-marquee-track");
    const section = document.querySelector(".client-logos-marquee-section, .logo-marquee");
    const chain = [];
    let el = track;
    while (el) {
      const style = getComputedStyle(el);
      chain.push({
        tag: el.tagName.toLowerCase(),
        className: String(el.className).slice(0, 80),
        overflowX: style.overflowX,
        width: Math.round(el.getBoundingClientRect().width),
        scrollWidth: el.scrollWidth,
      });
      el = el.parentElement;
    }
    return {
      htmlOverflowX: getComputedStyle(html).overflowX,
      bodyOverflowX: getComputedStyle(body).overflowX,
      htmlScroll: html.scrollWidth,
      bodyScroll: body.scrollWidth,
      hasTrack: Boolean(track),
      sectionClass: section ? String(section.className).slice(0, 120) : null,
      chain,
    };
  });
  console.log(JSON.stringify({ route, ...info }, null, 2));
}

await browser.close();
