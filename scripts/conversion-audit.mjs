/**
 * Simulierter Conversion-Test: Mock-API, abgefangene Google-Requests, keine echten Ads-Daten.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT = path.join(__dirname, "..", "docs", "final-audit", "conversion.json");

function eventsFromDataLayer(dataLayer) {
  const events = [];
  for (const entry of dataLayer ?? []) {
    const arr = Array.isArray(entry) ? entry : Array.from(entry ?? []);
    if (arr[0] === "event") events.push({ name: arr[1], params: arr[2] ?? null });
  }
  return events;
}

const browser = await chromium.launch({ headless: true });
const cases = [];

async function withPage(setup) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.route("**/*googletagmanager.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "window.__gtagMock=true;" }),
  );
  await page.route("**/*google-analytics.com/**", (route) => route.fulfill({ status: 204, body: "" }));
  await page.route("**/*googleadservices.com/**", (route) => route.fulfill({ status: 204, body: "" }));
  await page.route("**/*doubleclick.net/**", (route) => route.fulfill({ status: 204, body: "" }));
  if (setup) await setup(page);
  return { context, page };
}

async function snapshotEvents(page) {
  return page.evaluate(() =>
    (window.dataLayer ?? []).map((entry) => {
      try {
        return Array.from(entry);
      } catch {
        return entry;
      }
    }),
  );
}

{
  const { context, page } = await withPage();
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.waitForTimeout(600);
  const events = eventsFromDataLayer(await snapshotEvents(page));
  const leadEvents = events.filter((e) =>
    ["request_quote", "conversion_event_request_quote", "generate_lead"].includes(e.name),
  );
  cases.push({
    name: "Kein Lead-Event beim bloßen Kontaktseitenaufruf",
    ok: leadEvents.length === 0,
    detail: { events: events.map((e) => e.name) },
  });
  await context.close();
}

{
  const { context, page } = await withPage(async (page) => {
    await page.route("**/api/kontakt", (route) =>
      route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "Bitte prüfen Sie Ihre Angaben.",
          fieldErrors: { name: "Bitte geben Sie Ihren Namen an." },
        }),
      }),
    );
  });
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.locator('input[name="name"]').fill("A");
  await page.locator('input[name="email"]').fill("audit-test@example.invalid");
  await page.locator('textarea[name="message"]').fill("Dies ist eine isolierte technische Testnachricht.");
  await page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click();
  await page.waitForTimeout(800);
  const events = eventsFromDataLayer(await snapshotEvents(page));
  const leadEvents = events.filter((e) =>
    ["request_quote", "conversion_event_request_quote"].includes(e.name),
  );
  cases.push({
    name: "Kein Lead-Event bei Formularfehler",
    ok: leadEvents.length === 0,
    detail: { events: events.map((e) => e.name) },
  });
  await context.close();
}

{
  const { context, page } = await withPage(async (page) => {
    await page.route("**/api/kontakt", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      }),
    );
  });
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.waitForTimeout(400);
  await page.locator('input[name="name"]').fill("Audit Test");
  await page.locator('input[name="email"]').fill("audit-test@example.invalid");
  await page.locator('textarea[name="message"]').fill("Dies ist eine isolierte technische Testnachricht.");
  await page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click();
  await page.waitForTimeout(1000);
  const events = eventsFromDataLayer(await snapshotEvents(page));
  const quote = events.filter((e) => e.name === "request_quote");
  const conversion = events.filter((e) => e.name === "conversion_event_request_quote");
  const payloadHasPii = [...quote, ...conversion].some((e) =>
    JSON.stringify(e.params ?? {}).match(/audit-test@example|Audit Test|Testnachricht/),
  );
  cases.push({
    name: "Erfolg sendet request_quote und conversion_event_request_quote je einmal ohne PII",
    ok: quote.length === 1 && conversion.length === 1 && !payloadHasPii,
    detail: { quote: quote.length, conversion: conversion.length, payloadHasPii, events: events.map((e) => e.name) },
  });
  await context.close();
}

{
  const { context, page } = await withPage(async (page) => {
    await page.route("**/api/kontakt", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, ignored: true }),
      }),
    );
  });
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Alle akzeptieren" }).click();
  await page.locator('input[name="name"]').fill("Audit Test");
  await page.locator('input[name="email"]').fill("audit-test@example.invalid");
  await page.locator('textarea[name="message"]').fill("Dies ist eine isolierte technische Testnachricht.");
  await page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click();
  await page.waitForTimeout(800);
  const events = eventsFromDataLayer(await snapshotEvents(page));
  const leadEvents = events.filter((e) =>
    ["request_quote", "conversion_event_request_quote"].includes(e.name),
  );
  cases.push({
    name: "Honeypot ignored erzeugt kein Lead-Event",
    ok: leadEvents.length === 0,
    detail: { events: events.map((e) => e.name) },
  });
  await context.close();
}

await browser.close();
fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), simulated: true, cases }, null, 2));
const failed = cases.filter((c) => !c.ok);
for (const c of cases) console.log(`${c.ok ? "OK" : "FAIL"} ${c.name}`);
if (failed.length) process.exit(1);
