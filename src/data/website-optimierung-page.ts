import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceAboutContent } from "@/components/service/ServiceAboutSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";

export const websiteOptimierungPath = "/website-optimierung";

export const websiteOptimierungTitle = "Bestehende Website verbessern";

export const websiteOptimierungContactHref =
  contactLeistungOnly("seo", "website-optimierung");

export const websiteOptimierungMeta = {
  title: "Bestehende Website verbessern lassen | 319Webdesign",
  description:
    "Bestehende Leistungsseite überarbeiten lassen: Prüfung, konkrete Änderungen an Titel, Inhalt und internen Links. SEO-Optimierung ab 329 €.",
} as const;

export const websiteOptimierungCardLead =
  "Ihre Website steht bereits? Ich prüfe eine bestehende Leistungsseite und überarbeite sie konkret. SEO-Optimierung ab 329 €.";

export const websiteOptimierungPageHero = {
  eyebrow: "WEBSITE-OPTIMIERUNG",
  title: "Mehr aus Ihrer bestehenden Website herausholen.",
  titleLines: ["Mehr aus Ihrer", "bestehenden Website", "herausholen."],
  lead: "Ich analysiere und überarbeite bestehende Leistungsseiten, damit Besucher Ihr Angebot besser verstehen und leichter Kontakt aufnehmen können.",
  priceHint: "Gezielte Optimierung ab 329 € einmalig.",
  primaryCta: "Website besprechen",
  primaryHref: websiteOptimierungContactHref,
  secondaryCta: "Leistungsumfang ansehen",
  secondaryHref: "#leistungsumfang",
} as const;

export const websiteOptimierungHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const websiteOptimierungHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.15rem,3vw,3.5rem)] !leading-[1.1]";

export const websiteOptimierungHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const websiteOptimierungHeroSectionClassName = "overflow-visible";

export const websiteOptimierungProblems = {
  eyebrow: "Typische Situation",
  title: "Ihre Website ist online, aber es kommen kaum Anfragen?",
  lead: "Oft liegt es nicht am fehlenden Design – sondern an unklaren Leistungen, schwacher Struktur oder versteckten Kontaktwegen.",
  items: [
    {
      title: "Unklare Leistungsbeschreibung",
      description:
        "Besucher erkennen nicht, was Sie anbieten und für wen. Die Seite wirkt generisch statt einladend.",
    },
    {
      title: "Unübersichtliche Struktur",
      description:
        "Wichtige Informationen sind versteckt oder über viele Klicks verteilt. Suchmaschinen können das Angebot schwer zuordnen.",
    },
    {
      title: "Fehlende Handlungsaufforderungen",
      description:
        "Interessenten lesen mit – und wissen danach nicht, wie sie Sie erreichen oder welches Formular passt.",
    },
  ],
} as const;

