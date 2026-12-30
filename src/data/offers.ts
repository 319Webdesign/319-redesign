/**
 * Zentrale Angebots-, Preis- und Anfragedaten.
 * Paketnamen, Beträge und Leistungsmerkmale nur hier pflegen.
 */

import { siteConfig } from "@/data/site";

export const inquiryEmail = siteConfig.email;
export const inquiryCtaLabel = "Per E-Mail anfragen";
export const whatsappCtaLabel = "Per WhatsApp schreiben";

export const clientProvidesNote =
  "Du lieferst deine Unternehmensinfos, dein Logo und vorhandene Bilder. Ich übernehme Texte, Design und Umsetzung.";

export const separateCostsNote =
  "Hosting, laufende Wartung und kostenpflichtige Zusatzdienste kalkuliere ich separat.";

export type OfferInquiry = {
  subject: string;
  body: string;
  whatsappText: string;
};

export function mailtoHref(inquiry: Pick<OfferInquiry, "subject" | "body">) {
  return `mailto:${inquiryEmail}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`;
}

export function whatsappInquiryHref(text: string, phoneHref: string) {
  const base = phoneHref.split("?")[0] ?? phoneHref;
  return `${base}?text=${encodeURIComponent(text)}`;
}

function inquiry(
  subject: string,
  body: string,
  whatsappText: string,
): OfferInquiry {
  return { subject, body, whatsappText };
}

