/** Kanonische Produktionsdomain – identisch mit `SITE_URL` in `seo.ts`. */
export const CANONICAL_ORIGIN = "https://www.319webdesign.de";
export const APEX_HOST = "319webdesign.de";
export const CANONICAL_HOST = "www.319webdesign.de";

export type PermanentRedirect = {
  source: string;
  destination: string;
};

/**
 * Dauerhafte Pfad-Weiterleitungen alter, bereits bekannter URLs.
 * Ziele sind immer die endgültigen Seiten mit Status 200.
 */
export const permanentRedirects: PermanentRedirect[] = [
  { source: "/ueber-mich", destination: "/uber-mich" },
  { source: "/leistungen/webdesign", destination: "/webdesign" },
  { source: "/leistungen/webdesign-launch", destination: "/webdesign" },
  { source: "/leistungen/website-wartung", destination: "/betreuung" },
  {
    source: "/leistungen/strategische-begleitung",
    destination: "/betreuung",
  },
  { source: "/leistungen/wachstum-seo", destination: "/lokale-seo" },
  {
    source: "/leistungen/webdesign-darmstadt",
    destination: "/webdesign/darmstadt",
  },
  { source: "/leistungen/seo-darmstadt", destination: "/seo-darmstadt" },
  { source: "/leistungen/website-relaunch", destination: "/website-relaunch" },
  {
    source: "/leistungen/homepage-handwerker",
    destination: "/webdesign-handwerker",
  },
  { source: "/unser-angebot", destination: "/leistungen" },
  { source: "/angebot", destination: "/leistungen" },
  { source: "/preise", destination: "/leistungen" },
  { source: "/blog", destination: "/ratgeber" },
  { source: "/webdesign/pfungstadt", destination: "/webdesign" },
  { source: "/webdesign/griesheim", destination: "/webdesign" },
  { source: "/webdesign/weiterstadt", destination: "/webdesign" },
  { source: "/webdesign/trebur", destination: "/webdesign" },
  { source: "/webdesign/gross-gerau", destination: "/webdesign" },
  { source: "/webdesign/rhein-main", destination: "/webdesign" },
  { source: "/webdesign/suedhessen", destination: "/webdesign" },
  { source: "/portfolio/da-sound", destination: "/portfolio" },
  { source: "/portfolio/1klang-massage", destination: "/portfolio" },
];

const redirectMap = new Map(
  permanentRedirects.map((redirect) => [redirect.source, redirect.destination]),
);

export function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.replace(/\/+$/, "") || "/";
  }
  return pathname;
}

export function resolveRedirectDestination(pathname: string): string | undefined {
  return redirectMap.get(stripTrailingSlash(pathname));
}

/** Endgültiger Pfad nach Slash-Normalisierung und bekannter Weiterleitung. */
export function resolveCanonicalPath(pathname: string): string {
  const stripped = stripTrailingSlash(pathname);
  return redirectMap.get(stripped) ?? stripped;
}

export function isRedirectSource(pathname: string): boolean {
  return redirectMap.has(stripTrailingSlash(pathname));
}
