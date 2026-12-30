import {
  resolveContactPaket,
  type ResolvedContactPaket,
} from "@/data/contact-packages";
import { isValidContactQuelle } from "@/data/contact-sources";
import {
  isContactLeistung,
  type ContactLeistung,
} from "@/lib/build-contact-url";
import {
  firmenwebsitePriceLabel,
  seoPriceLabel,
  websiteEntryPriceLabel,
} from "@/data/offers";

export const kontaktMeta = {
  title: {
    absolute: "Kontakt & Projektanfrage | 319Webdesign",
  },
  description:
    "Projektanfrage an Maik Schmidt: kostenloses Erstgespräch für Webdesign, Relaunch und SEO in Darmstadt und Rhein-Main. Persönlich und unverbindlich.",
  ogTitle: "Kontakt & Projektanfrage | 319Webdesign",
  ogDescription:
    "Projektanfrage an Maik Schmidt: kostenloses Erstgespräch für Webdesign, Relaunch und SEO. Persönlich und unverbindlich.",
  canonical: "/kontakt",
} as const;

export const kontaktHero = {
  eyebrow: "KONTAKT",
  headlineLine1: "Lassen Sie uns über",
  headlineLine2: "Ihr Projekt sprechen.",
  lead: "Ob neue Website, bessere Sichtbarkeit bei Google oder eine konkrete Idee für Ihr Unternehmen – erzählen Sie mir kurz von Ihrem Vorhaben. Ich melde mich persönlich bei Ihnen.",
  trust: [
    "Kostenloses Erstgespräch",
    "Persönlicher Ansprechpartner",
    "Unverbindliche Anfrage",
  ],
} as const;

export const kontaktPerson = {
  name: "Maik Schmidt",
  role: "Inhaber von 319Webdesign",
  portrait: {
    src: "/maik.webp",
    alt: "Porträt von Maik Schmidt, Inhaber von 319Webdesign",
  },
} as const;

/** Auswählbare Leistungs-Chips im Formular */
export const kontaktServiceOptions = [
  { id: "neue-website", label: "Neue Website" },
  { id: "relaunch", label: "Website-Relaunch" },
  { id: "seo", label: "Google & SEO" },
  { id: "corporate-design", label: "Corporate Design" },
  { id: "digitale-loesungen", label: "Digitale Lösungen" },
  { id: "betreuung", label: "Betreuung & Wartung" },
  { id: "unsicher", label: "Noch unsicher" },
] as const;

export type KontaktServiceId = (typeof kontaktServiceOptions)[number]["id"];

const serviceIdSet = new Set<string>(
  kontaktServiceOptions.map((option) => option.id),
);

export function isKontaktServiceId(
  value: string,
): value is KontaktServiceId {
  return serviceIdSet.has(value);
}

export function kontaktServiceLabel(id: string): string {
  return (
    kontaktServiceOptions.find((option) => option.id === id)?.label ?? id
  );
}

/** @deprecated Legacy-Themen – API-Validierung */
export const kontaktTopics = [
  { id: "neue-website", label: "Neue Website" },
  { id: "redesign", label: "Bestehende Website / Redesign" },
  { id: "website-optimierung", label: "Website-Optimierung" },
  { id: "lokale-seo", label: "Lokale SEO" },
  { id: "corporate-design", label: "Corporate Design" },
  { id: "digitale-loesung", label: "Digitale Lösung" },
  { id: "betreuung", label: "Betreuung & Wartung" },
  { id: "unsicher", label: "Noch nicht sicher" },
] as const;

export type KontaktTopicId = (typeof kontaktTopics)[number]["id"];

const topicIdSet = new Set<string>(kontaktTopics.map((topic) => topic.id));

export function isKontaktTopicId(
  value: string | undefined,
): value is KontaktTopicId {
  return Boolean(value && topicIdSet.has(value));
}

/** URL-Parameter `leistung` → Chip-Vorauswahl (siehe docs/kontakt-url-parameter.md) */
export const kontaktLeistungParamMap: Record<
  string,
  { services: readonly KontaktServiceId[]; detail?: string }
