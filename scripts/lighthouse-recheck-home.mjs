import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "docs", "final-audit", "lighthouse", "recheck");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const LIGHTHOUSE_CLI =
  "C:\\Users\\maiks\\AppData\\Local\\npm-cache\\_npx\\0f94ee7615faf582\\node_modules\\lighthouse\\cli\\index.js";

fs.mkdirSync(OUT_DIR, { recursive: true });

function run(url, outFile, formFactor) {
  return new Promise((resolve, reject) => {
    const args = [
      LIGHTHOUSE_CLI,
      url,
      "--quiet",
      "--output=json",
      `--output-path=${outFile}`,
      "--chrome-flags=--headless --no-sandbox --disable-gpu --disable-dev-shm-usage",
      `--form-factor=${formFactor}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      `--chrome-path=${CHROME_PATH}`,
    ];
    if (formFactor === "desktop") args.push("--preset=desktop");
    const child = spawn(process.execPath, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(stderr || `exit ${code}`));
    });
  });
}

const results = [];
for (let i = 1; i <= 3; i += 1) {
  const file = path.join(OUT_DIR, `home--mobile--run${i}.json`);
  process.stdout.write(`Recheck home mobile #${i} ... `);
  await run("http://127.0.0.1:3020/", file, "mobile");
  const report = JSON.parse(fs.readFileSync(file, "utf8"));
  const row = {
    run: i,
    performance: Math.round((report.categories.performance.score ?? 0) * 100),
    lcp: Math.round(report.audits["largest-contentful-paint"].numericValue),
    tbt: Math.round(report.audits["total-blocking-time"].numericValue),
    cls: report.audits["cumulative-layout-shift"].numericValue,
  };
  results.push(row);
  console.log(`P${row.performance} LCP${row.lcp} TBT${row.tbt}`);
}

fs.writeFileSync(path.join(OUT_DIR, "home-mobile.json"), JSON.stringify(results, null, 2));
