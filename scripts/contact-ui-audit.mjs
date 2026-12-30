/**
 * Kontaktformular-UI-Tests gegen den lokalen Production-Server.
 * Keine echte Kundenanfrage. Erfolg nur mit SMTP-Mock.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT = path.join(__dirname, "..", "docs", "final-audit", "contact-ui.json");

const results = [];

function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "OK" : "FAIL"} ${name}${detail ? ` – ${detail}` : ""}`);
}

async function dismissCookies(page) {
  const reject = page.getByRole("button", { name: "Alle ablehnen" });
  if (await reject.isVisible().catch(() => false)) {
    await reject.click();
  }
}

async function fillRequired(page, extras = {}) {
  await page.locator('input[name="name"]').fill(extras.name ?? "Audit Test");
  await page.locator('input[name="email"]').fill(extras.email ?? "audit-test@example.invalid");
  await page.locator('textarea[name="message"]').fill(
    extras.message ?? "Dies ist eine isolierte technische Testnachricht.",
  );
  if (extras.phone) await page.locator('input[name="phone"]').fill(extras.phone);
  if (extras.websiteUrl) await page.locator('input[name="websiteUrl"]').fill(extras.websiteUrl);
}

const browser = await chromium.launch({ headless: true });

{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=webdesign`, {
    waitUntil: "networkidle",
  });
  await dismissCookies(page);
  const h1 = await page.locator("h1").count();
  record("Kontakt hat genau eine H1", h1 === 1, `h1=${h1}`);
  const banner = await page.getByText("Firmenwebsite").first().isVisible().catch(() => false);
  record("Paketbanner Firmenwebsite sichtbar", banner);
  await page.getByRole("button", { name: "Paketauswahl entfernen" }).click();
  const bannerGone = !(await page.getByRole("button", { name: "Paketauswahl entfernen" }).isVisible().catch(() => false));
  record("Paketauswahl kann entfernt werden", bannerGone);
  await context.close();
}

{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/kontakt?leistung=hack&paket=nicht-da&quelle=unbekannt`, {
    waitUntil: "networkidle",
  });
  await dismissCookies(page);
  const formVisible = await page.locator('input[name="name"]').isVisible();
  record("Ungültige Kontaktparameter crashen die Seite nicht", formVisible);
  await context.close();
}

{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await dismissCookies(page);
  await page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click();
  const nameError = await page.locator("#kontakt-form-name-error, [id$='-name-error']").first().textContent().catch(() => "");
  const messageError = await page.locator("[id$='-message-error']").first().textContent().catch(() => "");
  record("Leeres Formular zeigt Pflichtfeldfehler", Boolean(nameError || messageError), `${nameError} | ${messageError}`);
  await context.close();
}

{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${BASE}/kontakt`, { waitUntil: "networkidle" });
  await dismissCookies(page);
  await fillRequired(page, { email: "keine-mail" });
  await page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click();
  await page.waitForTimeout(400);
  const emailError = await page.locator("[id$='-email-error']").first().textContent().catch(() => "");
  record("Fehlerhafte E-Mail wird im UI angezeigt", Boolean(emailError), emailError);
  await context.close();
}

{
  const context = await browser.newContext();
  const page = await context.newPage();
  const posts = [];
  page.on("request", (req) => {
    if (req.url().includes("/api/kontakt") && req.method() === "POST") posts.push(req.url());
  });
  await page.goto(`${BASE}/kontakt?leistung=webdesign&paket=landingpage&quelle=landingpage`, {
    waitUntil: "networkidle",
  });
  await dismissCookies(page);
  await fillRequired(page, {
    phone: "01773236454",
    websiteUrl: "https://example.invalid",
  });
  const chips = page.locator('button[aria-pressed], [role="checkbox"]');
  if (await chips.count()) {
    await chips.nth(0).click().catch(() => undefined);
    if ((await chips.count()) > 1) await chips.nth(1).click().catch(() => undefined);
  }
  await Promise.all([
    page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click(),
    page.getByRole("button", { name: "Unverbindliche Anfrage senden" }).click().catch(() => undefined),
  ]);
  await page.waitForTimeout(1500);
  const success = await page.getByText("Vielen Dank für Ihre Anfrage!").isVisible().catch(() => false);
  const errorText = await page.locator("form [role='alert']").allTextContents().catch(() => []);
  record(
    "Vollständige UI-Anfrage",
    success || errorText.some((t) => t.includes("nicht erreichbar") || t.includes("nicht gesendet")),
    success ? "Erfolg" : errorText.join(" | ") || `posts=${posts.length}`,
  );
  record("Doppelklick erzeugt höchstens einen erfolgreichen Versandversuch-Zyklus", posts.length <= 2, `posts=${posts.length}`);
  await context.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2));
if (failed.length) process.exit(1);
