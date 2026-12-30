/**
 * Lighthouse-Messungen gegen den lokalen Production-Server.
 * Aufruf: node scripts/lighthouse-audit.mjs
 * Env: AUDIT_BASE_URL, LIGHTHOUSE_OUT
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BASE_URL = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3020";
const OUT_DIR =
  process.env.LIGHTHOUSE_OUT ??
  path.join(ROOT, "docs", "final-audit", "lighthouse");
const CHROME_PATH =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const LIGHTHOUSE_CLI =
  process.env.LIGHTHOUSE_CLI ??
  "C:\\Users\\maiks\\AppData\\Local\\npm-cache\\_npx\\0f94ee7615faf582\\node_modules\\lighthouse\\cli\\index.js";

const PAGES = [
  { id: "home", path: "/", important: true },
  { id: "leistungen", path: "/leistungen" },
  { id: "webdesign", path: "/webdesign", important: true },
  { id: "landingpage", path: "/landingpage-erstellen-lassen" },
  { id: "relaunch", path: "/website-relaunch" },
  { id: "lokale-seo", path: "/lokale-seo", important: true },
  { id: "seo-darmstadt", path: "/seo-darmstadt" },
  { id: "website-optimierung", path: "/website-optimierung" },
  { id: "google-unternehmensprofil", path: "/leistungen/google-unternehmensprofil" },
  { id: "handwerker", path: "/webdesign-handwerker" },
  { id: "immobilienmakler", path: "/immobilienmakler-webdesign" },
  { id: "corporate-design", path: "/corporate-design" },
  { id: "digitale-loesungen", path: "/digitale-loesungen" },
  { id: "betreuung", path: "/betreuung" },
  { id: "portfolio", path: "/portfolio" },
  { id: "portfolio-detail", path: "/portfolio/he-immologis", important: true },
  { id: "uber-mich", path: "/uber-mich" },
  { id: "kontakt", path: "/kontakt", important: true },
  { id: "ratgeber", path: "/ratgeber" },
  { id: "ratgeber-artikel", path: "/ratgeber/wie-lange-dauert-seo" },
];

const FORM_FACTORS = ["mobile", "desktop"];

function runLighthouse(url, outFile, formFactor) {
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
    ];
    if (formFactor === "desktop") {
      args.push("--preset=desktop");
    }
    if (fs.existsSync(CHROME_PATH)) {
      args.push(`--chrome-path=${CHROME_PATH}`);
    }
    const child = spawn(process.execPath, args, {
      stdio: ["ignore", "pipe", "pipe"],
      shell: false,
      env: process.env,
    });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Lighthouse failed (${code}) for ${url}: ${stderr}`));
    });
  });
}

function summarize(report) {
  const cats = report.categories ?? {};
  const audits = report.audits ?? {};
  const score = (key) =>
    cats[key]?.score == null ? null : Math.round(cats[key].score * 100);
  const metric = (key) => audits[key]?.numericValue ?? null;
  return {
    performance: score("performance"),
    accessibility: score("accessibility"),
    bestPractices: score("best-practices"),
    seo: score("seo"),
    lcpMs: metric("largest-contentful-paint"),
    cls: metric("cumulative-layout-shift"),
    tbtMs: metric("total-blocking-time"),
    fcpMs: metric("first-contentful-paint"),
    siMs: metric("speed-index"),
  };
}

function median(values) {
  const nums = values.filter((v) => typeof v === "number").sort((a, b) => a - b);
  if (nums.length === 0) return null;
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 === 0 ? (nums[mid - 1] + nums[mid]) / 2 : nums[mid];
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const results = [];

  for (const page of PAGES) {
    for (const formFactor of FORM_FACTORS) {
      const runs = page.important ? 3 : 1;
      const runSummaries = [];
      for (let i = 1; i <= runs; i += 1) {
        const file = path.join(
          OUT_DIR,
          `${page.id}--${formFactor}--run${i}.json`,
        );
        const url = `${BASE_URL}${page.path}`;
        process.stdout.write(`Lighthouse ${page.id} ${formFactor} #${i} ... `);
        await runLighthouse(url, file, formFactor);
        const report = JSON.parse(fs.readFileSync(file, "utf8"));
        const summary = summarize(report);
        runSummaries.push(summary);
        process.stdout.write(
          `P${summary.performance} A${summary.accessibility} SEO${summary.seo} LCP${Math.round(summary.lcpMs ?? 0)}\n`,
        );
      }
      results.push({
        id: page.id,
        path: page.path,
        formFactor,
        runs: runSummaries,
        median: {
          performance: median(runSummaries.map((r) => r.performance)),
          accessibility: median(runSummaries.map((r) => r.accessibility)),
          bestPractices: median(runSummaries.map((r) => r.bestPractices)),
          seo: median(runSummaries.map((r) => r.seo)),
          lcpMs: median(runSummaries.map((r) => r.lcpMs)),
          cls: median(runSummaries.map((r) => r.cls)),
          tbtMs: median(runSummaries.map((r) => r.tbtMs)),
          fcpMs: median(runSummaries.map((r) => r.fcpMs)),
          siMs: median(runSummaries.map((r) => r.siMs)),
        },
      });
    }
  }

  const summaryPath = path.join(OUT_DIR, "summary.json");
  fs.writeFileSync(
    summaryPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        baseUrl: BASE_URL,
        results,
      },
      null,
      2,
    ),
  );
  console.log(`Wrote ${summaryPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
