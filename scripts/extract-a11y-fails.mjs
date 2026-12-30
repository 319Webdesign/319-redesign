import fs from "node:fs";

const file = process.argv[2];
const report = JSON.parse(fs.readFileSync(file, "utf8"));
const refs = report.categories?.accessibility?.auditRefs ?? [];
const fails = [];
for (const ref of refs) {
  const audit = report.audits?.[ref.id];
  if (!audit) continue;
  if (audit.score !== null && audit.score < 1 && audit.scoreDisplayMode !== "notApplicable" && audit.scoreDisplayMode !== "informative" && audit.scoreDisplayMode !== "manual") {
    fails.push({
      id: audit.id,
      title: audit.title,
      score: audit.score,
      items: audit.details?.items?.length ?? 0,
    });
  }
}
console.log(JSON.stringify({ file, accessibility: report.categories.accessibility.score, fails }, null, 2));
