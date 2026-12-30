import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceAboutContent } from "@/components/service/ServiceAboutSection";
import { digitalSolutionPricing, inquiries, mailtoHref } from "@/data/offers";

export const digitaleOsScreenshotPath =
  "/images/digitale-loesungen/319webdesign-os.webp";

export const digitaleLoesungenMeta = {
  title: "Digitale Lösungen für Unternehmen",
  description:
    "Individuelle Webanwendungen, Automatisierungen und Schnittstellen ab 290 €: Formulare, Dashboards, Kundenportale und mehr – persönlich entwickelt von 319Webdesign für Handwerk und KMU.",
  ogTitle: "Digitale Lösungen für Unternehmen | 319Webdesign",
  ogDescription:
    "Geschäftsprozesse vereinfachen mit individuellen Formularen, Automatisierungen, APIs und Webanwendungen – transparente Einstiegspreise und persönliche Umsetzung.",
  canonical: "/digitale-loesungen",
} as const;

export const digitaleLoesungenPageHero = {
  eyebrow: "DIGITALE LÖSUNGEN FÜR UNTERNEHMEN",
  title: "Weniger Routine. Mehr Zeit für Ihr Geschäft.",
  titleLines: ["Weniger Routine.", "Mehr Zeit für Ihr Geschäft."],
  lead: "Ich entwickle individuelle Webanwendungen, Automatisierungen und digitale Werkzeuge, die Ihre täglichen Arbeitsabläufe vereinfachen.",
  priceHint: "Individuelle digitale Lösungen ab 290 €",
  primaryCta: "Projekt besprechen",
  primaryHref: contactLeistungOnly("digitale-loesungen", "digitale-loesungen"),
  secondaryCta: "Lösungen entdecken",
  secondaryHref: "#loesungen",
} as const;

export const digitaleHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const digitaleHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.65rem)] !leading-[1.08]";

export const digitaleHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const digitaleHeroSectionClassName = "overflow-visible";

export const digitaleChallenges = {
  eyebrow: "DIGITALISIERUNG IM ALLTAG",
  title: "Welche Aufgaben kosten Sie jeden Tag Zeit?",
  lead: "Viele Arbeitsabläufe lassen sich durch passende digitale Werkzeuge deutlich vereinfachen.",
  items: [
    {
      title: "Informationen an zu vielen Stellen",
      description:
        "Kundendaten, Aufgaben und Dokumente verteilen sich auf E-Mails, Excel-Tabellen und unterschiedliche Programme.",
    },
    {
      title: "Wiederkehrende Handarbeit",
      description:
        "Anfragen weiterleiten, Daten übertragen oder Erinnerungen verschicken – viele dieser Aufgaben wiederholen sich täglich.",
    },
    {
      title: "Fehlender Überblick",
      description:
        "Um herauszufinden, welche Projekte offen sind oder welche Anfragen noch bearbeitet werden müssen, suchen Sie an mehreren Stellen.",
    },
  ],
} as const;

export type DigitaleSolutionVisual =
  | "forms"
  | "automation"
  | "api"
  | "dashboard"
  | "portal"
  | "webapp";