export const inquiries = {
  allgemein: inquiry(
    "Anfrage an 319Webdesign",
    "Hallo Maik,\n\nich möchte ein Vorhaben anfragen.\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte ein Vorhaben anfragen.",
  ),
  landingpage: inquiry(
    "Anfrage zur Landingpage",
    "Hallo Maik,\n\nich interessiere mich für eine Landingpage.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine Landingpage.",
  ),
  firmenwebsite: inquiry(
    "Anfrage zur Firmenwebsite",
    "Hallo Maik,\n\nich interessiere mich für eine Firmenwebsite.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine Firmenwebsite.",
  ),
  business: inquiry(
    "Anfrage zur Business-Website",
    "Hallo Maik,\n\nich interessiere mich für eine Business-Website.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben und die gewünschten Seiten oder Funktionen:\n",
    "Hallo Maik, ich interessiere mich für eine Business-Website.",
  ),
  relaunch: inquiry(
    "Anfrage zum Website-Relaunch",
    "Hallo Maik,\n\nich möchte meine bestehende Website überarbeiten lassen.\n\nLink zur bestehenden Website:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte meine bestehende Website überarbeiten lassen. Link zur bestehenden Website:",
  ),
  seo: inquiry(
    "Anfrage: Kostenloses SEO-Erstgespräch",
    "Hallo Maik,\n\nich interessiere mich für lokale Suchmaschinenoptimierung.\n\nLink zur bestehenden Website:\n\nKurz zu meinem Unternehmen und meiner Region:\n",
    "Hallo Maik, ich interessiere mich für lokale SEO. Link zur bestehenden Website:",
  ),
  seoStart: inquiry(
    "Anfrage: SEO Start",
    "Hallo Maik,\n\nich interessiere mich für das Paket SEO Start (einmalige Optimierung ab 490 €).\n\nLink zur bestehenden Website:\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich für SEO Start (einmalige lokale SEO-Optimierung).",
  ),
  seoBasis: inquiry(
    "Anfrage: SEO Basis",
    "Hallo Maik,\n\nich interessiere mich für das Paket SEO Basis (99 € monatlich).\n\nLink zur bestehenden Website:\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich für SEO Basis (monatliche SEO-Betreuung).",
  ),
  seoPlus: inquiry(
    "Anfrage: SEO Plus",
    "Hallo Maik,\n\nich interessiere mich für das Paket SEO Plus (179 € monatlich).\n\nLink zur bestehenden Website:\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich für SEO Plus (laufende lokale SEO mit Optimierung).",
  ),
  webdesign: inquiry(
    "Anfrage zum Webdesign",
    "Hallo Maik,\n\nich interessiere mich für eine neue Website oder die Überarbeitung meiner bestehenden Website.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine neue Website.",
  ),
  handwerker: inquiry(
    "Anfrage zur Handwerker-Website",
    "Hallo Maik,\n\nich interessiere mich für eine Website für meinen Handwerksbetrieb.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine Website für meinen Handwerksbetrieb.",
  ),
  immobilien: inquiry(
    "Anfrage zur Makler-Website",
    "Hallo Maik,\n\nich interessiere mich für eine Website für mein Maklerbüro.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine Website für mein Maklerbüro.",
  ),
  darmstadt: inquiry(
    "Anfrage zum Webdesign in Darmstadt",
    "Hallo Maik,\n\nich interessiere mich für eine Website für mein Unternehmen in Darmstadt.\n\nLink zur bestehenden Website, falls vorhanden:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine Website in Darmstadt.",
  ),
  corporate: inquiry(
    "Anfrage zum Corporate Design",
    "Hallo Maik,\n\nich interessiere mich für Corporate Design.\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für Corporate Design.",
  ),
  corporateLogo: inquiry(
    "Anfrage: Logo-Paket (ab 290 €)",
    "Hallo Maik,\n\nich interessiere mich am Logo-Paket (ab 290 €).\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich am Logo-Paket.",
  ),
  corporateDesignPackage: inquiry(
    "Anfrage: Corporate Design (ab 590 €)",
    "Hallo Maik,\n\nich interessiere mich am Corporate-Design-Paket (ab 590 €).\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich am Corporate-Design-Paket (ab 590 €).",
  ),
  corporateBusinessBranding: inquiry(
    "Anfrage: Business Branding (ab 990 €)",
    "Hallo Maik,\n\nich interessiere mich am Business-Branding-Paket (ab 990 €).\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich am Business-Branding-Paket.",
  ),
  digital: inquiry(
    "Anfrage zu digitalen Lösungen",
    "Hallo Maik,\n\nich interessiere mich für eine digitale Lösung.\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine digitale Lösung.",
  ),
  googleProfilSetup: inquiry(
    "Anfrage: Google Unternehmensprofil einrichten (199 €)",
    "Hallo Maik,\n\nich möchte mein Google Unternehmensprofil einrichten bzw. optimieren lassen (199 € einmalig).\n\nLink zum bestehenden Profil oder Website:\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich möchte mein Google Unternehmensprofil optimieren lassen.",
  ),
  googleProfilCare: inquiry(
    "Anfrage: Google Profilpflege (59 €/Monat)",
    "Hallo Maik,\n\nich interessiere mich für die monatliche Profilpflege (59 € monatlich).\n\nLink zum Unternehmensprofil:\n\nKurz zu meinem Unternehmen:\n",
    "Hallo Maik, ich interessiere mich für die monatliche Google-Profilpflege.",
  ),
  digitalOs: inquiry(
    "Ähnliche digitale Lösung besprechen",
    "Hallo Maik,\n\nich möchte eine ähnliche digitale Lösung wie Ihr 319Webdesign OS besprechen.\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte eine ähnliche digitale Lösung besprechen.",
  ),
  seoDarmstadt: inquiry(
    "Anfrage zur SEO-Optimierung in Darmstadt",
    "Hallo Maik,\n\nich möchte eine bestehende Leistungsseite überarbeiten lassen.\n\nLink zur bestehenden Website:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte eine bestehende Leistungsseite in Darmstadt überarbeiten lassen. Link zur bestehenden Website:",
  ),
  betreuung: inquiry(
    "Anfrage zur Website-Betreuung",
    "Hallo Maik,\n\nich interessiere mich für die monatliche Website-Betreuung.\n\nLink zur bestehenden Website:\n\nKurz zu meinem Änderungsbedarf:\n",
    "Hallo Maik, ich interessiere mich für die Website-Betreuung.",
  ),
  betreuungBusiness: inquiry(
    "Anfrage: Business-Betreuung (89 €/Monat)",
    "Hallo Maik,\n\nich interessiere mich für das Business-Betreuungspaket (89 € monatlich).\n\nLink zur bestehenden Website:\n\nKurz zu meinem Änderungsbedarf:\n",
    "Hallo Maik, ich interessiere mich für das Business-Betreuungspaket (89 € monatlich).",
  ),
  betreuungPremium: inquiry(
    "Anfrage: Premium-Betreuung (149 €/Monat)",
    "Hallo Maik,\n\nich interessiere mich für das Premium-Betreuungspaket (149 € monatlich).\n\nLink zur bestehenden Website:\n\nKurz zu meinem Änderungsbedarf:\n",
    "Hallo Maik, ich interessiere mich für das Premium-Betreuungspaket (149 € monatlich).",
  ),
  betreuungEinzel: inquiry(
    "Anfrage: Einzelauftrag Website",
    "Hallo Maik,\n\nich benötige Unterstützung für einzelne Änderungen an meiner Website (ohne monatlichen Vertrag).\n\nLink zur bestehenden Website:\n\nGewünschte Änderung:\n",
    "Hallo Maik, ich benötige Unterstützung für einzelne Änderungen an meiner Website.",
  ),
} as const;

