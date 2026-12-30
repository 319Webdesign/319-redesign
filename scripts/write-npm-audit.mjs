import { spawnSync } from "node:child_process";
import fs from "node:fs";

const result = spawnSync("npm", ["audit", "--json"], {
  encoding: "utf8",
  shell: true,
});
fs.writeFileSync("docs/final-audit/npm-audit.json", result.stdout || result.stderr || "{}");
const parsed = JSON.parse(result.stdout || "{}");
console.log(JSON.stringify(parsed.metadata?.vulnerabilities ?? parsed, null, 2));
