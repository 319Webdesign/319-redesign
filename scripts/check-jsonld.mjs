const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const pages = [
  "/",
  "/webdesign",
  "/lokale-seo",
  "/kontakt",
  "/uber-mich",
  "/ratgeber/wie-lange-dauert-seo",
  "/portfolio/he-immologis",
  "/betreuung",
];

for (const path of pages) {
  const html = await fetch(`${BASE}${path}`).then((r) => r.text());
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const parsed = [];
  for (const block of blocks) {
    try {
      parsed.push(JSON.parse(block));
    } catch (error) {
      parsed.push({ parseError: String(error), raw: block.slice(0, 120) });
    }
  }
  const types = parsed.flatMap((item) => {
    if (Array.isArray(item)) return item.map((x) => x["@type"]);
    return [item["@type"]];
  });
  console.log(JSON.stringify({ path, count: parsed.length, types, parseErrors: parsed.filter((p) => p.parseError).length }));
}
