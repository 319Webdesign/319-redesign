import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import { googleProfilPackages, mailtoHref } from "@/data/offers";

export const googleProfilMeta = {
  title: "Google Unternehmensprofil erstellen und optimieren lassen",
  description:
    "Google Unternehmensprofil einrichten ab 199 € einmalig oder laufende Profilpflege ab 59 € monatlich – für Handwerk, Gastronomie und regionale Unternehmen im Rhein-Main-Gebiet.",
  ogTitle: "Google Unternehmensprofil | 319Webdesign",
  ogDescription:
    "Einrichtung, Optimierung und Betreuung Ihres Google Unternehmensprofils – verständlich erklärt, ohne Ranking-Versprechen.",
  canonical: "/leistungen/google-unternehmensprofil",
} as const;

export const googleProfilPageHero = {
  eyebrow: "GOOGLE UNTERNEHMENSPROFIL",
  title: "Lokal sichtbar. Direkt erreichbar.",
  titleLines: ["Lokal sichtbar.", "Direkt erreichbar."],
  lead: "Ich erstelle und optimiere Ihr Google Unternehmensprofil, damit potenzielle Kunden Ihren Betrieb bei Google und Google Maps leichter entdecken und kontaktieren können.",
  priceHint: "Einrichtung und Optimierung für 199 € einmalig.",
  primaryCta: "Unternehmensprofil anfragen",
  primaryHref: contactLeistungOnly("seo", "google-unternehmensprofil"),
  secondaryCta: "Leistungen & Preise",
  secondaryHref: "#preise",
} as const;

export const googleProfilHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const googleProfilHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.65rem)] !leading-[1.08]";

export const googleProfilHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const googleProfilHeroSectionClassName = "overflow-visible";

export const googleProfilBenefits = {
  eyebrow: "REGIONAL GEFUNDEN WERDEN",
  title: "Der erste Eindruck entsteht oft schon bei Google.",
  lead: "Noch bevor Interessenten Ihre Website besuchen, können sie sich über Ihren Betrieb, Ihre Leistungen und Ihre Kundenbewertungen informieren.",
  items: [
    {
      title: "Regionale Sichtbarkeit",
      description:
        "Präsentieren Sie Ihren Betrieb dort, wo Menschen nach Dienstleistungen in ihrer Umgebung suchen.",
    },
    {
      title: "Direkte Kontaktmöglichkeiten",
      description:
        "Telefonnummer, Website und Wegbeschreibung sind für Interessenten schnell erreichbar.",
    },
    {
      title: "Vertrauen durch Bewertungen",
      description:
        "Echte Kundenbewertungen und aktuelle Informationen helfen potenziellen Kunden bei ihrer Entscheidung.",
    },
  ],
} as const;

export const googleProfilPreviewSection = {
  eyebrow: "IHR DIGITALER BRANCHENEINTRAG",
  title: "So präsentieren Sie Ihren Betrieb bei Google.",
  lead: "Die Beispielansicht zeigt typische Elemente eines vollständig gepflegten Unternehmensprofils – mit fiktiven Daten.",
  benefits: [
    "Vollständige Unternehmensinformationen",
    "Passende Unternehmenskategorien",
    "Aktuelle Öffnungszeiten",
    "Aussagekräftige Bilder",
    "Übersichtliche Leistungsdarstellung",
    "Einfache Kontaktaufnahme",
  ],
} as const;

