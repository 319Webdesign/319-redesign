import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.includes("summary") && !f.includes("lcp-nodes"));
for (const file of files.sort()) {
  const report = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const a = report.audits ?? {};
  const score = (key) =>
    report.categories?.[key]?.score == null
      ? null
      : Math.round(report.categories[key].score * 100);
  console.log(
    JSON.stringify({
      file,
      p: score("performance"),
      a11y: score("accessibility"),
      bp: score("best-practices"),
      seo: score("seo"),
      lcp: Math.round(a["largest-contentful-paint"]?.numericValue ?? 0),
      tbt: Math.round(a["total-blocking-time"]?.numericValue ?? 0),
      cls: a["cumulative-layout-shift"]?.numericValue ?? null,
      fcp: Math.round(a["first-contentful-paint"]?.numericValue ?? 0),
    }),
  );
}