/** Monatliche Website-Betreuung – zentrale Paketwerte */
export const maintenancePackages = {
  business: {
    id: "business" as const,
    name: "Business",
    priceLabel: "89\u00a0€ / Monat",
    minutesPerMonth: 45,
    extraHourLabel: "75\u00a0€ pro Stunde",
  },
  premium: {
    id: "premium" as const,
    name: "Premium",
    priceLabel: "149\u00a0€ / Monat",
    minutesPerMonth: 90,
    extraHourLabel: "75\u00a0€ pro Stunde",
  },
  adHocHourLabel: "85\u00a0€ / Stunde",
  extraHourLabel: "75\u00a0€ pro Stunde",
} as const;

export const maintenancePackageTerms = [
  "Die Änderungszeit gilt jeweils pro Monat.",
  "Nicht genutzte Minuten verfallen zum Monatsende.",
  "Technische Regelkontrollen und Kurzberichte werden nicht vom Änderungskontingent abgezogen.",
  "Zusätzliche Arbeiten erfolgen ausschließlich nach vorheriger Abstimmung.",
  "Mehraufwand wird mit 75 €/Stunde im 5-Minuten-Takt abgerechnet.",
  "Beide Pakete haben drei Monate Mindestlaufzeit und sind anschließend monatlich kündbar.",
  "Hosting, Domains und externe Lizenzkosten werden separat vereinbart.",
] as const;

/** Einstiegspreise digitale Lösungen – zentral für Landingpage und Listen */
/** Google Unternehmensprofil – zentrale Paketwerte */
export const googleProfilPackages = {
  setup: {
    id: "einrichtung",
    name: "Einrichtung & Optimierung",
    priceLabel: "199 €",
    priceSuffix: "einmalig",
    inquiry: inquiries.googleProfilSetup,
    ctaLabel: "Profil optimieren lassen",
  },
  care: {
    id: "profilpflege",
    name: "Laufende Profilpflege",
    priceLabel: "59 €",
    priceSuffix: "/ Monat",
    inquiry: inquiries.googleProfilCare,
    ctaLabel: "Profilpflege anfragen",
  },
} as const;

export const googleProfilPackageNotes = [
  "Das Google Unternehmensprofil selbst ist kostenlos. Die genannten Preise beziehen sich auf meine Dienstleistungen für Einrichtung, Optimierung und Betreuung.",
  "Zusätzliche Standorte, umfangreiche Datenpflege oder aufwendige Wiederherstellungsverfahren werden nach vorheriger Abstimmung separat angeboten.",
  "Die genannten Preise verstehen sich als Startpreise für die beschriebene Leistung; der genaue Umfang wird vor Projektstart schriftlich festgehalten.",
] as const;

export const digitalSolutionPricing = [
  {
    id: "forms",
    name: "Individuelle Formulare und Preisrechner",
    priceLabel: "ab 290 €",
  },
  {
    id: "automation",
    name: "Automatisierungen",
    priceLabel: "ab 490 €",
  },
  {
    id: "api",
    name: "API-Schnittstellen",
    priceLabel: "ab 590 €",
  },
  {
    id: "dashboard",
    name: "Individuelle Dashboards",
    priceLabel: "ab 890 €",
  },
  {
    id: "portal",
    name: "Kundenportale",
    priceLabel: "ab 1.490 €",
  },
  {
    id: "webapp",
    name: "Individuelle Webanwendungen",
    priceLabel: "ab 2.490 €",
  },
] as const;

