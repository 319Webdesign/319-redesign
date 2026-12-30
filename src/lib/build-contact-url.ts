import {
  isValidContactQuelle,
  type ContactQuelle,
} from "@/data/contact-sources";

export const CONTACT_LEISTUNG_IDS = [
  "webdesign",
  "landingpage",
  "relaunch",
  "seo",
  "corporate-design",
  "digitale-loesungen",
  "betreuung",
] as const;

export type ContactLeistung = (typeof CONTACT_LEISTUNG_IDS)[number];

const leistungSet = new Set<string>(CONTACT_LEISTUNG_IDS);

export function isContactLeistung(value: string): value is ContactLeistung {
  return leistungSet.has(value);
}

/** Werden beim Verknüpfen beibehalten (Google Ads / UTM). */
export const CONTACT_PRESERVED_QUERY_KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type BuildContactUrlInput = {
  leistung?: ContactLeistung;
  paket?: string;
  quelle?: ContactQuelle | string;
  /** Legacy – weiterhin unterstützt, wird intern auf `leistung` gemappt wenn möglich */
  thema?: string;
};

export function buildContactUrl(
  input: BuildContactUrlInput = {},
  preserveFrom?: URLSearchParams | Readonly<Record<string, string | undefined>>,
): string {
  const params = new URLSearchParams();

  if (input.leistung && isContactLeistung(input.leistung)) {
    params.set("leistung", input.leistung);
  }

  if (input.paket?.trim()) {
    params.set("paket", input.paket.trim());
  }

  if (input.quelle?.trim() && isValidContactQuelle(input.quelle.trim())) {
    params.set("quelle", input.quelle.trim());
  }

  if (input.thema?.trim()) {
    params.set("thema", input.thema.trim());
  }

  if (preserveFrom) {
    if (preserveFrom instanceof URLSearchParams) {
      for (const key of CONTACT_PRESERVED_QUERY_KEYS) {
        const value = preserveFrom.get(key);
        if (value) params.set(key, value);
      }
    } else {
      for (const key of CONTACT_PRESERVED_QUERY_KEYS) {
        const value = preserveFrom[key];
        if (value) params.set(key, value);
      }
    }
  }

  const query = params.toString();
  return query ? `/kontakt?${query}` : "/kontakt";
}

export function contactWebdesignPaket(
  paket: "landingpage" | "firmenwebsite" | "business",
  quelle: ContactQuelle | string,
): string {
  return buildContactUrl({ leistung: "webdesign", paket, quelle });
}

export function contactBetreuungPaket(
  paket: "business" | "premium",
  quelle: ContactQuelle | string = "betreuung",
): string {
  return buildContactUrl({ leistung: "betreuung", paket, quelle });
}

export function contactSeoPaket(
  paket: string,
  quelle: ContactQuelle | string,
): string {
  return buildContactUrl({ leistung: "seo", paket, quelle });
}

export function contactLeistungOnly(
  leistung: ContactLeistung,
  quelle: ContactQuelle | string,
): string {
  return buildContactUrl({ leistung, quelle });
}

export function contactQuelleOnly(quelle: ContactQuelle | string): string {
  return buildContactUrl({ quelle });
}