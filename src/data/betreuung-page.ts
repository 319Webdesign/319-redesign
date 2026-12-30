import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactBetreuungPaket, contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import { inquiries, mailtoHref, maintenancePackages } from "@/data/offers";

export const betreuungMeta = {
  title: "Website-Betreuung und Wartung für Unternehmen",
  description:
    "Persönliche Website-Betreuung ab 89 € monatlich: planbare Änderungszeit, technische Regelkontrolle und direkter Ansprechpartner für Handwerk und KMU.",
  ogTitle: "Website-Betreuung und Wartung | 319Webdesign",
  ogDescription:
    "Business ab 89 €/Monat (45 Min. Änderungszeit) oder Premium ab 149 €/Monat (90 Min.). Einzelaufträge ab 85 €/Stunde.",
  canonical: "/betreuung",
} as const;

export const betreuungPageHero = {
  eyebrow: "WEBSITE-BETREUUNG & WARTUNG",
  title: "Sie kümmern sich um Ihr Unternehmen. Ich mich um Ihre Website.",
  titleLines: [
    "Sie kümmern sich um Ihr",
    "Unternehmen. Ich mich um",
    "Ihre Website.",
  ],
  lead: "Von kleinen Inhaltsänderungen bis zur regelmäßigen technischen Kontrolle – ich betreue Ihre Website persönlich und zu planbaren monatlichen Kosten.",
  priceHint: "Persönliche Website-Betreuung ab 89 € monatlich.",
  primaryCta: "Betreuung anfragen",
  primaryHref: contactLeistungOnly("betreuung", "betreuung"),
  secondaryCta: "Pakete vergleichen",
  secondaryHref: "#preise",
} as const;

export const betreuungHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const betreuungHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.125rem,3.1vw,3.5rem)] !leading-[1.1] [&_span]:text-pretty";

export const betreuungHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const betreuungHeroGridClassName =
  "lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-8 xl:gap-10";

export const betreuungHeroAsideClassName =
  "lg:flex lg:items-center lg:justify-center lg:overflow-visible lg:py-2";

export const betreuungHeroSectionClassName = "overflow-visible";

export const betreuungFaqTitleClassName =
  "max-w-none text-balance sm:max-w-none lg:max-w-none lg:text-[clamp(1.75rem,2.2vw,2.35rem)]";

export const betreuungProblems = {
  eyebrow: "KENNEN SIE DAS?",
  title: "Die Website ist online. Und wer kümmert sich jetzt darum?",
  items: [
    {
      title: "Änderungen bleiben liegen",
      description:
        "Neue Leistungen, geänderte Öffnungszeiten oder aktuelle Informationen schaffen es nicht rechtzeitig auf Ihre Website.",
    },
    {
      title: "Keine Zeit für technische Aufgaben",
      description:
        "Im Tagesgeschäft bleibt wenig Zeit, sich mit technischen Fragen und der Pflege Ihrer Website zu beschäftigen.",
    },
    {
      title: "Kein fester Ansprechpartner",
      description:
        "Für jede kleine Änderung müssen Sie erneut jemanden suchen, der sich mit Ihrer Website beschäftigt.",
    },
  ],
} as const;

