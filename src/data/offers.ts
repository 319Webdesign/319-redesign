/**
 * Zentrale Angebots-, Preis- und Anfragedaten.
 * Paketnamen, Beträge und Leistungsmerkmale nur hier pflegen.
 */

export const inquiryEmail = "maik.schmidt@319webdesign.de";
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
    "Anfrage zur SEO-Optimierung",
    "Hallo Maik,\n\nich möchte eine bestehende Leistungsseite überarbeiten lassen.\n\nLink zur bestehenden Website:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte eine bestehende Leistungsseite überarbeiten lassen. Link zur bestehenden Website:",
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
  digital: inquiry(
    "Anfrage zu digitalen Lösungen",
    "Hallo Maik,\n\nich interessiere mich für eine digitale Lösung.\n\nMein Vorhaben:\n",
    "Hallo Maik, ich interessiere mich für eine digitale Lösung.",
  ),
  seoDarmstadt: inquiry(
    "Anfrage zur SEO-Optimierung in Darmstadt",
    "Hallo Maik,\n\nich möchte eine bestehende Leistungsseite überarbeiten lassen.\n\nLink zur bestehenden Website:\n\nMein Vorhaben:\n",
    "Hallo Maik, ich möchte eine bestehende Leistungsseite in Darmstadt überarbeiten lassen. Link zur bestehenden Website:",
  ),
} as const;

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
    href: "/webdesign#landingpage",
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
    "Du bekommst eine überarbeitete Leistungsseite und eine kurze Zusammenfassung der umgesetzten Änderungen.",
  includes: [
    "Prüfung einer bestehenden Leistungsseite",
    "Je nach Befund: Seitentitel, Meta-Beschreibung, Überschriften, Inhalte und interne Links",
    "Ergänzung relevanter Kundenfragen, Einsatzgebiete oder echter Projektbeispiele, wenn passende Informationen vorliegen",
    "Kurze Zusammenfassung der umgesetzten Änderungen",
  ],
  googleNote:
    "Google und KI-Suchen lesen Seitentitel, Überschriften und den eigentlichen Seitentext. Wenn eine Leistungsseite klar sagt, welche Leistung du anbietest, für wen und in welchem Gebiet, können Suchsysteme und Besucher sie besser einordnen. Eine bestimmte Platzierung oder Empfehlung lässt sich daraus nicht ableiten.",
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
    href: "/webdesign#landingpage",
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

export const websitePackageNotes = [
  "Bei Landingpage und Firmenwebsite ist eine gebündelte Korrekturrunde enthalten. Jede Website ist von Anfang an für Smartphone, Tablet und Desktop gebaut. SEO-Grundlagen wie Seitentitel, Meta-Beschreibung und eine klare Seitenstruktur gehören dazu. Eine bestimmte Platzierung bei Google lässt sich daraus nicht ableiten.",
  "Ein Relaunch nutzt dieselben Pakete. Bei vergleichbarem Umfang startet die Firmenwebsite ab 1.340 €. Zusätzliche Migration, Weiterleitungen oder nachzubauende Funktionen kalkuliere ich nach Sichtung der bestehenden Website. Hosting und laufende Wartung biete ich separat an.",
] as const;