export const digitalSolutionPricingNotes = [
  "Die genannten Preise sind Einstiegspreise für klar abgegrenzte, einfache Projekte im jeweiligen Bereich.",
  "Nach einem persönlichen Erstgespräch erhalten Sie ein individuelles Angebot für den vereinbarten Funktionsumfang. Laufende Hosting-, Lizenz- und Drittanbieterkosten werden separat ausgewiesen, sofern sie für Ihr Projekt erforderlich sind.",
  "Die genannten Preise verstehen sich als Startpreise für die beschriebene Leistung; der genaue Umfang wird vor Projektstart schriftlich festgehalten.",
] as const;

export const corporateDesignPackageNotes = [
  "Druckkosten, kostenpflichtige Schriftlizenzen, zusätzliche Entwürfe und weitere Korrekturrunden werden bei Bedarf separat kalkuliert.",
  "Die genannten Preise verstehen sich als Startpreise für die beschriebene Leistung; der genaue Umfang wird vor Projektstart schriftlich festgehalten.",
] as const;

export const maintenancePackageNotes = [
  "Die genannten Monatspreise verstehen sich als Festpreise für die beschriebene Betreuung im jeweiligen Paket.",
  "Einzelaufträge ohne Vertrag werden mit 85 € pro Stunde abgerechnet, Mehraufwand in den Paketen mit 75 € pro Stunde – jeweils im 5-Minuten-Takt nach vorheriger Abstimmung.",
] as const;

export type WebsitePackageId = "landingpage" | "firmenwebsite" | "business";

export type WebsitePackage = {
  id: WebsitePackageId;
  name: string;
  priceLabel: string;
  pages: string;
  result: string;
  includes: readonly string[];
  inquiry: OfferInquiry;
  href: string;
};

export const websitePackages: readonly WebsitePackage[] = [
  {
    id: "landingpage",
    name: "Landingpage",
    priceLabel: "ab 890\u00a0€",
    pages: "1 Seite",
    result:
      "Eine Seite für ein konkretes Angebot oder eine Leistung. Die Inhalte stehen als Abschnitte auf derselben Seite.",
    includes: [
      "Texte auf Basis deiner Angaben",
      "Individuelles Design für Smartphone, Tablet und Desktop",
      "Klickbare Telefonnummer und E-Mail-Adresse",
      "Seitentitel und Meta-Beschreibung",
      "Eine gebündelte Korrekturrunde, Funktionsprüfung und Veröffentlichung",
    ],
    inquiry: inquiries.landingpage,
    href: "/landingpage-erstellen-lassen",
  },
  {
    id: "firmenwebsite",
    name: "Firmenwebsite",
    priceLabel: "ab 1.340\u00a0€",
    pages: "Bis zu 5 Inhaltsseiten",
    result:
      "Kompakte Firmenwebsite, zum Beispiel Startseite, Über uns, zwei Leistungsseiten und Kontakt.",
    includes: [
      "Texte auf Basis deiner Angaben und individuelles responsives Design",
      "Navigation und eigene Kontaktseite mit kurzem Formular",
      "Grundlegende SEO pro Seite und interne Verlinkung",
      "Eine gebündelte Korrekturrunde, Funktionsprüfung und Veröffentlichung",
    ],
    inquiry: inquiries.firmenwebsite,
    href: "/webdesign#firmenwebsite",
  },
  {
    id: "business",
    name: "Business-Website",
    priceLabel: "Preis auf Anfrage",
    pages: "Mehr als 5 Inhaltsseiten",
    result:
      "Für mehr Seiten oder zusätzliche Anforderungen. Du beschreibst kurz die gewünschten Seiten und Funktionen und bekommst eine erste Preiseinschätzung per E-Mail.",
    includes: [
      "Weitere Leistungs- oder Standortseiten nach Vereinbarung",
      "Selbst pflegbarer Projektbereich nach Vereinbarung",
      "Bewerbungsformular nach Vereinbarung",
      "Buchungsanbindung nach Vereinbarung",
    ],
    inquiry: inquiries.business,
    href: "/webdesign#business",
  },
] as const;

