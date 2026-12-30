import type { FaqItem } from "@/components/ui/FaqAccordion";
import { buildContactUrl, contactWebdesignPaket } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import {
  heroShowcaseLeftColumn,
  heroShowcaseRightColumn,
} from "@/data/hero-showcase";
import {
  inquiries,
  websitePackageNotes,
  websitePackages,
} from "@/data/offers";

export const landingpageMeta = {
  title: "Landingpage erstellen lassen · ab 890 € · 319Webdesign",
  description:
    "Professionelle Landingpage erstellen lassen für Selbstständige und Unternehmen: individuelles Design, responsive Darstellung und SEO-Grundlagen ab 890 €. Persönlich umgesetzt in Darmstadt und Rhein-Main.",
  canonical: "/landingpage-erstellen-lassen",
  ogTitle: "Landingpage erstellen lassen · 319Webdesign",
  ogDescription:
    "Individuelle Landingpages ab 890 €: klare Struktur, mobile Optimierung und transparente Festpreise mit persönlicher Betreuung.",
} as const;

export const landingpagePageHero = {
  eyebrow: "Landingpage erstellen lassen",
  title: "Eine Seite. Ein klares Ziel. Mehr Anfragen.",
  lead: "Ich erstelle professionelle Landingpages für Selbstständige und Unternehmen, die ihr Angebot verständlich präsentieren und gezielt neue Kunden gewinnen möchten.",
  priceHint: "Individuelle Landingpage ab 890 €",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: buildContactUrl({ leistung: "landingpage", quelle: "landingpage" }),
  secondaryCta: "Leistungsumfang ansehen",
  secondaryHref: "#leistungsumfang",
} as const;

/** Hero-Showcase ohne Hofmann (kein großes Zusatzbild im Hero). */
export const landingpageHeroShowcaseLeft = heroShowcaseLeftColumn.filter(
  (image) => !image.src.includes("hofmann"),
);

export const landingpageHeroShowcaseRight = heroShowcaseRightColumn;

export const landingpageHeroCopyClassName =
  "mx-auto max-w-[38rem] text-center lg:mx-0 lg:max-w-[min(44rem,62%)] xl:max-w-[46rem] lg:pr-8 lg:text-left";

export const landingpageHeroTitleClassName =
  "max-w-none [text-wrap:pretty] sm:max-w-[28rem] lg:max-w-[34rem]";

export const landingpageUseCases = {
  eyebrow: "Einsatzmöglichkeiten",
  title: "Wann ist eine Landingpage die richtige Wahl?",
  items: [
    {
      title: "Für den Start in die Selbstständigkeit",
      description:
        "Präsentieren Sie Ihr Unternehmen von Anfang an professionell, ohne direkt eine umfangreiche Website zu benötigen.",
    },
    {
      title: "Für einzelne Dienstleistungen",
      description:
        "Stellen Sie eine bestimmte Leistung in den Mittelpunkt und führen Sie Interessenten gezielt zur Kontaktaufnahme.",
    },
    {
      title: "Für Werbekampagnen",
      description:
        "Geben Sie Besuchern aus Google Ads oder Social Media eine passende Zielseite mit einer klaren Handlungsaufforderung.",
    },
  ],
} as const;

