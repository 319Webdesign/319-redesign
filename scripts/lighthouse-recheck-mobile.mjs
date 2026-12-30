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

const PAGES = [
  { id: "leistungen", path: "/leistungen" },
  { id: "landingpage", path: "/landingpage-erstellen-lassen" },
  { id: "digitale-loesungen", path: "/digitale-loesungen" },
  { id: "ratgeber", path: "/ratgeber" },
  { id: "kontakt", path: "/kontakt" },
  { id: "webdesign", path: "/webdesign" },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

function run(url, outFile) {
  return new Promise((resolve, reject) => {
    const args = [
      LIGHTHOUSE_CLI,
      url,
      "--quiet",
      "--output=json",
      `--output-path=${outFile}`,
      "--chrome-flags=--headless --no-sandbox --disable-gpu --disable-dev-shm-usage",
      "--form-factor=mobile",
      "--only-categories=performance,accessibility,best-practices,seo",
      `--chrome-path=${CHROME_PATH}`,
    ];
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
for (const page of PAGES) {
  const file = path.join(OUT_DIR, `${page.id}--mobile--run1.json`);
  process.stdout.write(`Recheck ${page.id} mobile ... `);
  await run(`http://127.0.0.1:3020${page.path}`, file);
  const report = JSON.parse(fs.readFileSync(file, "utf8"));
  const row = {
    id: page.id,
    performance: Math.round((report.categories.performance.score ?? 0) * 100),
    accessibility: Math.round((report.categories.accessibility.score ?? 0) * 100),
    seo: Math.round((report.categories.seo.score ?? 0) * 100),
    lcp: Math.round(report.audits["largest-contentful-paint"].numericValue),
    tbt: Math.round(report.audits["total-blocking-time"].numericValue),
    cls: report.audits["cumulative-layout-shift"].numericValue,
  };
  results.push(row);
  console.log(`P${row.performance} A${row.accessibility} LCP${row.lcp} TBT${row.tbt}`);
}

fs.writeFileSync(path.join(OUT_DIR, "mobile-idle.json"), JSON.stringify(results, null, 2));
