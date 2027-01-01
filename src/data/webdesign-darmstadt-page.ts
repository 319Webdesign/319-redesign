import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceAboutContent } from "@/components/service/ServiceAboutSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import {
  webdesignPricingPackages,
  webdesignPricingSection,
} from "@/data/webdesign-page";

export const webdesignDarmstadtMeta = {
  title: "Webdesign Darmstadt | Websites für Unternehmen",
  description:
    "Webdesign in Darmstadt für Unternehmen und Handwerk: individuelle Websites, klare Kontaktwege und persönliche Betreuung aus der Region. Unverbindlich sprechen.",
  ogTitle: "Webdesign Darmstadt · 319Webdesign",
  ogDescription:
    "Individuelles Webdesign für Handwerk und Unternehmen in Darmstadt und Umgebung – persönlich umgesetzt von Maik Schmidt.",
  canonical: "/webdesign/darmstadt",
} as const;

export const webdesignDarmstadtPageHero = {
  eyebrow: "WEBDESIGN DARMSTADT",
  title: "Webdesign für Unternehmen in Darmstadt.",
  titleLines: ["Webdesign für Unternehmen", "in Darmstadt."],
  lead: "Ich entwickle individuelle Websites für Handwerksbetriebe, Selbstständige und Unternehmen in Darmstadt und Umgebung. Persönlich betreut und mit transparenten Preisen.",
  priceHint: "Landingpages ab 890 € · Firmenwebsites ab 1.340 €",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "webdesign-darmstadt"),
  secondaryCta: "Referenzen ansehen",
  secondaryHref: "#referenzen",
} as const;

export const webdesignDarmstadtHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const webdesignDarmstadtHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.65rem)] !leading-[1.08]";

export const webdesignDarmstadtHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const webdesignDarmstadtHeroSectionClassName = "overflow-visible";

export const webdesignDarmstadtProblems = {
  eyebrow: "Vorteile einer professionellen Website",
  title: "Eine Website, die in Darmstadt Vertrauen schafft.",
  lead: "Viele Betriebe haben eine Homepage – aber keine Seite, die Leistungen, Region und nächste Schritte klar vermittelt.",
  items: [
    {
      title: "Austauschbares Design",
      description:
        "Ein Baukasten-Look signalisiert Durchschnitt. Auftraggeber in Darmstadt erwarten einen Auftritt, der zu Ihrem Betrieb passt.",
    },
    {
      title: "Keine lokale Klarheit",
      description:
        "Wer Sie sind, wo Sie arbeiten und warum man Sie wählen soll, muss auf den ersten Blick erkennbar sein – auch für Besucher aus dem Umland.",
    },
    {
      title: "Schwache Anfragen",
      description:
        "Ohne klare Kontaktwege scrollen Interessenten weiter. Eine gute Website führt zum Anruf oder zur Anfrage.",
    },
  ],
} as const;