> = {
  webdesign: { services: ["neue-website"] },
  landingpage: { services: ["neue-website"], detail: "Landingpage" },
  relaunch: { services: ["relaunch"] },
  seo: { services: ["seo"] },
  "corporate-design": { services: ["corporate-design"] },
  "digitale-loesungen": { services: ["digitale-loesungen"] },
  betreuung: { services: ["betreuung"] },
};

/** Bestehende `thema`-Links von Leistungsseiten */
export const kontaktThemaToServices: Record<
  string,
  { services: readonly KontaktServiceId[]; detail?: string }
> = {
  "neue-website": { services: ["neue-website"] },
  redesign: { services: ["relaunch"] },
  "website-optimierung": { services: ["seo"], detail: "Website-Optimierung" },
  "lokale-seo": { services: ["seo"] },
  "seo-darmstadt": { services: ["seo"], detail: "SEO Darmstadt" },
  "webdesign-darmstadt": { services: ["neue-website"], detail: "Webdesign Darmstadt" },
  "google-unternehmensprofil": { services: ["seo"], detail: "Google Unternehmensprofil" },
  "corporate-design": { services: ["corporate-design"] },
  "digitale-loesung": { services: ["digitale-loesungen"] },
  "digitale-loesungen": { services: ["digitale-loesungen"] },
  betreuung: { services: ["betreuung"] },
  unsicher: { services: ["unsicher"] },
};

export type KontaktFormPrefill = {
  initialServices: KontaktServiceId[];
  campaignDetail?: string;
  messagePlaceholder?: string;
  paket: ResolvedContactPaket | null;
  quelle?: string;
  leistungParam?: ContactLeistung;
};

export function resolveKontaktFormPrefill(input: {
  leistung?: string;
  thema?: string;
  paket?: string;
  quelle?: string;
}): KontaktFormPrefill {
  const { leistung, thema, paket, quelle } = input;
  const validQuelle =
    quelle && isValidContactQuelle(quelle) ? quelle : undefined;

  if (leistung && isContactLeistung(leistung)) {
    const mapped = kontaktLeistungParamMap[leistung];
    const resolvedPaket = resolveContactPaket(leistung, paket);
    if (mapped) {
      return {
        initialServices: [...mapped.services],
        campaignDetail: mapped.detail,
        messagePlaceholder:
          leistung === "landingpage"
            ? "Was soll Ihre Landingpage erreichen? Ein paar Stichpunkte reichen."
            : undefined,
        paket: resolvedPaket,
        quelle: validQuelle,
        leistungParam: leistung,
      };
    }
  }

  if (thema && kontaktThemaToServices[thema]) {
    const mapped = kontaktThemaToServices[thema];
    const inferredLeistung = inferLeistungFromThema(thema);
    return {
      initialServices: [...mapped.services],
      campaignDetail: mapped.detail,
      messagePlaceholder:
        thema === "website-optimierung"
          ? "Welche Seite oder welches Thema soll ich mir ansehen?"
          : undefined,
      paket:
        inferredLeistung && paket
          ? resolveContactPaket(inferredLeistung, paket)
          : null,
      quelle: validQuelle,
      leistungParam: inferredLeistung,
    };
  }

  if (thema && isKontaktTopicId(thema)) {
    const mapped = kontaktThemaToServices[thema];
    if (mapped) {
      const inferredLeistung = inferLeistungFromThema(thema);
      return {
        initialServices: [...mapped.services],
        campaignDetail: mapped.detail,
        paket:
          inferredLeistung && paket
            ? resolveContactPaket(inferredLeistung, paket)
            : null,
        quelle: validQuelle,
        leistungParam: inferredLeistung,
      };
    }
  }

  return {
    initialServices: [],
    paket: null,
    quelle: validQuelle,
  };
}

