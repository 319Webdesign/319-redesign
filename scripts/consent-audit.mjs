/**
 * Consent-Mode-Tests mit Mock-Measurement-ID und abgefangenen Google-Requests.
 * Keine echten Analytics- oder Ads-Daten.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT = path.join(__dirname, "..", "docs", "final-audit", "consent.json");

function parseConsentFromDataLayer(dataLayer) {
  const updates = [];
  for (const entry of dataLayer ?? []) {
    const arr = Array.isArray(entry) ? entry : Array.from(entry ?? []);
    if (arr[0] === "consent") {
      updates.push({ action: arr[1], params: arr[2] ?? null });
    }
  }
  return updates;
}

async function snapshot(page) {
  return page.evaluate(() => {
    const consentRaw = localStorage.getItem("319-consent");
    return {
      consentRaw,
      cookies: document.cookie,
      dataLayer: (window.dataLayer ?? []).map((entry) => {
        try {
          return Array.from(entry);
        } catch {
          return entry;
        }
      }),
      gtagLoaded: Boolean(document.getElementById("ga-gtag")),
    };
  });
}

async function withFreshPage(browser, setup) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const googleRequests = [];
  await page.route("**/*googletagmanager.com/**", async (route) => {
    googleRequests.push(route.request().url());
    await route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "window.__gtagMock=true;",
    });
  });
  await page.route("**/*google-analytics.com/**", async (route) => {
    googleRequests.push(route.request().url());
    await route.fulfill({ status: 204, body: "" });
  });
  await page.route("**/*googleadservices.com/**", async (route) => {
    googleRequests.push(route.request().url());
    await route.fulfill({ status: 204, body: "" });
  });
  await page.route("**/*doubleclick.net/**", async (route) => {
    googleRequests.push(route.request().url());
    await route.fulfill({ status: 204, body: "" });
  });
  if (setup) await setup(page, context);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  return { context, page, googleRequests };
}

const browser = await chromium.launch({ headless: true });
const cases = [];

async function runCase(name, fn) {
  try {
    const detail = await fn();
    cases.push({ name, ok: true, detail });
    console.log(`OK ${name}`);
  } catch (error) {
    cases.push({ name, ok: false, detail: error instanceof Error ? error.message : String(error) });
    console.log(`FAIL ${name} – ${error instanceof Error ? error.message : error}`);
  }
}

await runCase("Erstbesuch ohne Entscheidung", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  const banner = await page.getByRole("dialog").isVisible();
  const state = await snapshot(page);
  const consents = parseConsentFromDataLayer(state.dataLayer);
  await context.close();
  if (!banner) throw new Error("Banner fehlt");
  if (state.consentRaw) throw new Error("Consent bereits gespeichert");
  if (googleRequests.length) throw new Error(`Google-Request vor Einwilligung: ${googleRequests.join(",")}`);
  const defaults = consents.find((c) => c.action === "default");
  if (!defaults) throw new Error("Kein Consent-Default");
  if (defaults.params.analytics_storage !== "denied") throw new Error("analytics_storage nicht denied");
  if (defaults.params.ad_storage !== "denied") throw new Error("ad_storage nicht denied");
  return { banner, consents, googleRequests, gtagLoaded: state.gtagLoaded };
});

await runCase("Alle ablehnen", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Alle ablehnen" }).click();
  await page.waitForTimeout(400);
  const state = await snapshot(page);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (stored.statistics !== false || stored.marketing !== false) throw new Error("Ablehnung nicht gespeichert");
  if (googleRequests.length) throw new Error("Google trotz Ablehnung geladen");
  return { stored, googleRequests };
});

await runCase("Alle akzeptieren", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.waitForTimeout(800);
  const state = await snapshot(page);
  const consents = parseConsentFromDataLayer(state.dataLayer);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (!stored.statistics || !stored.marketing) throw new Error("Zustimmung nicht gespeichert");
  const update = [...consents].reverse().find((c) => c.action === "update");
  if (!update) throw new Error("Kein Consent-Update");
  if (update.params.analytics_storage !== "granted") throw new Error("analytics_storage nicht granted");
  if (update.params.ad_storage !== "granted") throw new Error("ad_storage nicht granted");
  return { stored, update, googleRequests, gtagLoaded: state.gtagLoaded };
});

await runCase("Nur Statistik", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Einstellungen", exact: true }).click();
  await page.locator("#cookie-statistics").check();
  await page.getByRole("button", { name: "Auswahl speichern" }).click();
  await page.waitForTimeout(800);
  const state = await snapshot(page);
  const consents = parseConsentFromDataLayer(state.dataLayer);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (!stored.statistics || stored.marketing) throw new Error("Nur-Statistik nicht gespeichert");
  const update = [...consents].reverse().find((c) => c.action === "update");
  if (update?.params.analytics_storage !== "granted") throw new Error("Statistik nicht granted");
  if (update?.params.ad_storage !== "denied") throw new Error("Ads nicht denied");
  return { stored, update, googleRequests };
});

await runCase("Nur Marketing", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Einstellungen", exact: true }).click();
  await page.locator("#cookie-marketing").check();
  await page.getByRole("button", { name: "Auswahl speichern" }).click();
  await page.waitForTimeout(800);
  const state = await snapshot(page);
  const consents = parseConsentFromDataLayer(state.dataLayer);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (stored.statistics || !stored.marketing) throw new Error("Nur-Marketing nicht gespeichert");
  const update = [...consents].reverse().find((c) => c.action === "update");
  if (update?.params.analytics_storage !== "denied") throw new Error("Statistik nicht denied");
  if (update?.params.ad_storage !== "granted") throw new Error("Ads nicht granted");
  return { stored, update, googleRequests };
});

await runCase("Nachträgliche Zustimmung", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Alle ablehnen" }).click();
  await page.getByRole("button", { name: "Cookie-Einstellungen" }).click().catch(async () => {
    await page.getByRole("button", { name: /Cookie/i }).click();
  });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.waitForTimeout(800);
  const state = await snapshot(page);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (!stored.statistics || !stored.marketing) throw new Error("Nachträgliche Zustimmung fehlt");
  return { stored, googleRequests };
});

await runCase("Nachträglicher Widerruf", async () => {
  const { context, page } = await withFreshPage(browser);
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.getByRole("button", { name: "Cookie-Einstellungen" }).click().catch(async () => {
    await page.getByRole("button", { name: /Cookie/i }).click();
  });
  await page.getByRole("button", { name: "Alle ablehnen" }).click();
  await page.waitForTimeout(400);
  const state = await snapshot(page);
  const consents = parseConsentFromDataLayer(state.dataLayer);
  await context.close();
  const stored = JSON.parse(state.consentRaw);
  if (stored.statistics || stored.marketing) throw new Error("Widerruf nicht gespeichert");
  const update = [...consents].reverse().find((c) => c.action === "update");
  if (update?.params.analytics_storage !== "denied") throw new Error("Widerruf setzt analytics nicht denied");
  return { stored, update };
});

await runCase("Erneuter Besuch", async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.reload({ waitUntil: "networkidle" });
  const banner = await page.getByRole("dialog").isVisible().catch(() => false);
  const state = await snapshot(page);
  await context.close();
  if (banner) throw new Error("Banner erscheint trotz gespeicherter Zustimmung erneut");
  const stored = JSON.parse(state.consentRaw);
  if (!stored.statistics) throw new Error("Consent nach Reload verloren");
  return { stored, banner };
});

await runCase("Vorhandener Legacy-Consent", async () => {
  const { context, page, googleRequests } = await withFreshPage(browser, async (page) => {
    await page.addInitScript(() => {
      localStorage.setItem("319-consent", JSON.stringify({ analytics: true }));
    });
  });
  await page.waitForTimeout(600);
  const banner = await page.getByRole("dialog").isVisible().catch(() => false);
  const state = await snapshot(page);
  await context.close();
  if (banner) throw new Error("Legacy-Consent öffnet Banner erneut");
  return { consentRaw: state.consentRaw, googleRequests, gtagLoaded: state.gtagLoaded };
});

await browser.close();

const failed = cases.filter((c) => !c.ok);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(
  OUT,
  JSON.stringify({ generatedAt: new Date().toISOString(), simulated: true, cases }, null, 2),
);
if (failed.length) process.exit(1);