export const betreuungFeatures = {
  eyebrow: "PERSÖNLICHE BETREUUNG",
  title: "Darum kümmere ich mich für Sie.",
  rows: [
    {
      id: "inhalt",
      title: "Ihre Website bleibt aktuell.",
      description:
        "Preise, Leistungen, Mitarbeiterprofile und saisonale Hinweise gehören auf Ihre Website – ohne dass Sie sich um Technik kümmern müssen.",
      bullets: [
        "Texte und Bilder austauschen",
        "Öffnungszeiten aktualisieren",
        "Urlaubshinweise veröffentlichen",
      ] as const,
      variant: "betreuung-hours",
    },
    {
      id: "technik",
      title: "Technische Auffälligkeiten frühzeitig erkennen.",
      description:
        "Regelmäßige Kurzprüfungen nach Vereinbarung – ohne permanente Überwachung, garantierte Verfügbarkeit oder automatische Backups zu versprechen.",
      bullets: [
        "Regelmäßige Funktionskontrolle",
        "Überprüfung wichtiger Seiten",
        "Kontrolle der Kontaktmöglichkeiten",
      ] as const,
      variant: "betreuung-checklist",
    },
    {
      id: "produkte",
      title: "Kleine Änderungen unkompliziert erledigen lassen.",
      description:
        "Bestehende Produkte, Aktionen und Seiteninhalte lassen sich anpassen, wenn sich Ihr Angebot verändert.",
      bullets: [
        "Bestehende Produkte aktualisieren",
        "Produktbilder austauschen",
        "Aktionshinweise einbauen",
      ] as const,
      image: {
        src: "/portfolio/desktop/da-sound.webp",
        alt: "Produktübersicht auf der Website von Da-Sound (Beispielprojekt)",
        width: 1920,
        height: 1200,
        tall: true,
        objectPosition: "center top",
      },
    },
    {
      id: "support",
      title: "Ein Ansprechpartner, der Ihre Website kennt.",
      description:
        "Sie müssen Ihre Website und Ihre Anforderungen nicht bei jeder Änderung neu erklären. Sie wenden sich direkt an mich und ich kümmere mich um die vereinbarten Anpassungen.",
      bullets: [
        "Direkter Draht per E-Mail oder WhatsApp",
        "Aufwand wird dokumentiert",
        "Transparentes Zeitkontingent",
      ] as const,
      variant: "betreuung-support",
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const betreuungPricingSection = {
  id: "preise",
  eyebrow: "PAKETE & PREISE",
  title: "Welche Betreuung passt zu Ihrem Unternehmen?",
  lead: "Wählen Sie das passende monatliche Zeitkontingent für Ihre Website. Sie wissen jederzeit, welche Leistungen enthalten sind.",
} as const;

export const betreuungMaintenanceCards = [
  {
    id: maintenancePackages.business.id,
    name: maintenancePackages.business.name,
    priceLabel: maintenancePackages.business.priceLabel,
    minutesPerMonth: maintenancePackages.business.minutesPerMonth,
    description:
      "Für Unternehmen, die regelmäßig kleinere Änderungen an ihrer Website benötigen.",
    features: [
      "Regelmäßige technische Kontrolle",
      "Text- und Bildänderungen",
      "Produktanpassungen",
      "Öffnungs- und Urlaubsinformationen",
      "Kleinere Designänderungen",
      "Monatlicher Kurzbericht",
      "Persönlicher Ansprechpartner",
    ] as const,
    extraLabel: "Zusätzlicher Aufwand: 75 € pro Stunde",
    contractLabel: "Mindestlaufzeit drei Monate. Anschließend monatlich kündbar.",
    inquiry: inquiries.betreuungBusiness,
    ctaLabel: "Business-Betreuung anfragen",
    featured: false,
  },
  {
    id: maintenancePackages.premium.id,
    name: maintenancePackages.premium.name,
    priceLabel: maintenancePackages.premium.priceLabel,
    minutesPerMonth: maintenancePackages.premium.minutesPerMonth,
    description:
      "Für Unternehmen mit häufigerem Änderungsbedarf und dem Wunsch nach priorisierter Bearbeitung.",
    features: [
      "Alle Leistungen aus Business",
      "Doppeltes monatliches Änderungskontingent",
      "Priorisierte Bearbeitung",
      "Regelmäßige technische Kontrolle",
      "Monatlicher Kurzbericht",
      "Persönlicher Ansprechpartner",
    ] as const,
    extraLabel: "Zusätzlicher Aufwand: 75 € pro Stunde",
    contractLabel: "Mindestlaufzeit drei Monate. Anschließend monatlich kündbar.",
    inquiry: inquiries.betreuungPremium,
    ctaLabel: "Premium-Betreuung anfragen",
    featured: true,
  },
] as const;

export const betreuungAdHocOffer = {
  title: "Nur gelegentlich Unterstützung benötigt?",
  lead: "Auch ohne monatliche Betreuung können Sie mich für einzelne Änderungen oder technische Anpassungen beauftragen. Keine monatliche Vertragsbindung – Abrechnung nach tatsächlichem Aufwand im 5-Minuten-Takt und nach vorheriger Aufwandsabstimmung.",
  priceLabel: maintenancePackages.adHocHourLabel,
  inquiry: inquiries.betreuungEinzel,
  ctaLabel: "Einzelauftrag anfragen",
} as const;

/** Vier Kernpunkte unter den Preiskarten */
export const betreuungContractHighlights = [
  "3 Monate Mindestlaufzeit",
  "Anschließend monatlich kündbar",
  "Mehraufwand 75 €/Stunde",
  "Abrechnung im 5-Minuten-Takt",
] as const;

/** Weitere Vertragsbedingungen (kompakt) */
export const betreuungContractDetails = [
  "Die Änderungszeit gilt jeweils pro Monat. Nicht genutzte Minuten verfallen zum Monatsende.",
  "Zusätzliche Arbeiten erfolgen ausschließlich nach vorheriger Abstimmung.",
  "Technische Regelkontrollen und Kurzberichte werden nicht vom Änderungszeitkontingent abgezogen.",
  "Hosting, Domains und externe Lizenzkosten werden separat vereinbart.",
] as const;

export const betreuungExamplesSection = {
  eyebrow: "AUS DEM ALLTAG",
  title: "Wofür können Sie Ihre Betreuungszeit nutzen?",
  note:
    "Der tatsächliche Zeitaufwand hängt vom Umfang der gewünschten Änderung und der eingesetzten Technik ab.",
  items: [
    { title: "Urlaubsankündigung veröffentlichen" },
    { title: "Öffnungszeiten ändern" },
    { title: "Neue Mitarbeiter vorstellen" },
    { title: "Produktinformationen aktualisieren" },
    { title: "Bilder und Texte austauschen" },
    { title: "Aktionsbanner einrichten" },
  ],
} as const;

export const betreuungReportSection = {
  eyebrow: "TRANSPARENTE BETREUUNG",
  title: "Immer im Blick, was erledigt wurde.",
  lead: "Sie erhalten monatlich einen kurzen Überblick über die durchgeführten Arbeiten und die Nutzung Ihres Zeitkontingents.",
} as const;

export const betreuungProcessContent = {
  eyebrow: "Ablauf",
  title: "So einfach funktioniert die Betreuung.",
  lead: "",
  steps: [
    {
      title: "Kennenlernen und Bestandsaufnahme",
      description:
        "Wir besprechen Ihre Website, die eingesetzte Technik und Ihren regelmäßigen Änderungsbedarf.",
    },
    {
      title: "Paket auswählen",
      description:
        "Gemeinsam legen wir fest, welches Zeitkontingent zu Ihrem Unternehmen passt.",
    },
    {
      title: "Änderungen beauftragen",
      description:
        "Sie senden mir Ihre Änderungswünsche per E-Mail oder WhatsApp. Ich kümmere mich um die Umsetzung und dokumentiere den Aufwand.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const betreuungProcessCta = {
  label: "Betreuung anfragen",
  href: contactLeistungOnly("betreuung", "betreuung"),
} as const;

export const betreuungExcludedSection = {
  title: "Was wird separat angeboten?",
  items: [
    "Erstellung neuer Unterseiten",
    "Umfangreiche Neugestaltungen",
    "Neue Funktionen und Schnittstellen",
    "Größere Shop-Erweiterungen",
    "Umfangreiche technische Fehlerbehebungen",
    "Suchmaschinenoptimierung",
    "Werbekampagnen",
    "Kostenpflichtige Drittanbieter-Lizenzen",
  ] as const,
  links: [
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Digitale Lösungen", href: "/digitale-loesungen" },
    { label: "Webdesign", href: "/webdesign" },
  ] as const,
} as const;

export const betreuungFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zur Website-Betreuung.",
} as const;

export const betreuungPageFaq: FaqItem[] = [
  {
    question: "Was kostet die Website-Betreuung?",
    answer:
      "Business kostet 89 € monatlich mit 45 Minuten Änderungszeit, Premium 149 € monatlich mit 90 Minuten. Einzelne Änderungen ohne Vertrag sind ab 85 € pro Stunde möglich. Technische Regelkontrollen und der monatliche Kurzbericht werden nicht vom Änderungskontingent abgezogen.",
  },
  {
    question: "Welche Änderungen sind enthalten?",
    answer:
      "Text- und Bildanpassungen, Öffnungs- und Urlaubsinformationen, kleinere Designänderungen sowie Produkt- oder Leistungsaktualisierungen im bestehenden Aufbau. Neue Unterseiten, umfangreiche Neugestaltungen oder größere Funktionen sind separate Leistungen.",
  },
  {
    question: "Was passiert mit ungenutzten Minuten?",
    answer:
      "Das Kontingent gilt jeweils pro Monat. Nicht genutzte Minuten verfallen zum Monatsende und werden nicht übertragen.",
  },
  {
    question: "Was passiert bei zusätzlichem Aufwand?",
    answer:
      "Ist das monatliche Kontingent erreicht, stimmen wir vor weiteren Arbeiten ab, ob wir warten oder Zusatzleistungen zum Stundensatz von 75 € beauftragen (Abrechnung im 5-Minuten-Takt). Änderungswünsche senden Sie per E-Mail oder WhatsApp.",
  },
  {
    question: "Wie schnell werden Änderungen umgesetzt?",
    answer:
      "Die Bearbeitung hängt von Umfang, laufenden Aufträgen und Ihrem Paket ab (Premium mit priorisierter Bearbeitung). Feste Reaktionszeiten garantiere ich nicht – Sie erhalten jedoch zeitnah Rückmeldung zum Stand.",
  },
  {
    question: "Betreuen Sie auch bestehende Websites?",
    answer:
      "Ja – auch wenn die Website nicht von 319Webdesign stammt. Nach technischer Prüfung klären wir System, Zugänge und Umfang; WordPress- und Next.js-Projekte betreue ich regelmäßig.",
  },
  {
    question: "Sind Hosting, Wartung und SEO enthalten?",
    answer:
      "Hosting, Domains und kostenpflichtige Lizenzen werden separat vereinbart. Laufende Suchmaschinenoptimierung ist eine eigene Leistung. Die Betreuung umfasst vereinbarte Inhaltspflege, technische Regelkontrollen und dokumentierte Änderungszeit – keine permanente Server-Überwachung oder Ranking-Garantien.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
  {
    question: "Wie lange beträgt die Vertragslaufzeit?",
    answer:
      "Business und Premium haben drei Monate Mindestlaufzeit, danach monatliche Kündigung. Einzelaufträge sind ohne monatlichen Vertrag möglich.",
  },
];

export const betreuungContact = {
  title: "Wer kümmert sich um Ihre Website?",
  lead: "Lassen Sie uns gemeinsam herausfinden, welche Betreuung zu Ihrer Website und Ihrem Unternehmen passt.",
  primaryLabel: "Betreuung anfragen",
  primaryHref: contactLeistungOnly("betreuung", "betreuung"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Transparente Zeitkontingente",
} as const;