export const digitaleSolutionsSection = {
  id: "loesungen",
  eyebrow: "MEINE LEISTUNGEN",
  title: "Digitale Lösungen für Ihren Arbeitsalltag.",
  items: [
    {
      id: "forms" as const,
      title: "Individuelle Formulare",
      description:
        "Erfassen Sie genau die Informationen, die Sie für die Bearbeitung einer Anfrage benötigen.",
      examples: ["Angebotsanfragen", "Preisrechner", "Bewerbungsformulare"] as const,
      visual: "forms" as DigitaleSolutionVisual,
    },
    {
      id: "automation" as const,
      title: "Automatisierungen",
      description:
        "Automatisieren Sie wiederkehrende Aufgaben und reduzieren Sie manuelle Arbeitsschritte.",
      examples: [
        "Automatische E-Mail-Benachrichtigungen",
        "Erstellung von Aufgaben",
        "Übertragung von Informationen",
      ] as const,
      visual: "automation" as DigitaleSolutionVisual,
    },
    {
      id: "api" as const,
      title: "API-Schnittstellen",
      description:
        "Verbinden Sie bestehende Programme miteinander, damit Informationen gezielt ausgetauscht werden können.",
      examples: [
        "Anbindung von Buchhaltungssoftware",
        "Synchronisierung von Kundendaten",
        "Verbindung von Website und Verwaltungssystem",
      ] as const,
      visual: "api" as DigitaleSolutionVisual,
    },
    {
      id: "dashboard" as const,
      title: "Individuelle Dashboards",
      description:
        "Behalten Sie wichtige Unternehmenskennzahlen und Entwicklungen an einem zentralen Ort im Blick.",
      examples: ["Projektübersichten", "Vertriebskennzahlen", "Website-Auswertungen"] as const,
      visual: "dashboard" as DigitaleSolutionVisual,
    },
    {
      id: "portal" as const,
      title: "Kundenportale",
      description:
        "Bieten Sie Ihren Kunden einen persönlichen Bereich für Informationen, Dokumente und Projektanfragen.",
      examples: [
        "Geschützter Kundenbereich",
        "Projektstatus",
        "Dokumentenbereitstellung",
      ] as const,
      visual: "portal" as DigitaleSolutionVisual,
    },
    {
      id: "webapp" as const,
      title: "Individuelle Webanwendungen",
      description:
        "Ich entwickle browserbasierte Anwendungen, die auf die Abläufe Ihres Unternehmens zugeschnitten sind.",
      examples: [
        "Interne Verwaltungssysteme",
        "Aufgaben- und Projektverwaltung",
        "Individuelle Geschäftsanwendungen",
      ] as const,
      visual: "webapp" as DigitaleSolutionVisual,
    },
  ],
} as const;

export const digitaleOsSection = {
  eyebrow: "EIGENES ENTWICKLUNGSPROJEKT",
  title: "Aus der eigenen Praxis entwickelt.",
  projectName: "319Webdesign OS",
  lead: "Für die Organisation meiner eigenen Kundenprojekte habe ich eine individuelle Webanwendung entwickelt. Sie verbindet Kundenverwaltung, Aufgaben, Projektplanung und weitere Geschäftsprozesse in einer zentralen Oberfläche.",
  features: [
    "Kundenverwaltung und digitale Kundenakten",
    "Aufgaben- und Projektmanagement",
    "Wochen- und Kapazitätsplanung",
    "Zeiterfassung über Clockify",
    "Gmail-Integration",
    "Finanzübersichten und Lexware-Datenimport",
  ] as const,
  techNote:
    "Technisch auf moderner Web-Technologie aufgebaut – u. a. Next.js, React, TypeScript, Supabase und Vercel.",
  disclaimer:
    "Internes Eigenprojekt, kein öffentliches Produkt. Dargestellte Daten sind Beispieldaten.",
  ctaLabel: "Ähnliche Lösung besprechen",
  ctaHref: contactLeistungOnly("digitale-loesungen", "digitale-loesungen"),
} as const;

export const digitaleAutomationSection = {
  eyebrow: "EIN BEISPIEL AUS DEM ALLTAG",
  title: "Was passiert nach einer Kundenanfrage?",
  lead: "Ein individuell abgestimmter Ablauf kann dafür sorgen, dass aus einer neuen Anfrage automatisch die nächsten Arbeitsschritte entstehen.",
  disclaimer: "Mögliches Anwendungsbeispiel – kein laufender Prozess auf dieser Website.",
  steps: [
    {
      title: "Kundenanfrage",
      description:
        "Ein Interessent füllt das Formular auf der Unternehmenswebsite aus.",
    },
    {
      title: "Datenübernahme",
      description:
        "Die übermittelten Informationen werden strukturiert in einem Verwaltungssystem erfasst.",
    },
    {
      title: "Aufgabe erstellen",
      description: "Eine neue Aufgabe wird für die zuständige Person angelegt.",
    },
    {
      title: "Benachrichtigung",
      description:
        "Der zuständige Mitarbeiter erhält eine Information über die neue Anfrage.",
    },
  ] as const,
} as const;

