import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2] ?? "docs/final-audit/lighthouse/baseline";
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".json") && f !== "summary.json" && f !== "lcp-nodes.json");
const rows = [];

for (const file of files) {
  const report = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const items = report.audits?.["lcp-breakdown-insight"]?.details?.items ?? [];
  const node = items.find((item) => item?.type === "node") ?? null;
  rows.push({
    file,
    lcpMs: report.audits?.["largest-contentful-paint"]?.numericValue ?? null,
    selector: node?.selector ?? null,
    snippet: node?.snippet ?? null,
  });
}

console.log(JSON.stringify(rows, null, 2));