export const websiteEntryPriceLabel = "ab 890\u00a0€";
export const firmenwebsitePriceLabel = "ab 1.340\u00a0€";
export const seoPriceLabel = "ab 329\u00a0€";

export const websitePriceFactors = [
  "Weitere Inhaltsseiten über den vereinbarten Umfang hinaus",
  "Zusätzliche Funktionen wie Bewerbung, Buchung oder ein selbst pflegbarer Projektbereich",
  "Aufwendigere Texte, fehlendes Bildmaterial oder besondere Designwünsche",
] as const;

export const relaunchOffer = {
  name: "Website-Redesign bzw. Relaunch",
  priceLabel: "Firmenwebsite ab 1.340\u00a0€",
  priceNote:
    "Einstieg bei vergleichbarem Umfang wie die Firmenwebsite. Es gibt keinen separaten pauschalen Aufpreis für den Relaunch.",
  result:
    "Ich prüfe vorhandene Inhalte, Seitenadressen und Funktionen. Je nach Projekt übernehme ich Inhalte, gestalte Seiten neu und richte nötige Weiterleitungen ein.",
  includes: [
    "Prüfung der bestehenden Website, Inhalte und Seitenadressen",
    "Übernahme brauchbarer Inhalte, soweit sie zum neuen Auftritt passen",
    "Neue Gestaltung der vereinbarten Seiten",
    "Nötige Weiterleitungen für geänderte Adressen",
  ],
  extraNote:
    "Zusätzliche Migration, viele Weiterleitungen oder der Nachbau von Funktionen kalkuliere ich nach Sichtung. Schick in der Anfrage bitte den Link zur bestehenden Seite.",
  inquiry: inquiries.relaunch,
  href: "/website-relaunch",
  packagesHref: "/webdesign#pakete",
} as const;

export const seoOffer = {
  name: "SEO-Optimierung",
  priceLabel: seoPriceLabel,
  priceNote:
    "Der Einstieg umfasst die Prüfung und konkrete Überarbeitung einer bestehenden Leistungsseite.",
  result:
    "Sie erhalten eine überarbeitete Leistungsseite und eine kurze Zusammenfassung der umgesetzten Änderungen.",
  includes: [
    "Prüfung einer bestehenden Leistungsseite",
    "Je nach Befund: Seitentitel, Meta-Beschreibung, Überschriften, Inhalte und interne Links",
    "Ergänzung relevanter Kundenfragen, Einsatzgebiete oder echter Projektbeispiele, wenn passende Informationen vorliegen",
    "Kurze Zusammenfassung der umgesetzten Änderungen",
  ],
  googleNote:
    "Google und KI-Suchen lesen Seitentitel, Überschriften und den eigentlichen Seitentext. Wenn eine Leistungsseite klar sagt, welche Leistung Sie anbieten, für wen und in welchem Gebiet, können Suchsysteme und Besucher sie besser einordnen. Eine bestimmte Platzierung oder Empfehlung lässt sich daraus nicht ableiten.",
  extraNote:
    "Weitere Seiten, technische Sonderfälle oder eine umfangreichere Betreuung kalkuliere ich nach Sichtung. Dafür nenne ich hier keinen Pauschalpreis.",
  inquiry: inquiries.seo,
  href: "/lokale-seo",
  optimizeHref: "/website-optimierung",
} as const;

export const compactOffers = [
  {
    id: "landingpage",
    name: websitePackages[0].name,
    priceLabel: websitePackages[0].priceLabel,
    result: websitePackages[0].result,
    href: "/landingpage-erstellen-lassen",
    linkLabel: "Landingpage ansehen",
  },
  {
    id: "firmenwebsite",
    name: websitePackages[1].name,
    priceLabel: websitePackages[1].priceLabel,
    result: websitePackages[1].result,
    href: "/webdesign#firmenwebsite",
    linkLabel: "Firmenwebsite ansehen",
  },
  {
    id: "business",
    name: websitePackages[2].name,
    priceLabel: websitePackages[2].priceLabel,
    result: "Mehr als fünf Inhaltsseiten oder zusätzliche Funktionen nach Vereinbarung.",
    href: "/webdesign#business",
    linkLabel: "Business-Website ansehen",
  },
  {
    id: "relaunch",
    name: "Website-Relaunch",
    priceLabel: relaunchOffer.priceLabel,
    result:
      "Bestehende Website überarbeiten. Einstieg bei vergleichbarem Umfang wie die Firmenwebsite.",
    href: "/website-relaunch",
    linkLabel: "Relaunch ansehen",
  },
  {
    id: "seo",
    name: seoOffer.name,
    priceLabel: seoOffer.priceLabel,
    result: seoOffer.result,
    href: "/website-optimierung",
    linkLabel: "SEO-Optimierung ansehen",
  },
] as const;

