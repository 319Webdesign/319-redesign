import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
await page.route("**/*googletagmanager.com/**", (route) =>
  route.fulfill({ status: 200, contentType: "application/javascript", body: "window.__gtagMock=true;" }),
);
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Alle akzeptieren" }).click();
await page.waitForTimeout(700);
await page.locator('a[href="/leistungen"]').first().click();
await page.waitForTimeout(800);
const events = await page.evaluate(() =>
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
await browser.close();
console.log(JSON.stringify({ pageViews: events, unique: [...new Set(events)], duplicates: events.length !== new Set(events).size }, null, 2));
