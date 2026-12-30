import fs from "node:fs";

const names = [
  "GOOGLE_PLACES_API_KEY",
  "GOOGLE_PLACE_ID",
  "GOOGLE_TRANSLATE_API_KEY",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "SMTP_FROM",
  "CONTACT_TO_EMAIL",
  "RESEND_API_KEY",
  "CONTACT_FROM_EMAIL",
  "NEXT_PUBLIC_GA_MEASUREMENT_ID",
  "NEXT_PUBLIC_GA_DEBUG",
  "NEXT_PUBLIC_PIRSCH_CODE",
];

function parseEnv(file) {
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    out[key] = value.length > 0;
  }
  return out;
}

const local = parseEnv(".env.local");
const example = parseEnv(".env.example");
const envLocalExists = fs.existsSync(".env.local");
const envExists = fs.existsSync(".env");

console.log(
  JSON.stringify(
    {
      envLocalExists,
      envExists,
      gitignoreHasEnvLocal: fs.existsSync(".gitignore")
        ? fs.readFileSync(".gitignore", "utf8").includes(".env")
        : false,
      vars: names.map((name) => ({
        name,
        localSet: Boolean(local[name]),
        examplePresent: Object.prototype.hasOwnProperty.call(example, name) ||
          fs.existsSync(".env.example") &&
            fs.readFileSync(".env.example", "utf8").includes(name),
      })),
    },
    null,
    2,
  ),
);
