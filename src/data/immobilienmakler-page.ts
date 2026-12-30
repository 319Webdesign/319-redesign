import type { FaqItem } from "@/components/ui/FaqAccordion";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import { clientLogos } from "@/data/clients";
import { homePricingPackages } from "@/data/home-page";
import { inquiries } from "@/data/offers";
import {
  contactLeistungOnly,
  contactWebdesignPaket,
} from "@/lib/build-contact-url";

export const immobilienmaklerPageHero = {
  eyebrow: "Webdesign für Immobilienmakler",
  title: "Immobilien präsentieren. Eigentümer überzeugen.",
  titleLines: ["Immobilien präsentieren.", "Eigentümer überzeugen."],
  lead: "Ich erstelle individuelle Websites für Immobilienmakler, die ihre Objekte hochwertig präsentieren, neue Eigentümer erreichen und regional besser gefunden werden möchten.",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "immobilienmakler"),
  secondaryCta: "Referenz ansehen",
  secondaryHref: "#referenz",
} as const;

export const immobilienmaklerHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const immobilienmaklerHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.625rem)] !leading-[1.1]";

export const immobilienmaklerHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const immobilienmaklerHeroGridClassName =
  "lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-center lg:gap-10 xl:gap-12";

export const immobilienmaklerHeroAsideClassName =
  "lg:flex lg:min-w-0 lg:w-full lg:items-center lg:justify-end lg:overflow-hidden lg:pl-0 lg:py-2 xl:-mr-1 xl:overflow-visible";

export const immobilienmaklerHeroSectionClassName = "overflow-visible";

export const immobilienmaklerClientLogos = [
  clientLogos[4],
  ...clientLogos.filter((_, i) => i !== 4),
] as const;

export const immobilienmaklerProblems = {
  eyebrow: "Herausforderungen",
  title: "Ihre Immobilien verdienen mehr als ein Portalprofil.",
  items: [
    {
      title: "Eigene Markenpräsenz",
      description:
        "Interessenten und Eigentümer lernen das Unternehmen und seine Arbeitsweise unabhängig von Immobilienportalen kennen.",
    },
    {
      title: "Neue Eigentümer erreichen",
      description:
        "Eine professionelle Website ermöglicht die gezielte Ansprache von Menschen, die ihre Immobilie verkaufen oder vermieten möchten.",
    },
    {
      title: "Weniger doppelte Datenpflege",
      description:
        "Eine geeignete Softwareanbindung kann die Übertragung von Immobilienangeboten vereinfachen – abhängig von System und Umfang.",
    },
  ],
} as const;