export const digitalePricingSection = {
  id: "preise",
  eyebrow: "TRANSPARENTE PREISE",
  title: "Was kostet eine individuelle digitale Lösung?",
  lead: "Der Preis richtet sich nach dem Funktionsumfang, den benötigten Schnittstellen und den technischen Anforderungen Ihres Projekts.",
  ctaLabel: "Individuelles Angebot anfragen",
  ctaHref: contactLeistungOnly("digitale-loesungen", "digitale-loesungen"),
} as const;

/** Für die Preisliste – Reihenfolge wie Spezifikation */
export const digitalePricingRows = digitalSolutionPricing;

export const digitaleTechSection = {
  title: "Technik, die zu Ihrem Unternehmen passt.",
  items: [
    {
      title: "Individuell entwickelt",
      description:
        "Die Anwendung wird auf Ihre tatsächlichen Arbeitsabläufe und Anforderungen abgestimmt.",
    },
    {
      title: "Erweiterbar",
      description:
        "Neue Funktionen und zusätzliche Schnittstellen können bei entsprechender technischer Planung später ergänzt werden.",
    },
    {
      title: "Zugriff und Datenschutz",
      description:
        "Benutzerrollen, Zugriffsrechte und der Umgang mit Daten werden abhängig vom Einsatzbereich bereits bei der Planung berücksichtigt.",
    },
  ],
  stack: ["Next.js", "React", "TypeScript", "Supabase", "Vercel"] as const,
} as const;

export const digitaleProcessContent = {
  eyebrow: "Ablauf",
  title: "Von der Idee zur fertigen Anwendung.",
  lead: "",
  steps: [
    {
      title: "Anforderungen verstehen",
      description:
        "Wir besprechen Ihre aktuellen Arbeitsabläufe und identifizieren, welche Aufgaben sich digital vereinfachen lassen.",
    },
    {
      title: "Konzept und Angebot",
      description:
        "Ich definiere gemeinsam mit Ihnen den benötigten Funktionsumfang und erstelle ein transparentes Angebot.",
    },
    {
      title: "Entwicklung und Tests",
      description:
        "Die Anwendung entsteht schrittweise in einer Testumgebung. Sie können Funktionen prüfen und Rückmeldungen geben.",
    },
    {
      title: "Einführung und Betreuung",
      description:
        "Nach der Freigabe wird die Anwendung bereitgestellt. Auf Wunsch unterstütze ich Sie anschließend bei der weiteren Betreuung und Entwicklung.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const digitaleAbout = {
  eyebrow: "Persönlich",
  title: "Ihr Ansprechpartner für digitale Lösungen.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Neben modernen Websites entwickle ich individuelle Anwendungen und Automatisierungen für Unternehmen.",
    "Mein Ziel ist es, technische Möglichkeiten so einzusetzen, dass sie Ihren Arbeitsalltag spürbar erleichtern.",
  ],
  highlights: [
    "Direkte Kommunikation",
    "Individuelle Entwicklung",
    "Verbindung von Website und Anwendung",
    "Persönliche Betreuung aus Trebur",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt – Ansprechpartner für digitale Lösungen und Webdesign",
  },
} satisfies ServiceAboutContent;

export const digitaleFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zu digitalen Lösungen.",
} as const;