export const landingpageFeatures = {
  eyebrow: "Leistungsumfang",
  title: "Alles Wichtige auf einer Seite.",
  rows: [
    {
      id: "design",
      title: "Individuelles Design",
      description:
        "Ihre Landingpage wird passend zu Ihrem Unternehmen gestaltet – mit einer klaren Struktur, die Besucher schnell zum Wesentlichen führt.",
      bullets: [
        "Passend zu Ihrem Auftritt",
        "Klare Abschnitte auf einer Seite",
        "Professioneller erster Eindruck",
      ],
      image: {
        src: "/portfolio/desktop/he-immologis.webp",
        alt: "Desktop-Vorschau der Website von HE Immologis",
        width: 1920,
        height: 1200,
      },
    },
    {
      id: "mobile",
      title: "Optimiert für Smartphones",
      description:
        "Die Seite ist von Anfang an für Smartphone, Tablet und Desktop ausgelegt – damit Interessenten überall schnell die richtigen Informationen finden.",
      bullets: [
        "Responsive Darstellung",
        "Einfache Bedienung",
        "Schnelle Ladezeiten",
      ],
      variant: "phones",
    },
    {
      id: "kontakt",
      title: "Klare Kontaktmöglichkeiten",
      description:
        "Telefon und E-Mail sind gut sichtbar verlinkt, damit Interessenten ohne Umwege den nächsten Schritt gehen können – passend zum Landingpage-Paket.",
      bullets: [
        "Klickbare Telefonnummer",
        "Direkte E-Mail-Verlinkung",
        "Klare Handlungsaufforderungen",
      ],
      image: {
        src: "/portfolio/da-sound-kontakt.png",
        alt: "Kontaktformular und Kontaktinformationen auf der Website von Da-Sound",
        width: 1916,
        height: 866,
      },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const landingpageProjectSpotlight = {
  eyebrow: "Kundenprojekt",
  title: "So kann Ihre Landingpage wirken.",
  badge: "Designreferenz · kompakter Auftritt",
  projectName: "Baudienstleistungen Hofmann",
  description:
    "Ein übersichtlicher Internetauftritt mit klarer Leistungsdarstellung und direkten Kontaktwegen. Die Website führt Besucher strukturiert durch das Angebot – ohne unnötige Ablenkung.",
  image: {
    src: "/portfolio/desktop/hofmann.webp",
    alt: "Website von Baudienstleistungen Hofmann als Designreferenz",
    width: 1920,
    height: 1200,
  },
  projectHref: "/portfolio/baudienstleistungen-hofmann",
  projectLinkLabel: "Projekt im Portfolio ansehen",
  portfolioHref: "/portfolio",
  portfolioLabel: "Alle Referenzen",
} as const;

const landingPackage = websitePackages[0];

export const landingpageOfferSection = {
  sectionId: "leistungsumfang",
  eyebrow: "Transparente Preise",
  title: "Was kostet eine professionelle Landingpage?",
  priceLabel: landingPackage.priceLabel,
  features: [
    "Individuelles Webdesign",
    "Eine vollständige Landingpage",
    "Responsive Darstellung",
    "Texte auf Basis Ihrer Angaben",
    "Telefon- und E-Mail-Kontaktmöglichkeiten",
    "SEO-Grundlagen",
    "Veröffentlichung",
    "Vereinbarte Korrekturrunde",
  ],
  inquiry: inquiries.landingpage,
  ctaLabel: "Landingpage anfragen",
  trustLine: "Kostenloses Erstgespräch und unverbindliches Angebot.",
  clientNote:
    "Sie liefern Ihre Unternehmensinfos, Ihr Logo und vorhandene Bilder. Texte, Design und Umsetzung übernehme ich auf Basis Ihrer Angaben.",
  footnotes: [
    websitePackageNotes[0],
    "Hosting, Domain und laufende Wartung kalkuliere ich separat.",
  ],
} as const;

export const landingpageCompare = {
  title: "Welche Website passt zu Ihrem Unternehmen?",
  columns: [
    {
      title: "Landingpage",
      priceHint: "Ab 890 €",
      items: [
        "Eine kompakte Seite",
        "Einzelne Angebote",
        "Klarer Fokus auf eine Handlung",
        "Ideal für einen überschaubaren Einstieg",
      ],
    },
    {
      title: "Firmenwebsite",
      priceHint: "Ab 1.340 €",
      items: [
        "Mehrere Unterseiten",
        "Ausführliche Leistungspräsentation",
        "Unterschiedliche Themen und Zielgruppen",
        "Geeignet für umfangreichere Unternehmensauftritte",
      ],
      href: "/webdesign",
      linkLabel: "Zur Firmenwebsite",
    },
  ],
} as const;

export const landingpageProcessContent = {
  eyebrow: "So funktioniert es",
  title: "In drei Schritten zu Ihrer Landingpage.",
  lead: "Ein klarer Ablauf von der ersten Idee bis zur veröffentlichten Seite – persönlich abgestimmt und mit transparenten Festpreisen.",
  steps: [
    {
      title: "Kennenlernen & Planung",
      description:
        "Wir klären Ziel, Angebot und Struktur Ihrer Landingpage. Anschließend erhalten Sie ein unverbindliches Festpreis-Angebot.",
    },
    {
      title: "Gestaltung & Umsetzung",
      description:
        "Ich gestalte Ihre Seite individuell und setze Inhalte technisch um. Ihr Feedback fließt in die vereinbarte Korrekturrunde ein.",
    },
    {
      title: "Veröffentlichung & Betreuung",
      description:
        "Nach Ihrer Freigabe geht die Landingpage online. Auf Wunsch unterstütze ich Sie auch danach bei Anpassungen und Wartung.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const landingpageFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zur Landingpage.",
} as const;

export const landingpagePageFaq: FaqItem[] = [
  {
    question: "Was ist eine Landingpage?",
    answer:
      "Eine Landingpage ist eine kompakte Website mit allen wichtigen Informationen auf einer Seite. Besucher werden ohne Umwege zu Ihrem Angebot und zu den Kontaktmöglichkeiten geführt.",
  },
  {
    question: "Was kostet eine Landingpage?",
    answer:
      "Eine individuelle Landingpage beginnt ab 890 €. Der Preis gilt für den beschriebenen Umfang mit einer Seite, responsivem Design, Texten auf Basis Ihrer Angaben sowie SEO- und Veröffentlichungsgrundlagen.",
  },
  {
    question: "Wie lange dauert die Erstellung?",
    answer:
      "Je nach Aufwand und Rückmeldungen sind viele Landingpages in etwa 3 bis 6 Wochen fertig. Den Zeitplan besprechen wir zu Beginn offen.",
  },
  {
    question: "Was ist der Unterschied zu einer Firmenwebsite?",
    answer:
      "Die Landingpage fokussiert ein Angebot auf einer Seite. Eine Firmenwebsite bietet mehrere Unterseiten für unterschiedliche Themen und Leistungen.",
    links: [{ label: "Firmenwebsite", href: "/webdesign" }],
  },
  {
    question: "Kann eine Landingpage später erweitert werden?",
    answer:
      "Ja. Wenn Ihr Unternehmen wächst, lässt sich aus einer Landingpage später eine umfangreichere Website entwickeln – zum Beispiel im Rahmen des Firmenwebsite-Pakets.",
    links: [{ label: "Webdesign", href: "/webdesign" }],
  },
  {
    question: "Eignet sich eine Landingpage für Google Ads?",
    answer:
      "Ja. Eine klar strukturierte Landingpage mit einer deutlichen Handlungsaufforderung eignet sich gut als Zielseite für Werbeanzeigen.",
  },
  {
    question: "Kann eine Landingpage bei Google gefunden werden?",
    answer:
      "Jede Landingpage erhält SEO-Grundlagen wie Seitentitel, Meta-Beschreibung und eine klare Struktur. Das verbessert die technische Basis, garantiert aber keine bestimmte Position bei Google.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
  {
    question: "Welche laufenden Kosten entstehen?",
    answer:
      "Hosting, Domain und laufende Wartung kalkuliere ich separat. Das besprechen wir vor dem Start transparent.",
    links: [{ label: "Betreuung", href: "/betreuung" }],
  },
];

export const landingpageContact = {
  title: "Bereit für Ihre eigene Landingpage?",
  lead: "Lassen Sie uns gemeinsam herausfinden, wie wir Ihr Angebot auf einer Seite überzeugend präsentieren.",
  primaryLabel: "Kostenloses Erstgespräch",
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Kostenlos und unverbindlich.",
} as const;

export const landingpageContextLinks = {
  title: "Weitere passende Leistungen",
  links: [
    { label: "Website erstellen lassen", href: "/webdesign" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Betreuung", href: "/betreuung" },
    { label: "Portfolio", href: "/portfolio" },
  ],
} as const;