/**
 * Kontaktformular-API-Tests gegen den lokalen Production-Server.
 * Erzeugt keine echte Kundenanfrage. Erfolgspfad nur mit Mail-Mock.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT = path.join(__dirname, "..", "docs", "final-audit", "contact-api.json");

let ipCounter = 10;

async function post(body, ip = `203.0.113.${ipCounter++}`) {
  const res = await fetch(`${BASE}/api/kontakt`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Forwarded-For": ip,
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

function valid(overrides = {}) {
  return {
    name: "Audit Test",
    email: "audit-test@example.invalid",
    phone: "",
    message: "Dies ist eine isolierte technische Testnachricht.",
    services: ["neue-website"],
    websiteUrl: "",
    hp_field: "",
    ...overrides,
  };
}

const cases = [];

async function run(name, body, expectFn, ip) {
  const result = await post(body, ip);
  const ok = expectFn(result);
  cases.push({ name, ok, status: result.status, data: result.data });
  console.log(`${ok ? "OK" : "FAIL"} ${name} -> ${result.status} ${JSON.stringify(result.data)}`);
}

await run("fehlender Name", valid({ name: "" }), (r) => r.status === 400 && r.data.fieldErrors?.name);
await run("fehlende Nachricht", valid({ message: "kurz" }), (r) => r.status === 400 && r.data.fieldErrors?.message);
await run("fehlerhafte E-Mail", valid({ email: "keine-mail" }), (r) => r.status === 400 && r.data.fieldErrors?.email);
await run("ungueltige Website", valid({ websiteUrl: "http://" }), (r) => r.status === 400 && r.data.fieldErrors?.websiteUrl);
await run("ungueltiges Paket", valid({ leistung: "webdesign", paket: "nicht-vorhanden" }), (r) => r.status === 400 && r.data.fieldErrors?.paket);
await run("ungueltige Leistung wird ignoriert, Anfrage bleibt pruefbar", valid({ leistung: "hack", paket: "" }), (r) => r.status === 503 || r.status === 200);
await run("Honeypot", valid({ hp_field: "bot" }), (r) => r.status === 200 && r.data.ok === true && r.data.ignored === true);
await run(
  "nur Pflichtfelder",
  valid(),
  (r) =>
    (r.status === 200 && r.data.ok === true && !r.data.ignored) ||
    (r.status === 503 && r.data.ok === false),
);
await run(
  "vollstaendige Anfrage mit Paket",
  valid({
    phone: "01773236454",
    websiteUrl: "https://example.invalid",
    leistung: "webdesign",
    paket: "firmenwebsite",
    quelle: "webdesign",
    services: ["neue-website", "seo"],
  }),
  (r) =>
    (r.status === 200 && r.data.ok === true && !r.data.ignored) ||
    (r.status === 503 && r.data.ok === false),
);

const rateIp = "203.0.113.200";
const rateStatuses = [];
for (let i = 0; i < 6; i += 1) {
  const result = await post(valid({ email: "keine-mail" }), rateIp);
  rateStatuses.push(result.status);
}
cases.push({
  name: "Rate-Limit nach 5 Anfragen",
  ok: rateStatuses.slice(0, 5).every((s) => s === 400) && rateStatuses[5] === 429,
  status: rateStatuses[5],
  data: { rateStatuses },
});
console.log(`${cases.at(-1).ok ? "OK" : "FAIL"} Rate-Limit -> ${rateStatuses.join(",")}`);

const failed = cases.filter((c) => !c.ok);
const report = { generatedAt: new Date().toISOString(), passed: cases.length - failed.length, failed: failed.length, cases };
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ passed: report.passed, failed: report.failed }, null, 2));
if (failed.length) process.exit(1);