export const digitalePageFaq: FaqItem[] = [
  {
    question: "Was versteht man unter einer individuellen Webanwendung?",
    answer:
      "Damit ist eine im Browser nutzbare Anwendung gemeint, die genau auf Ihre Abläufe zugeschnitten ist – zum Beispiel zur Verwaltung von Kunden, Projekten oder internen Aufgaben, statt eine Standardsoftware mit vielen unnötigen Funktionen zu nutzen.",
  },
  {
    question: "Welche Arbeitsabläufe lassen sich automatisieren?",
    answer:
      "Typisch sind wiederkehrende Schritte nach Anfragen oder Buchungen: Daten übernehmen, Aufgaben anlegen, E-Mails versenden oder Informationen zwischen Systemen übertragen. Welche Schritte sinnvoll sind, klären wir anhand Ihres Alltags.",
  },
  {
    question: "Können bestehende Programme angebunden werden?",
    answer:
      "Oft ja – über Schnittstellen (APIs), Exporte oder Webhooks, sofern der jeweilige Anbieter das technisch ermöglicht und datenschutzrechtlich passt. Vorab prüfe ich, welche Verbindung für Ihr Szenario realistisch ist.",
  },
  {
    question: "Was kostet die Entwicklung einer Anwendung?",
    answer:
      "Das hängt vom Umfang ab. Für klar abgegrenzte, einfache Projekte gelten die genannten Einstiegspreise – von Formularen ab 290 € bis zu umfassenden Webanwendungen ab 2.490 €. Nach dem Erstgespräch erhalten Sie ein individuelles Angebot.",
    links: [{ label: "Preisübersicht", href: "#preise" }],
  },
  {
    question: "Wie lange dauert die Umsetzung?",
    answer:
      "Die Dauer hängt von Funktionsumfang, Schnittstellen und Ihrer Verfügbarkeit für Abstimmungen ab. Nach der Konzeptphase nenne ich Ihnen einen realistischen Rahmen – ohne pauschale Versprechen.",
  },
  {
    question: "Kann eine bestehende Website erweitert werden?",
    answer:
      "Ja, viele Lösungen lassen sich in eine bestehende Website einbinden oder daran anknüpfen – zum Beispiel Formulare, Kundenbereiche oder Dashboards. Die technische Ausgangslage prüfe ich vorab.",
    links: [{ label: "Webdesign", href: "/webdesign" }],
  },
  {
    question: "Welche laufenden Kosten entstehen?",
    answer:
      "Dazu zählen je nach Projekt Hosting, Domain, E-Mail-Dienste, Lizenzen oder kostenpflichtige APIs. Diese Punkte liste ich im Angebot separat auf, damit Sie transparent planen können.",
  },
  {
    question: "Wie werden Zugriffsrechte und Datenschutz berücksichtigt?",
    answer:
      "Rollen und Berechtigungen werden mit geplant, soweit die Anwendung personenbezogene oder geschäftskritische Daten verarbeitet. Welche Maßnahmen nötig sind, hängt vom Einsatz ab – eine pauschale „Garantie“ gibt es nicht.",
  },
  {
    question: "Kann die Anwendung später erweitert werden?",
    answer:
      "Grundsätzlich ja, wenn die Architektur von Anfang an dafür ausgelegt wird. Im Konzept besprechen wir, welche Erweiterungen später sinnvoll sein könnten.",
  },
  {
    question: "Übernehmen Sie auch Wartung und Support?",
    answer:
      "Auf Wunsch betreue ich Anwendung und Website weiter – zum Beispiel mit den monatlichen Betreuungspaketen oder einzelnen Aufträgen.",
    links: [{ label: "Website-Betreuung", href: "/betreuung" }],
  },
];

export const digitaleContact = {
  title: "Welche Aufgabe würden Sie gerne vereinfachen?",
  lead: "Erzählen Sie mir von Ihrem Arbeitsalltag und Ihren Herausforderungen. Gemeinsam prüfen wir, welche digitale Lösung für Ihr Unternehmen sinnvoll ist.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("digitale-loesungen", "digitale-loesungen"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Individuell abgestimmt",
} as const;

export const digitaleContextLinks = {
  title: "Passende Leistungen und Themen",
  links: [
    { label: "Webdesign", href: "/webdesign" },
    { label: "Betreuung und Wartung", href: "/betreuung" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Webdesign für Immobilienmakler", href: "/immobilienmakler-webdesign" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;