export const immobilienmaklerFeatures = {
  eyebrow: "Ihre Maklerwebsite",
  title: "Was eine moderne Maklerwebsite ausmacht.",
  rows: [
    {
      id: "objekte",
      title: "Hochwertige Immobilienpräsentation",
      description:
        "Objekte sollen auf einen Blick überzeugen – mit klaren Eckdaten, guten Bildern und einer Struktur, die zum nächsten Schritt führt. Umfangreiche Filter und individuelle Exposé-Logik realisiere ich je nach vereinbartem Projektumfang.",
      bullets: [
        "Objektübersichten",
        "Individuelle Exposé-Seiten",
        "Bildergalerien",
      ],
      image: {
        src: "/portfolio/desktop/he-immologis.webp",
        alt: "Objektübersicht auf der Website von HE Immologis",
        width: 1920,
        height: 1200,
        tall: true,
        objectPosition: "center 46%",
      },
    },
    {
      id: "eigentuemer",
      title: "Eigentümer gezielt ansprechen",
      description:
        "Verkäufer und Vermieter brauchen eigene Angebote und klare Kontaktwege – nicht nur eine Objektliste. Wertermittlung, Formulare und Strategie-Inhalte setze ich nach Vereinbarung um.",
      bullets: [
        "Verkaufsanfragen",
        "Immobilienbewertung nach Vereinbarung",
        "Individuelle Anfrageformulare",
      ],
      image: {
        src: "/portfolio/desktop/he-immologis.webp",
        alt: "Bereich für Eigentümer und Wertermittlung auf HE Immologis (Ausschnitt)",
        width: 1920,
        height: 1200,
        tall: true,
        objectPosition: "center 90%",
      },
    },
    {
      id: "mobile",
      title: "Mobile Immobilienwebsite",
      description:
        "Viele Interessenten suchen unterwegs nach Objekten oder einem Makler in der Region. Eine responsive Website erleichtert Kontakt und Orientierung auf dem Smartphone.",
      bullets: [
        "Responsive Gestaltung",
        "Mobile Objektpräsentation",
        "Einfache Kontaktaufnahme",
      ],
      variant: "phones",
      devicePreview: {
        desktop: {
          src: "/case-he-tablet.png",
          alt: "Tablet-Ansicht der Website von HE Immologis",
          width: 511,
          height: 737,
        },
        mobile: {
          src: "/portfolio/mobile/he-immologis.webp",
          alt: "Mobile Immobilienansicht von HE Immologis",
          width: 780,
          height: 1688,
        },
      },
      devicePreviewClassName: "max-w-xl sm:max-w-2xl",
    },
    {
      id: "seo",
      title: "Regionale Auffindbarkeit",
      description:
        "Damit Eigentümer und Suchende Ihr Büro finden, berücksichtige ich bei Struktur und Inhalten regionale Suchbegriffe. Weiterführende SEO-Betreuung ist eine eigene Leistung.",
      bullets: [
        "Lokale SEO-Grundlagen",
        "Regionale Leistungsseiten",
        "Standortbezogene Inhalte",
      ],
      variant: "makler-seo",
      link: { href: "/lokale-seo", label: "Mehr über lokale SEO" },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const immobilienmaklerReferenceSection = {
  sectionId: "referenz",
  eyebrow: "Aus der Praxis",
  title: "Eine Immobilienwebsite für HE Immologis.",
  categoryLabel: "Immobilien · Weinheim",
  name: "HE Immologis",
  liveUrl: "https://www.he-immologis.de",
  liveLabel: "Website besuchen",
  summary:
    "Für HE Immologis entstand ein moderner Immobilienauftritt in der Metropolregion Rhein-Neckar – mit klarer Objektpräsentation für Interessenten und Ansprache für Eigentümer. Besonderheit des Projekts: Immobilien werden in onOffice gepflegt und über eine Anbindung auf der Website dargestellt, ohne doppelte Eingabe.",
  deliverables: [
    "Individuelles Webdesign mit übersichtlicher Objektpräsentation",
    "onOffice-Anbindung mit automatischer Objektübernahme",
    "Objektdetailseiten und klare Kontaktwege",
    "Responsive Umsetzung mit SEO-Grundlagen",
  ] as const,
  detailHref: "/portfolio/he-immologis",
  detailLabel: "Projekt entdecken",
} as const;

export const immobilienmaklerSoftwareSection = {
  eyebrow: "Digitale Schnittstellen",
  title: "Immobilien einmal pflegen. Auf der Website präsentieren.",
  lead: "Je nach eingesetzter Maklersoftware lassen sich Immobilienangebote automatisiert auf Ihre Website übertragen. Das kann Ihnen die doppelte Pflege Ihrer Objektdaten ersparen.",
  note: "Für onOffice habe ich eine Anbindung bei HE Immologis umgesetzt. Andere Systeme prüfe ich vor Angebot gemeinsam mit Ihnen – ohne pauschale Zusage aller Anbieter.",
  disclaimer:
    "Die technische Umsetzung und mögliche zusätzliche Lizenzkosten hängen von Ihrer eingesetzten Software ab.",
  ctaLabel: "Softwareanbindung besprechen",
  ctaHref: contactLeistungOnly("webdesign", "immobilienmakler"),
} as const;

export const immobilienmaklerPricingSection = {
  id: "preise",
  eyebrow: "Transparente Preise",
  title: "Was kostet eine Website für Immobilienmakler?",
  lead: "Drei klare Einstiegspakete – Schnittstellen, automatische Objektübernahme und erweiterte Filterfunktionen kalkuliere ich gesondert, wenn der Umfang es erfordert.",
  comparisonLabel: "Alle Leistungen im Detail vergleichen",
} as const;

const immobilienPackageImages: Record<
  (typeof homePricingPackages)[number]["id"],
  {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
  }
> = {
  landingpage: {
    src: "/portfolio/desktop/he-immologis.webp",
    alt: "Designbeispiel: Eigentümeransprache – Ausschnitt HE Immologis",
    width: 1920,
    height: 1200,
    objectPosition: "center 92%",
  },
  firmenwebsite: {
    src: "/case-he.png",
    alt: "Designbeispiel: Unternehmenspräsentation – HE Immologis",
    width: 1898,
    height: 861,
    objectPosition: "center top",
  },
  business: {
    src: "/portfolio/desktop/he-immologis.webp",
    alt: "Designbeispiel: Immobilienübersicht – Ausschnitt HE Immologis",
    width: 1920,
    height: 1200,
    objectPosition: "center 44%",
  },
};

const immobilienPackageDescriptions: Record<
  (typeof homePricingPackages)[number]["id"],
  string
> = {
  landingpage:
    "Geeignet für einzelne Vermarktungsangebote, Eigentümerkampagnen oder eine kompakte Unternehmensvorstellung.",
  firmenwebsite:
    "Geeignet für Maklerbüros mit mehreren Unterseiten und ausführlicher Leistungsdarstellung.",
  business:
    "Für dynamische Immobilienangebote, Schnittstellen, Filterfunktionen und individuelle Objektverwaltung.",
};

const immobilienPackageNames: Partial<
  Record<(typeof homePricingPackages)[number]["id"], string>
> = {
  business: "Individuelle Immobilienwebsite",
};

export const immobilienmaklerPricingPackages = homePricingPackages.map(
  (pkg) => ({
    ...pkg,
    name: immobilienPackageNames[pkg.id] ?? pkg.name,
    description: immobilienPackageDescriptions[pkg.id],
    image: immobilienPackageImages[pkg.id],
    inquiry: inquiries.immobilien,
    ctaLabel: "Unverbindlich anfragen",
    href: contactWebdesignPaket(pkg.id, "immobilienmakler"),
    inquiryHref: contactWebdesignPaket(pkg.id, "immobilienmakler"),
  }),
);

export const immobilienmaklerPricingExtras = [
  "Maklersoftware-Schnittstelle (z. B. onOffice)",
  "Erweiterte Suchfilter",
  "Immobilienbewertungsformulare",
  "Mehrsprachige Inhalte",
  "Laufende SEO-Betreuung",
] as const;

export const immobilienmaklerProcessContent = {
  eyebrow: "Zusammenarbeit",
  title: "In drei Schritten zu Ihrer Maklerwebsite.",
  lead: "Sie behalten den Überblick über Inhalte und Ziele – ich übernehme Konzeption, Gestaltung und technische Umsetzung als Ihr fester Ansprechpartner.",
  steps: [
    {
      title: "Beratung und Anforderungen",
      description:
        "Sie schildern mir Ihr Büro, Ihre Zielgruppen, genutzte Software und gewünschten Funktionen. Gemeinsam klären wir den sinnvollen Umfang.",
    },
    {
      title: "Gestaltung und technische Umsetzung",
      description:
        "Ich entwickle Design und Struktur und setze die Website technisch um – inklusive der Inhalte, die Sie bereitstellen.",
    },
    {
      title: "Veröffentlichung und Betreuung",
      description:
        "Nach Ihrer Freigabe geht die Website online. Auf Wunsch unterstütze ich Sie anschließend bei Pflege und Weiterentwicklung.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const immobilienmaklerProcessCta = {
  label: "Kostenloses Erstgespräch",
  href: contactLeistungOnly("webdesign", "immobilienmakler"),
} as const;

export const immobilienmaklerAbout = {
  eyebrow: "Persönlicher Ansprechpartner",
  title: "Eine Website, die zu Ihrem Maklerbüro passt.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Ich begleite Immobilienmakler von der ersten Idee bis zur veröffentlichten Website – auch wenn Schnittstellen zu Maklersoftware dazugehören.",
    "Sie sprechen durchgehend mit mir: über Struktur, Design, Objektdarstellung und die technischen Möglichkeiten Ihrer Software.",
  ],
  highlights: [
    "Direkter Ansprechpartner",
    "Erfahrung mit onOffice-Projekten",
    "Fokus auf regionale Unternehmen",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} as const;

export const immobilienmaklerFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zur Maklerwebsite.",
} as const;

export const immobilienmaklerFaqTitle = immobilienmaklerFaqSection.title;

export const immobilienmaklerPageFaq: FaqItem[] = [
  {
    question: "Was kostet eine Website für Immobilienmakler?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Individuelle Immobilienwebsites mit Schnittstellen, Filterfunktionen oder umfangreicher Objektlogik kalkuliere ich auf Anfrage. Schnittstellen und automatische Objektübernahme sind nicht automatisch in den Einstiegspreisen enthalten.",
    links: [
      { label: "Preise ansehen", href: "/immobilienmakler-webdesign#preise" },
    ],
  },
  {
    question: "Kann meine Maklersoftware angebunden werden?",
    answer:
      "Das hängt von Ihrer Software und den verfügbaren Schnittstellen ab. Für onOffice habe ich eine Anbindung bei HE Immologis umgesetzt. Andere Systeme prüfe ich vor einem verbindlichen Angebot technisch.",
    links: [
      {
        label: "Projekt HE Immologis",
        href: "/portfolio/he-immologis",
      },
    ],
  },
  {
    question: "Können Immobilien automatisch übertragen werden?",
    answer:
      "Wenn Ihre Maklersoftware eine passende Schnittstelle bereitstellt, können Objekte zentral gepflegt und auf der Website angezeigt werden – ohne doppelte Eingabe. Umfang und Automatisierung klären wir im Projekt.",
  },
  {
    question: "Kann ich Immobilien selbst verwalten?",
    answer:
      "Je nach System und Vereinbarung können Inhalte und ggf. Objekte über Ihre Maklersoftware oder ein CMS gepflegt werden. Welche Bereiche Sie eigenständig bearbeiten, legen wir vor Projektstart fest.",
  },
  {
    question: "Ist eine Immobilienbewertung integrierbar?",
    answer:
      "Ein einfaches Anfrageformular für eine Wertermittlung ist häufig sinnvoll. Automatische Online-Rechner von Drittanbietern sind optional und werden technisch sowie datenschutzrechtlich vorab geprüft.",
  },
  {
    question: "Kann meine bestehende Website übernommen werden?",
    answer:
      "Bestehende Inhalte und Strukturen können oft übernommen oder gezielt überarbeitet werden. Ob ein Relaunch sinnvoller ist als eine Teiloptimierung, klären wir anhand Ihrer aktuellen Website.",
    links: [
      { label: "Website-Relaunch", href: "/website-relaunch" },
      { label: "Website-Optimierung", href: "/website-optimierung" },
    ],
  },
  {
    question: "Wie lange dauert die Erstellung?",
    answer:
      "Kompakte Websites sind oft in etwa 3 bis 6 Wochen online. Projekte mit Schnittstellen, vielen Unterseiten oder aufwendigen Objektstrukturen dauern entsprechend länger – abhängig von Umfang und Abstimmungsaufwand.",
  },
  {
    question: "Welche laufenden Kosten entstehen?",
    answer:
      "Neben einmaligen Projektkosten fallen in der Regel Hosting und Domain an. Für Maklersoftware-Schnittstellen können zusätzliche Lizenz- oder API-Kosten beim Anbieter anfallen. Laufende Betreuung biete ich optional an.",
    links: [{ label: "Betreuung und Wartung", href: "/betreuung" }],
  },
  {
    question: "Wie kann ich regional besser gefunden werden?",
    answer:
      "In jedem Website-Paket sind SEO-Grundlagen enthalten: klare Struktur, verständliche Texte und regionale Bezüge. Weiterführende lokale SEO und das Google Unternehmensprofil sind separate Leistungen.",
    links: [
      { label: "Lokale SEO", href: "/lokale-seo" },
      { label: "Google Unternehmensprofil", href: "/leistungen/google-unternehmensprofil" },
    ],
  },
];

export const immobilienmaklerContextLinks = {
  title: "Passende Leistungen für Ihren Maklerauftritt",
  links: [
    { label: "Webdesign", href: "/webdesign" },
    { label: "Digitale Lösungen", href: "/digitale-loesungen" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Portfolio HE Immologis", href: "/portfolio/he-immologis" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const immobilienmaklerContact = {
  title: "Bereit für Ihren neuen digitalen Immobilienauftritt?",
  lead: "Erzählen Sie mir von Ihrem Büro, Ihrer Maklersoftware und Ihren Zielen. Gemeinsam klären wir, welcher Umfang passt.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "immobilienmakler"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Transparente Festpreise",
} as const;