export const webdesignDarmstadtFeatures = {
  eyebrow: "Leistungen",
  title: "Webdesign für Betriebe aus Darmstadt und Umgebung.",
  rows: [
    {
      id: "design",
      title: "Individuelles Webdesign.",
      description:
        "Ihre Website wird passend zu Branche, Leistungen und Zielgruppe gestaltet – ohne austauschbare Vorlagen.",
      bullets: [
        "Passende Farben und Bilder",
        "Klare Seitenstruktur",
        "Professioneller Gesamteindruck",
      ],
      image: {
        src: "/portfolio/desktop/hofmann.webp",
        alt: "Desktop-Vorschau einer Handwerker-Website im Rhein-Main-Gebiet",
        width: 1920,
        height: 1200,
      },
    },
    {
      id: "mobile",
      title: "Mobile Optimierung.",
      description:
        "Viele Suchanfragen aus Darmstadt entstehen unterwegs. Ihre Website bleibt auf Smartphone und Tablet übersichtlich.",
      bullets: [
        "Responsive Darstellung",
        "Schnelle Ladezeiten",
        "Gut lesbare Inhalte",
      ],
      variant: "phones",
    },
    {
      id: "services",
      title: "Strukturierte Leistungsseiten.",
      description:
        "Jede wichtige Leistung erhält eine verständliche Seite – mit regionalem Bezug, sofern Sie in Darmstadt und Umgebung tätig sind.",
      bullets: [
        "Übersichtliche Leistungen",
        "Klare Kontaktmöglichkeiten",
        "Technische SEO-Grundlagen",
      ],
      variant: "seo",
      link: { href: "/seo-darmstadt", label: "SEO in Darmstadt" },
    },
    {
      id: "kontakt",
      title: "Vom ersten Besuch zur Anfrage.",
      description:
        "Gut sichtbare Kontaktwege erleichtern Interessenten den nächsten Schritt – ob Anruf, Formular oder E-Mail.",
      bullets: [
        "Deutliche Handlungsaufforderungen",
        "Telefon und E-Mail verlinkt",
        "Formulare je nach Paket",
      ],
      image: {
        src: "/portfolio/desktop/he-immologis.webp",
        alt: "Kontaktbereich auf der Website von HE Immologis (Immobilienmakler Weinheim)",
        width: 1920,
        height: 1200,
        tall: true,
        objectPosition: "center 88%",
      },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const webdesignDarmstadtReferencesSection = {
  sectionId: "referenzen",
  eyebrow: "Ausgewählte Projekte",
  title: "Websites aus der Region Rhein-Main.",
  portfolioHref: "/portfolio",
  portfolioLabel: "Alle Referenzen entdecken",
  projects: [
    {
      slug: "he-immologis",
      description:
        "Immobilienmakler aus Weinheim (Rhein-Neckar): klare Objektpräsentation, Eigentümerseiten und Anbindung an onOffice – mobil und verständlich.",
      deliverables: [
        "Individuelles Design",
        "onOffice-Anbindung",
        "Regionale Struktur",
      ] as const,
    },
    {
      slug: "elektrotechnik-betrieb",
      description:
        "Elektrotechnikbetrieb aus Groß-Gerau: eigene Leistungsseiten, Kontaktformular für Anfragen und ein Karrierebereich mit eigenem Bewerbungsweg.",
      deliverables: [
        "Eigene Leistungsseiten",
        "Kontaktformular für Anfragen",
        "Karrierebereich mit Bewerbungsweg",
      ] as const,
    },
  ],
} as const;

export const webdesignDarmstadtPricingSection = webdesignPricingSection;
export const webdesignDarmstadtPricingPackages = webdesignPricingPackages;

export const webdesignDarmstadtLocalSeo = {
  eyebrow: "Lokale Sichtbarkeit",
  title: "Gefunden werden in Darmstadt und Umgebung.",
  lead: "Eine gute Website ist die Basis. Damit Sie bei regionalen Suchanfragen sichtbar werden, ergänze ich auf Wunsch gezielte SEO-Maßnahmen – vom einzelnen Leistungsseiten-Tuning bis zur laufenden Betreuung.",
  bullets: [
    "SEO-Grundlagen in jedem Website-Paket",
    "Gezielte Optimierung einer Leistungsseite ab 329 €",
    "Umfassende lokale SEO-Pakete auf Anfrage",
  ],
  link: {
    label: "SEO in Darmstadt entdecken",
    href: "/seo-darmstadt",
  },
  disclaimer:
    "Keine Garantie auf bestimmte Google-Positionen. Wir besprechen, was für Ihren Betrieb realistisch ist.",
} as const;

export const webdesignDarmstadtProcessContent = {
  eyebrow: "Zusammenarbeit",
  title: "So entsteht Ihre Website – persönlich und planbar.",
  lead: "Sie haben einen festen Ansprechpartner. Ich übernehme Konzept, Design und Umsetzung; Sie liefern Ihre Unternehmensinfos und Feedback.",
  steps: [
    {
      title: "Kennenlernen",
      description:
        "Wir klären Ziele, Leistungen, Einsatzgebiet und vorhandene Inhalte – unverbindlich und auf Augenhöhe.",
    },
    {
      title: "Konzept und Design",
      description:
        "Ich entwerfe Struktur und Gestaltung passend zu Ihrem Betrieb in Darmstadt und Umgebung.",
    },
    {
      title: "Livegang",
      description:
        "Nach Ihrer Freigabe geht die Website online. Auf Wunsch unterstütze ich Sie bei Sichtbarkeit und Betreuung.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const webdesignDarmstadtProcessCta = {
  label: "Kostenloses Erstgespräch",
  href: contactLeistungOnly("webdesign", "webdesign-darmstadt"),
} as const;

export const webdesignDarmstadtAbout = {
  eyebrow: "Persönlicher Ansprechpartner",
  title: "Ihr Webdesigner aus der Region.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Von hier aus entwickle ich Websites für Unternehmen in Darmstadt, im Rhein-Main-Gebiet und darüber hinaus.",
    "Sie arbeiten durchgehend mit mir – nicht mit wechselnden Projektmanagern. Das schafft kurze Wege und Verlässlichkeit.",
  ],
  highlights: [
    "Sitz in Trebur, Projekte in Darmstadt",
    "Transparente Festpreise",
    "Technik und Gestaltung aus einer Hand",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} satisfies ServiceAboutContent;

export const webdesignDarmstadtFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zum Webdesign in Darmstadt.",
} as const;

export const webdesignDarmstadtPageFaq: FaqItem[] = [
  {
    question: "Was kostet eine Website in Darmstadt?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Umfangreichere Projekte kalkuliere ich als Business-Website auf Anfrage. Die Pakete gelten auch in Darmstadt – ohne regionalen Aufpreis.",
    links: [{ label: "Preise", href: "#preise" }],
  },
  {
    question: "Betreuen Sie auch Unternehmen außerhalb Darmstadts?",
    answer:
      "Ja. Ich arbeite mit Betrieben in Darmstadt, im Rhein-Main-Gebiet und bundesweit. Entscheidend sind Ihre Ziele – nicht nur der Firmensitz.",
  },
  {
    question: "Wie läuft die Zusammenarbeit ab?",
    answer:
      "Nach dem Erstgespräch erhalten Sie ein Festpreis-Angebot. Ich übernehme Design und Umsetzung, Sie liefern Unternehmensinfos und Feedback. Den genauen Ablauf finden Sie im Abschnitt Zusammenarbeit auf dieser Seite.",
  },
  {
    question: "Können bestehende Websites übernommen werden?",
    answer:
      "Ja. Ich prüfe, ob eine Überarbeitung reicht oder ein Relaunch sinnvoller ist. Brauchbare Inhalte können übernommen werden.",
    links: [
      { label: "Website-Relaunch", href: "/website-relaunch" },
      { label: "Website-Optimierung", href: "/website-optimierung" },
    ],
  },
  {
    question: "Was ist im Preis enthalten?",
    answer:
      "Je nach Paket: individuelles Design, responsive Umsetzung, SEO-Grundlagen, Kontaktwege und die vereinbarte Anzahl an Inhaltsseiten. Details stehen in der Preistabelle.",
    links: [{ label: "Webdesign-Pakete", href: "/webdesign#pakete" }],
  },
  {
    question: "Ist lokale Suchmaschinenoptimierung möglich?",
    answer:
      "Ja. Jede Website enthält SEO-Grundlagen. Für mehr regionale Sichtbarkeit biete ich die Optimierung einzelner Leistungsseiten oder umfassende lokale SEO-Betreuung an.",
    links: [
      { label: "SEO Darmstadt", href: "/seo-darmstadt" },
      { label: "Lokale SEO", href: "/lokale-seo" },
    ],
  },
  {
    question: "Wie lange dauert ein neues Webdesign-Projekt?",
    answer:
      "Typisch wenige Wochen bis etwa zwei Monate – abhängig von Feedback und Content-Lieferung.",
  },
  {
    question: "Für wen ist das Angebot gedacht?",
    answer:
      "Für Handwerksbetriebe und regionale Unternehmen im Raum Darmstadt und Rhein-Main, die qualifizierte Anfragen möchten – nicht nur eine Visitenkarte online.",
    links: [{ label: "Webdesign für Handwerker", href: "/webdesign-handwerker" }],
  },
];

export const webdesignDarmstadtContextLinks = {
  title: "Passende Leistungen für Ihren Betrieb",
  links: [
    { label: "SEO in Darmstadt", href: "/seo-darmstadt" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Webdesign Übersicht", href: "/webdesign" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const webdesignDarmstadtContact = {
  title: "Bereit für Webdesign, das in Darmstadt wirkt?",
  lead: "Erzählen Sie mir von Ihrem Vorhaben. Wenn bereits eine Website existiert, reicht der Link dazu.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "webdesign-darmstadt"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Transparente Festpreise",
} as const;