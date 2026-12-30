const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";

const article = await fetch(`${BASE}/ratgeber/wie-lange-dauert-seo`).then((r) => r.text());
const og = [...article.matchAll(/property="og:image" content="([^"]+)"/g)].map((m) => m[1]);
const tw = [...article.matchAll(/name="twitter:image" content="([^"]+)"/g)].map((m) => m[1]);
console.log(JSON.stringify({ articleOg: og, articleTwitter: tw }, null, 2));

const pages = [
  "/",
  "/webdesign",
  "/landingpage-erstellen-lassen",
  "/website-relaunch",
  "/lokale-seo",
  "/betreuung",
  "/corporate-design",
  "/digitale-loesungen",
  "/leistungen/google-unternehmensprofil",
  "/kontakt",
];
const needles = ["50 €", "50€", "890", "1.340", "89 €", "149 €", "auf Anfrage"];
for (const p of pages) {
  const html = await fetch(`${BASE}${p}`).then((r) => r.text());
  const found = Object.fromEntries(needles.map((n) => [n, html.includes(n)]));
  const contacts = [...new Set([...html.matchAll(/href="(\/kontakt[^"]*)"/g)].map((m) => m[1]))];
  console.log(JSON.stringify({ path: p, found, contacts }));
}