export const googleProfilFeatures = {
  eyebrow: "MEINE LEISTUNGEN",
  title: "Ich kümmere mich um Ihren Google-Auftritt.",
  rows: [
    {
      id: "setup",
      title: "Einrichtung und Übernahme",
      description:
        "Ich unterstütze Sie bei der Einrichtung eines neuen Unternehmensprofils oder bei der Übernahme eines bestehenden Eintrags.",
      bullets: [
        "Bestehendes Profil prüfen",
        "Einrichtung eines neuen Profils",
        "Unterstützung bei der Inhaberschaft",
        "Unterstützung bei der Verifizierung",
      ] as const,
      variant: "gbp-setup",
      link: {
        href: "#preise",
        label: "Paket: Einrichtung & Optimierung",
      },
    },
    {
      id: "optimize",
      title: "Profiloptimierung",
      description:
        "Ich optimiere die vorhandenen Informationen und richte Ihr Profil auf Ihre tatsächlichen Leistungen und Einsatzgebiete aus.",
      bullets: [
        "Unternehmensbeschreibung",
        "Haupt- und Nebenkategorien",
        "Dienstleistungen",
        "Öffnungszeiten und Kontaktdaten",
        "Einzugsgebiete, sofern zulässig",
      ] as const,
      variant: "gbp-optimize",
      link: {
        href: "#preise",
        label: "Paket: Einrichtung & Optimierung",
      },
    },
    {
      id: "media",
      title: "Bilder und Beiträge",
      description:
        "Aktuelle Bilder und Beiträge geben Interessenten einen Einblick in Ihren Betrieb und Ihre Arbeit.",
      bullets: [
        "Bereitgestellte Unternehmensbilder einpflegen",
        "Leistungen präsentieren",
        "Neuigkeiten veröffentlichen",
        "Saisonale Informationen aktualisieren",
      ] as const,
      variant: "gbp-media",
      link: {
        href: "#preise",
        label: "Paket: Laufende Profilpflege",
      },
    },
    {
      id: "reviews",
      title: "Bewertungen und Auswertung",
      description:
        "Ich behalte neue Bewertungen und die Entwicklung Ihres Unternehmensprofils im Blick.",
      bullets: [
        "Neue Bewertungen überprüfen",
        "Bei Antworten unterstützen",
        "Verfügbare Profilkennzahlen auswerten",
        "Verbesserungsmöglichkeiten aufzeigen",
      ] as const,
      variant: "gbp-reviews",
      link: {
        href: "#preise",
        label: "Paket: Laufende Profilpflege",
      },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const googleProfilPricingSection = {
  id: "preise",
  eyebrow: "TRANSPARENTE PREISE",
  title: "Was kostet die Betreuung Ihres Google-Profils?",
  lead: "Sie entscheiden, ob Sie eine einmalige Optimierung oder eine regelmäßige Betreuung wünschen.",
} as const;

export const googleProfilSetupPackageContent = {
  description:
    "Für Unternehmen, die ihren Google-Auftritt professionell einrichten oder überarbeiten lassen möchten.",
  features: [
    "Prüfung des bestehenden Unternehmensprofils",
    "Einrichtung eines neuen Profils bei Bedarf",
    "Unterstützung bei der Verifizierung",
    "Optimierung der Unternehmensbeschreibung",
    "Auswahl passender Kategorien",
    "Einpflege der Leistungen",
    "Öffnungszeiten und Kontaktdaten",
    "Einpflege bereitgestellter Bilder",
    "Abschlusskontrolle",
  ] as const,
  footnote:
    "Preisgrundlage: Ein Unternehmensprofil und ein Standort. Reguläre Einrichtung ohne aufwendige Konflikt- oder Wiederherstellungsverfahren.",
} as const;

export const googleProfilCarePackageContent = {
  description:
    "Für Unternehmen, die ihren Google-Auftritt regelmäßig aktuell halten möchten.",
  features: [
    "Monatliche Profilkontrolle",
    "Aktualisierung von Öffnungszeiten",
    "Pflege der Unternehmensinformationen",
    "Einpflege bereitgestellter Bilder",
    "Ein Google-Beitrag pro Monat",
    "Überprüfung neuer Bewertungen",
    "Monatliche Kurzauswertung",
  ] as const,
  contractNote:
    "Mindestlaufzeit drei Monate. Anschließend monatlich kündbar. Voraussetzung: bestehendes, zugängliches Unternehmensprofil.",
} as const;

export const googleProfilReportSection = {
  eyebrow: "TRANSPARENTE BETREUUNG",
  title: "Wie entdecken Kunden Ihren Betrieb?",
  lead: "Mit der monatlichen Profilpflege erhalten Sie eine kompakte Übersicht über die verfügbaren Interaktionen mit Ihrem Unternehmensprofil.",
  bullets: [
    "Website-Klicks",
    "Anruf-Klicks",
    "Routenanfragen",
    "Profilaufrufe",
    "Neue Bewertungen",
  ],
  disclaimer:
    "Musterbericht mit Beispieldaten – abhängig von den in Google bereitgestellten Kennzahlen.",
} as const;

export const googleProfilSeoCrossSell = {
  title: "Noch mehr Möglichkeiten für Ihre lokale Sichtbarkeit.",
  lead: "Ein gepflegtes Google Unternehmensprofil und eine regional optimierte Website ergänzen sich. Mit meiner lokalen SEO-Betreuung können wir beide Bereiche gemeinsam weiterentwickeln.",
  note: "Bei bereits gebuchten SEO-Paketen berücksichtige ich den vorhandenen Leistungsumfang, damit sich Leistungen nicht doppeln.",
  packages: [
    { name: "SEO Start", price: "ab 490 € einmalig" },
    { name: "SEO Basis", price: "99 € monatlich" },
    { name: "SEO Plus", price: "179 € monatlich" },
  ] as const,
  ctaLabel: "Lokale SEO entdecken",
  ctaHref: "/lokale-seo",
} as const;

export const googleProfilProcessContent = {
  eyebrow: "Ablauf",
  title: "In drei Schritten zum gepflegten Unternehmensprofil.",
  lead: "",
  steps: [
    {
      title: "Bestandsaufnahme",
      description:
        "Wir prüfen gemeinsam, ob bereits ein Profil vorhanden ist und welche Zugriffsrechte bestehen.",
    },
    {
      title: "Einrichtung und Optimierung",
      description:
        "Ich ergänze und optimiere die vereinbarten Unternehmensinformationen und unterstütze Sie bei notwendigen Verifizierungsschritten.",
    },
    {
      title: "Übergabe oder Betreuung",
      description:
        "Sie behalten die Inhaberschaft und entscheiden, ob Sie Ihr Profil selbst weiterführen oder die laufende Betreuung nutzen möchten.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const googleProfilProcessCta = {
  label: "Erstgespräch vereinbaren",
  href: contactLeistungOnly("seo", "google-unternehmensprofil"),
} as const;

export const googleProfilFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zum Google Unternehmensprofil.",
} as const;

export const googleProfilFaqTitleClassName =
  "max-w-none text-balance sm:max-w-none lg:max-w-none lg:text-[clamp(1.75rem,2.2vw,2.35rem)]";

export const googleProfilPageFaq: FaqItem[] = [
  {
    question: "Ist ein Google Unternehmensprofil kostenlos?",
    answer:
      "Ja. Das Anlegen und Führen eines Unternehmensprofils bei Google ist für Unternehmen grundsätzlich kostenlos. Meine Preise beziehen sich auf Beratung, Einrichtung, Optimierung und die laufende Pflege.",
  },
  {
    question: "Was kostet die professionelle Einrichtung?",
    answer:
      "Die einmalige Einrichtung und Optimierung beginnt bei 199 € für ein Profil mit einem Standort im beschriebenen Standardumfang. Den genauen Umfang klären wir vor Projektstart.",
    links: [{ label: "Preise", href: "#preise" }],
  },
  {
    question: "Können Sie ein bestehendes Profil übernehmen?",
    answer:
      "Ja. Ich prüfe den bestehenden Eintrag, Inhaberschaft und Datenqualität. Für Änderungen sind die passenden Zugriffsrechte in Google Business Profile erforderlich.",
  },
  {
    question: "Wie funktioniert die Verifizierung?",
    answer:
      "Google bestätigt die Inhaberschaft – etwa per Postkarte, Telefon oder anderen angebotenen Wegen. Ich unterstütze Sie bei den Schritten, kann aber keine sofortige oder garantierte Freischaltung zusichern.",
  },
  {
    question: "Was passiert, wenn ich keinen Zugriff mehr habe?",
    answer:
      "Dann klären wir zuerst die Inhaberschaft über die offiziellen Wiederherstellungswege von Google. Aufwendige Konfliktfälle sind nicht im Standardpreis enthalten und werden separat besprochen.",
  },
  {
    question: "Kann ich mein Profil weiterhin selbst bearbeiten?",
    answer:
      "Ja. Sie bleiben Inhaber des Profils. Bei der laufenden Betreuung arbeite ich mit den von Ihnen freigegebenen Zugriffsrechten – nicht mit privaten Passwörtern per E-Mail.",
  },
  {
    question: "Kann ich negative Google-Bewertungen löschen lassen?",
    answer:
      "Echte Kundenbewertungen können nicht beliebig entfernt werden. Bewertungen, die gegen die Google-Richtlinien verstoßen, können unter Umständen gemeldet werden. Gekaufte Bewertungen biete ich nicht an.",
  },
  {
    question: "Was beinhaltet die monatliche Betreuung?",
    answer:
      "Regelmäßige Kontrolle, Pflege der Angaben, ein Beitrag pro Monat, Bilder nach Ihrer Lieferung, Blick auf neue Bewertungen und eine kompakte Auswertung – im Paket Profilpflege für 59 € monatlich.",
    links: [{ label: "Profilpflege", href: "#profilpflege" }],
  },
  {
    question: "Wie lange beträgt die Vertragslaufzeit?",
    answer:
      "Die laufende Profilpflege hat eine Mindestlaufzeit von drei Monaten und ist danach monatlich kündbar. Die einmalige Einrichtung ist ein Einzelauftrag ohne Abo.",
  },
  {
    question: "Was ist der Unterschied zwischen einem Unternehmensprofil und lokaler SEO?",
    answer:
      "Das Unternehmensprofil ist Ihr Eintrag bei Google Maps und in der lokalen Suche. Lokale SEO umfasst zusätzlich Ihre Website, Inhalte und technische Maßnahmen. Beides ergänzt sich.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
];

export const googleProfilContact = {
  title: "Wie präsentiert sich Ihr Betrieb bei Google?",
  lead: "Lassen Sie uns gemeinsam prüfen, welche Möglichkeiten Ihr Google Unternehmensprofil bietet.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("seo", "google-unternehmensprofil"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Ohne Ranking-Versprechen",
} as const;

export const googleProfilContextLinks = {
  title: "Passende Leistungen und Themen",
  links: [
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "SEO Darmstadt", href: "/seo-darmstadt" },
    { label: "Webdesign", href: "/webdesign" },
    { label: "Betreuung und Wartung", href: "/betreuung" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const googleProfilPackagesRef = googleProfilPackages;
export const googleProfilSetupMailto = mailtoHref(googleProfilPackages.setup.inquiry);
export const googleProfilCareMailto = mailtoHref(googleProfilPackages.care.inquiry);