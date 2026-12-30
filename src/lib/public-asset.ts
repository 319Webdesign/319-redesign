import fs from "node:fs";
import path from "node:path";

/** Prüft, ob eine Datei unter `public/` existiert (nur serverseitig). */
export function publicAssetExists(relativeFromPublic: string): boolean {
  const normalized = relativeFromPublic.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", normalized));
}