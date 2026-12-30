import fs from "node:fs";

function summarize(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  return (data.results ?? []).map((item) => ({
    id: item.id,
    formFactor: item.formFactor,
    runs: item.runs?.length ?? 0,
    performance: item.median?.performance,
    accessibility: item.median?.accessibility,
    bestPractices: item.median?.bestPractices,
    seo: item.median?.seo,
    lcpMs: item.median?.lcpMs != null ? Math.round(item.median.lcpMs) : null,
    cls: item.median?.cls,
    tbtMs: item.median?.tbtMs != null ? Math.round(item.median.tbtMs) : null,
  }));
}

const baseline = summarize("docs/final-audit/lighthouse/baseline/summary.json");
const postfix = summarize("docs/final-audit/lighthouse/postfix/summary.json");
console.log(JSON.stringify({ baseline, postfix }, null, 2));