export function getWebsitePackage(id: WebsitePackageId) {
  const found = websitePackages.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unbekanntes Website-Paket: ${id}`);
  }
  return found;
}

export type WebsitePackageCell = boolean | string;

export const websitePackageComparison = [
  {
    label: "Seitenumfang",
    values: {
      landingpage: "1 Seite",
      firmenwebsite: "Bis zu 5 Inhaltsseiten",
      business: "Mehr als 5 Inhaltsseiten",
    },
  },
  {
    label: "Geeignet für",
    values: {
      landingpage: "Ein Angebot oder eine Leistung",
      firmenwebsite: "Neue Website oder Relaunch mit vergleichbarem Umfang",
      business: "Mehr Seiten oder besondere Anforderungen",
    },
  },
  {
    label: "Texte auf Basis deiner Angaben",
    values: {
      landingpage: true,
      firmenwebsite: true,
      business: true,
    },
  },
  {
    label: "Individuelles responsives Design",
    values: {
      landingpage: true,
      firmenwebsite: true,
      business: true,
    },
  },
  {
    label: "Kontakt",
    values: {
      landingpage: "Telefon und E-Mail",
      firmenwebsite: "Kurzes Formular",
      business: "Nach Bedarf",
    },
  },
  {
    label: "SEO-Grundlagen",
    values: {
      landingpage: "Seitentitel und Meta-Beschreibung",
      firmenwebsite: "Pro Seite",
      business: "Pro Seite",
    },
  },
  {
    label: "Veröffentlichung",
    values: {
      landingpage: true,
      firmenwebsite: true,
      business: true,
    },
  },
  {
    label: "Gebündelte Korrekturrunde",
    values: {
      landingpage: true,
      firmenwebsite: true,
      business: "Nach Vereinbarung",
    },
  },
  {
    label: "Weitere Leistungs- und Standortseiten",
    values: {
      landingpage: false,
      firmenwebsite: false,
      business: true,
    },
  },
  {
    label: "Selbst pflegbarer Projektbereich",
    values: {
      landingpage: false,
      firmenwebsite: false,
      business: "Nach Bedarf",
    },
  },
  {
    label: "Buchungsanbindung",
    values: {
      landingpage: false,
      firmenwebsite: false,
      business: "Nach Bedarf",
    },
  },
  {
    label: "Preisfindung",
    values: {
      landingpage: "Paketpreis",
      firmenwebsite: "Paketpreis",
      business: "Erste Einschätzung nach Anfrage",
    },
  },
] as const satisfies readonly {
  label: string;
  values: Record<WebsitePackageId, WebsitePackageCell>;
}[];

export type SeoPackageId = "seo-start" | "seo-basis" | "seo-plus";

export type SeoPackage = {
  id: SeoPackageId;
  name: string;
  priceLabel: string;
  priceSuffix?: string;
  description: string;
  features: readonly string[];
  footnote?: string;
  featured?: boolean;
  featuredBadge?: string;
  contractBadge?: string;
  inquiry: OfferInquiry;
  ctaLabel: string;
};

export const seoPackages: readonly SeoPackage[] = [
  {
    id: "seo-start",
    name: "SEO Start",
    priceLabel: "ab 490\u00a0€",
    priceSuffix: "Einmalige Optimierung",
    description:
      "Für Unternehmen, die eine solide Grundlage für ihre lokale Sichtbarkeit schaffen möchten.",
    features: [
      "Website-Analyse",
      "Lokale Keyword-Recherche",
      "Technische SEO-Prüfung",
      "Meta-Titel & Beschreibungen",
      "Überschriftenstruktur",
      "Interne Verlinkung",
      "Strukturierte Daten",
      "Google Unternehmensprofil",
      "Search Console einrichten/prüfen",
      "Abschlusskontrolle",
    ],
    footnote:
      "Preisgrundlage: bis zu fünf bestehende Inhaltsseiten und ein Standort. Umfangreiche technische Anpassungen und zusätzliche Seiten werden nach Aufwand angeboten.",
    inquiry: inquiries.seoStart,
    ctaLabel: "SEO Start anfragen",
  },
  {
    id: "seo-basis",
    name: "SEO Basis",
    priceLabel: "99\u00a0€ / Monat",
    contractBadge: "Mindestlaufzeit 3 Monate",
    description:
      "Für Unternehmen, die ihre Sichtbarkeit regelmäßig überwachen und Veränderungen frühzeitig erkennen möchten.",
    features: [
      "Monatliche Console-Auswertung",
      "Entwicklung Suchanfragen",
      "Technische SEO-Kontrolle",
      "Google-Profil kontrollieren",
      "Monatlicher Kurzbericht",
      "Handlungsempfehlungen",
    ],
    footnote:
      "Monitoring und Auswertung – größere Umsetzungen separat. Mindestlaufzeit 3 Monate, danach monatlich kündbar.",
    inquiry: inquiries.seoBasis,
    ctaLabel: "SEO Basis anfragen",
  },
  {
    id: "seo-plus",
    name: "SEO Plus",
    priceLabel: "179\u00a0€ / Monat",
    contractBadge: "Mindestlaufzeit 3 Monate",
    description:
      "Für Unternehmen, die ihre bestehende Website kontinuierlich weiterentwickeln möchten.",
    features: [
      "Alles aus SEO Basis",
      "Inhalte optimieren",
      "Meta-Titel & Beschreibungen",
      "Interne Verlinkung verbessern",
      "Google-Profil pflegen",
      "1 Google-Beitrag / Monat",
      "Wettbewerbsbeobachtung",
      "Optimierungsbericht",
    ],
    footnote:
      "Aktive Optimierung im Rahmen von bis zu 2 Stunden/Monat inkl. Monitoring. Mindestlaufzeit 3 Monate, danach monatlich kündbar.",
    featured: true,
    featuredBadge: "Für kontinuierliche Optimierung",
    inquiry: inquiries.seoPlus,
    ctaLabel: "SEO Plus anfragen",
  },
] as const;

export const seoPackageNotes = [
  "Für die laufende Betreuung sollte eine geeignete SEO-Grundlage vorhanden sein. Bereits optimierte Websites können nach einer kurzen Prüfung direkt in die monatliche Betreuung übernommen werden.",
  "Neue Landingpages, umfangreiche technische Anpassungen, ausführliche Ratgeberartikel und Werbekampagnen sind nicht Bestandteil der monatlichen Pakete. Zusatzleistungen erfolgen ausschließlich nach vorheriger Abstimmung für 75 € pro Stunde.",
  "Eine bestimmte Platzierung bei Google lässt sich aus den genannten Leistungen nicht ableiten. Suchmaschinenoptimierung ist ein langfristiger Prozess – Ergebnisse können je nach Wettbewerb und Ausgangslage variieren.",
] as const;

export const websitePackageNotes = [
  "Bei Landingpage und Firmenwebsite ist eine gebündelte Korrekturrunde enthalten. Jede Website ist von Anfang an für Smartphone, Tablet und Desktop gebaut. SEO-Grundlagen wie Seitentitel, Meta-Beschreibung und eine klare Seitenstruktur gehören dazu. Eine bestimmte Platzierung bei Google lässt sich daraus nicht ableiten.",
  "Ein Relaunch nutzt dieselben Pakete. Bei vergleichbarem Umfang startet die Firmenwebsite ab 1.340 €. Zusätzliche Migration, Weiterleitungen oder nachzubauende Funktionen kalkuliere ich nach Sichtung der bestehenden Website. Hosting und laufende Wartung biete ich separat an.",
] as const;