function inferLeistungFromThema(thema: string): ContactLeistung | undefined {
  const seoThemen = new Set([
    "website-optimierung",
    "lokale-seo",
    "seo-darmstadt",
    "google-unternehmensprofil",
  ]);
  if (seoThemen.has(thema)) return "seo";
  if (thema === "redesign") return "relaunch";
  if (thema === "betreuung") return "betreuung";
  if (thema === "corporate-design") return "corporate-design";
  if (thema === "digitale-loesung" || thema === "digitale-loesungen") {
    return "digitale-loesungen";
  }
  if (
    thema === "neue-website" ||
    thema === "webdesign-darmstadt"
  ) {
    return "webdesign";
  }
  return undefined;
}

export type { ResolvedContactPaket };

export const kontaktFormContent = {
  headline: "Erzählen Sie mir von Ihrem Vorhaben.",
  lead: "Ein paar Stichpunkte reichen für den Anfang.",
  servicesLabel: "Wobei kann ich Sie unterstützen?",
  submitLabel: "Unverbindliche Anfrage senden",
  submitNote: "Kostenlos und unverbindlich.",
  privacyHref: "/datenschutz",
  successTitle: "Vielen Dank für Ihre Anfrage!",
  successText:
    "Ihre Nachricht ist bei mir angekommen. Ich schaue mir Ihr Vorhaben persönlich an und melde mich bei Ihnen.",
  successLink: { label: "Zurück zur Startseite", href: "/" },
} as const;

export const kontaktNextSteps = {
  eyebrow: "DER NÄCHSTE SCHRITT",
  title: "Was passiert nach Ihrer Anfrage?",
  steps: [
    {
      number: "01",
      title: "Ich schaue mir Ihr Vorhaben an.",
      text: "Ich lese Ihre Nachricht und verschaffe mir einen ersten Überblick über Ihr Unternehmen und Ihre Ziele.",
    },
    {
      number: "02",
      title: "Wir sprechen persönlich.",
      text: "In einem kostenlosen Erstgespräch klären wir Ihre Wünsche, Anforderungen und offenen Fragen.",
    },
    {
      number: "03",
      title: "Sie erhalten ein Angebot.",
      text: "Wenn eine Zusammenarbeit für Sie infrage kommt, erstelle ich Ihnen ein individuelles und transparentes Angebot.",
    },
  ],
} as const;

export const kontaktTestimonialsSection = {
  title: "Was meine Kunden über die Zusammenarbeit sagen.",
  googleLinkLabel: "Alle Bewertungen auf Google ansehen",
} as const;

export const kontaktFaq = [
  {
    question: "Ist das Erstgespräch wirklich kostenlos?",
    answer:
      "Ja. Das Erstgespräch ist kostenlos und unverbindlich. Wir klären Ihr Vorhaben, Ihre Ziele und ob ich Sie sinnvoll unterstützen kann.",
  },
  {
    question: "Muss ich bereits genau wissen, was ich benötige?",
    answer:
      "Nein. Eine grobe Beschreibung oder ein paar Stichpunkte reichen. Gemeinsam ordnen wir, welche Lösung zu Ihrem Unternehmen passt.",
  },
  {
    question: "Was kostet eine professionelle Website?",
    answer: `Eine Landingpage startet ${websiteEntryPriceLabel}, eine Firmenwebsite ${firmenwebsitePriceLabel}. Größere Projekte oder Zusatzfunktionen kalkuliere ich individuell. Die Optimierung einer bestehenden Leistungsseite startet ${seoPriceLabel}.`,
  },
  {
    question: "Kann ich auch mit einer bestehenden Website anfragen?",
    answer:
      "Ja. Ich überarbeite, erweitere oder relaunchiere bestehende Websites – je nachdem, was für Ihr Ziel sinnvoll ist.",
  },
  {
    question:
      "Arbeiten Sie auch mit Unternehmen außerhalb der Rhein-Main-Region zusammen?",
    answer:
      "Mein Schwerpunkt liegt auf Unternehmen in Darmstadt, Groß-Gerau und Rhein-Main. Je nach Projekt ist eine Zusammenarbeit auch vollständig digital möglich.",
  },
] as const;

export const kontaktClosing = {
  title: "Lieber direkt sprechen?",
  text: "Sie erreichen mich auch telefonisch, per E-Mail oder über WhatsApp.",
  callCta: "Jetzt anrufen",
  whatsappCta: "Per WhatsApp schreiben",
} as const;