export const websiteOptimierungFeatures = {
  eyebrow: "Leistungsumfang",
  title: "Gezielte Verbesserungen für Ihre bestehende Seite.",
  rows: [
    {
      id: "analysis",
      title: "Analyse der bestehenden Seite.",
      description:
        "Ich prüfe die vereinbarte Leistungsseite auf Verständlichkeit, Struktur und technische SEO-Grundlagen – ohne Ihre gesamte Website neu zu bewerten.",
      bullets: [
        "Ist-Zustand dokumentieren",
        "Schwachstellen benennen",
        "Prioritäten festlegen",
      ],
      variant: "seo-checklist",
    },
    {
      id: "content",
      title: "Inhalte und Überschriften überarbeiten.",
      description:
        "Titel, Meta-Beschreibung, Überschriften und Fließtexte werden so geschärft, dass Leistung und Nutzen klar werden.",
      bullets: [
        "Seitentitel und Description",
        "Überschriften-Hierarchie",
        "Verständliche Texte",
      ],
      variant: "seo-keywords",
    },
    {
      id: "ux",
      title: "Nutzerführung und Kontakt.",
      description:
        "Ich verbessere interne Links und Kontaktmöglichkeiten auf der betroffenen Seite – damit der Weg zur Anfrage kürzer wird.",
      bullets: [
        "Interne Verlinkung",
        "Kontaktwege prüfen",
        "Handlungsaufforderungen",
      ],
      variant: "seo-dashboard",
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const websiteOptimierungExampleId = "praxisbeispiel";

export const websiteOptimierungExample = {
  title: "So kann ein kürzerer Anfrageweg aussehen",
  badge: "Beispiel",
  text: "Ein Besucher liest auf der Leistungsseite, welche Leistungen der Betrieb anbietet. Direkt darunter findet er einen Button zur passenden Anfrage. Im Formular ist das Thema bereits vorausgewählt. Der Betrieb erkennt beim Eingang, worum es geht.",
  note: "Dieses Szenario ist eine Illustration – keine Kundenwebsite und keine gemessenen Ergebnisse.",
  parts: [
    {
      title: "Leistungsseite",
      text: "Der Besucher versteht Leistungsumfang und Einsatzgebiet auf einen Blick.",
    },
    {
      title: "Anfrage-Button",
      text: "Ein klar beschrifteter Button führt direkt zum passenden Kontaktformular.",
    },
    {
      title: "Beim Eingang",
      text: "Das Anliegen ist erkennbar, ohne Rückfragen per E-Mail.",
    },
  ],
} as const;

export const websiteOptimierungReference = {
  title: "Elektrotechnik Mager",
  projectSlug: "elektrotechnik-betrieb",
  text: "Der Website-Relaunch für Elektrotechnik Mager aus Groß-Gerau zeigt eigene Leistungsseiten, ein Kontaktformular für Anfragen und einen Karrierebereich mit eigenem Bewerbungsweg. Das war ein kompletter Neuaufbau – kein einzelnes Einstiegspaket für 329 €.",
  linkLabel: "Projekt Elektrotechnik Mager ansehen",
} as const;

export const websiteOptimierungRelaunchCompare = {
  title: "Optimierung oder Relaunch?",
  lead: "Beide Wege verbessern Ihren Auftritt – mit unterschiedlichem Umfang und Preis.",
  optimierung: {
    title: "Website-Optimierung",
    bullets: [
      "Bestehende Grundlage bleibt erhalten",
      "Gezielte Verbesserung einer Leistungsseite",
      "Ab 329 € einmalig",
    ],
  },
  relaunch: {
    title: "Website-Relaunch",
    bullets: [
      "Umfassende Neugestaltung und neue Struktur",
      "Technische Umstellung inkl. Weiterleitungen",
      "Firmenwebsite ab 1.340 € bei vergleichbarem Umfang",
    ],
    ctaLabel: "Relaunch entdecken",
    ctaHref: "/website-relaunch",
  },
} as const;

export const websiteOptimierungProcessContent = {
  eyebrow: "Zusammenarbeit",
  title: "So läuft die Optimierung ab.",
  lead: "Sie schicken Ihre Website und das Anliegen. Ich prüfe die Stelle und setze danach nur den vereinbarten Umfang um.",
  steps: [
    {
      title: "Website und Ziel benennen",
      description:
        "Sie senden den Link und beschreiben, welche Leistungsseite verbessert werden soll.",
    },
    {
      title: "Vorschlag mit Festpreis",
      description:
        "Ich prüfe Machbarkeit und Aufwand. Danach erhalten Sie einen konkreten Vorschlag – für das Einstiegsangebot ab 329 €, sofern der Umfang passt.",
    },
    {
      title: "Umsetzung und Übergabe",
      description:
        "Nach Freigabe setze ich die Änderungen um und fasse sie kurz schriftlich zusammen.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const websiteOptimierungProcessCta = {
  label: "Website besprechen",
  href: websiteOptimierungContactHref,
} as const;

export const websiteOptimierungAbout = {
  eyebrow: "Persönliche Umsetzung",
  title: "Ein Ansprechpartner für gezielte Verbesserungen.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign. Ich überarbeite Leistungsseiten praxisnah – ohne unnötigen Agenturballast.",
    "Sie wissen vorab, was im vereinbarten Festpreis enthalten ist. Weitere Seiten oder technische Sonderfälle besprechen wir separat.",
  ],
  highlights: [
    "Klare Abgrenzung des Umfangs",
    "Dokumentation der Änderungen",
    "Erfahrung mit WordPress und Next.js",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} satisfies ServiceAboutContent;

export const websiteOptimierungFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zur Website-Optimierung.",
} as const;

export const websiteOptimierungPageFaq: FaqItem[] = [
  {
    question: "Kann ich meine bestehende Website behalten?",
    answer:
      "Ja. Domain, System und alle Seiten, die nicht Teil der Vereinbarung sind, bleiben unverändert. Es ist kein kompletter Neubau nötig.",
  },
  {
    question: "Arbeiten Sie auch mit WordPress, Next.js und Baukästen?",
    answer:
      "Ja, grundsätzlich. Ob sich die gewünschte Änderung umsetzen lässt, hängt vom System, den Zugängen und den vorhandenen Funktionen ab.",
  },
  {
    question: "Kann ich nur eine einzelne Leistungsseite verbessern lassen?",
    answer:
      "Ja. Genau darauf richtet sich das Einstiegsangebot ab 329 €. Die übrige Website bleibt, wie sie ist.",
    links: [{ label: "Leistungsumfang", href: "#leistungsumfang" }],
  },
  {
    question: "Was ist im Preis ab 329 € enthalten?",
    answer:
      "Prüfung und konkrete Überarbeitung einer bestehenden Leistungsseite: je nach Befund Seitentitel, Meta-Beschreibung, Überschriften, Inhalte und interne Links – plus kurze Zusammenfassung der Änderungen.",
  },
  {
    question: "Welche Zugänge benötigen Sie?",
    answer:
      "In der Regel Zugang zum Website-System, etwa WordPress oder einem Baukasten. Welche Zugänge nötig sind, sage ich nach der Prüfung. Zugangsdaten erst nach Freigabe des Umfangs.",
  },
  {
    question: "Kann ich Inhalte weiterhin selbst pflegen?",
    answer:
      "Ja, soweit Ihr System das bisher erlaubt. Ich ändere nur die vereinbarte Stelle.",
  },
  {
    question: "Worin unterscheidet sich die Optimierung von SEO Darmstadt?",
    answer:
      "Der Leistungsumfang entspricht demselben Einstiegsangebot. SEO Darmstadt richtet sich an Betriebe mit regionalem Fokus Darmstadt; diese Seite beschreibt das Angebot ortsneutral.",
    links: [{ label: "SEO Darmstadt", href: "/seo-darmstadt" }],
  },
];

export const websiteOptimierungContextLinks = {
  title: "Einordnung und weiterführende Wege",
  links: [
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "SEO Darmstadt", href: "/seo-darmstadt" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const websiteOptimierungContact = {
  title: "Welche Leistungsseite soll ich mir ansehen?",
  lead: "Senden Sie mir den Link zu Ihrer Website und beschreiben Sie kurz, was verbessert werden soll.",
  primaryLabel: "Website besprechen",
  primaryHref: websiteOptimierungContactHref,
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Fester Umfang · Keine Ranking-Garantien",
} as const;