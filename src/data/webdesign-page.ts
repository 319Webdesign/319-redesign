import type { FaqItem } from "@/components/ui/FaqAccordion";
import { homePricingPackages } from "@/data/home-page";
import { websitePackages } from "@/data/offers";
import {
  contactLeistungOnly,
  contactWebdesignPaket,
} from "@/lib/build-contact-url";

export const webdesignPageHero = {
  eyebrow: "Webdesign",
  title: "Professionelle Websites für Handwerk und Unternehmen.",
  lead: "Ich erstelle individuelle Websites für Handwerksbetriebe und Unternehmen in Darmstadt und Rhein-Main. Persönlich betreut, für Google optimiert und zum transparenten Festpreis.",
  priceHint: "Landingpages ab 890 € · Firmenwebsites ab 1.340 €",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "webdesign"),
  secondaryCta: "Pakete & Preise ansehen",
  secondaryHref: "#preise",
} as const;

export const webdesignProblems = {
  eyebrow: "Kommt Ihnen das bekannt vor?",
  title: "Ihre Website sollte Sie Kunden gewinnen lassen.",
  items: [
    {
      title: "Kaum Anfragen über die Website",
      description:
        "Besucher informieren sich über Ihren Betrieb, finden aber keinen klaren Weg zur Kontaktaufnahme.",
    },
    {
      title: "Bei Google schwer zu finden",
      description:
        "Potenzielle Kunden suchen nach Ihren Leistungen, stoßen dabei aber zuerst auf die Konkurrenz.",
    },
    {
      title: "Der Auftritt ist nicht mehr zeitgemäß",
      description:
        "Die Qualität Ihrer täglichen Arbeit spiegelt sich auf Ihrer Website nicht mehr wider.",
    },
  ],
} as const;

export type ServiceFeatureContent = {
  id: string;
  title: string;
  description: string;
  bullets: readonly string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    tall?: boolean;
    objectPosition?: string;
  };
  link?: { href: string; label: string };
  variant?:
    | "phones"
    | "seo"
    | "seo-keywords"
    | "seo-gbp"
    | "seo-checklist"
    | "seo-dashboard"
    | "handwerker-form"
    | "makler-seo"
    | "betreuung-hours"
    | "betreuung-checklist"
    | "betreuung-support"
    | "corporate-logo"
    | "corporate-brandboard"
    | "corporate-stationery"
    | "corporate-social"
    | "gbp-setup"
    | "gbp-optimize"
    | "gbp-media"
    | "gbp-reviews"
    | "immobilien-onoffice-flow"
    | "immobilien-detail"
    | "default";
  devicePreview?: {
    desktop: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    mobile: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  /** Nur wenn gesetzt – z. B. größere Gerätevorschau auf Handwerker-Seite */
  devicePreviewClassName?: string;
};

export const webdesignFeatures = {
  eyebrow: "Das ist enthalten",
  title: "Was Ihre neue Website ausmacht.",
  rows: [
    {
      id: "design",
      title: "Ein Auftritt, der zu Ihrem Betrieb passt.",
      description:
        "Ihre Website wird passend zu Ihrem Unternehmen, Ihren Leistungen und Ihrer Zielgruppe gestaltet. Farben, Bilder und Inhalte ergeben einen einheitlichen und professionellen Auftritt.",
      bullets: [
        "Individuelle Gestaltung",
        "Klare Seitenstruktur",
        "Einheitlicher Markenauftritt",
      ],
      image: {
        src: "/portfolio/desktop/hofmann.webp",
        alt: "Desktop-Vorschau der Website von Baudienstleistungen Hofmann",
        width: 1920,
        height: 1200,
      },
    },
    {
      id: "mobile",
      title: "Auf jedem Gerät überzeugend.",
      description:
        "Ob unterwegs auf dem Smartphone oder im Büro am Computer – Ihre Kunden finden schnell die Informationen, die sie benötigen.",
      bullets: [
        "Responsive Darstellung",
        "Benutzerfreundliche Navigation",
        "Optimierte Ladezeiten",
      ],
      variant: "phones",
    },
    {
      id: "seo",
      title: "Damit Ihre Kunden Sie finden können.",
      description:
        "Bereits bei der Erstellung berücksichtige ich wichtige technische und inhaltliche SEO-Grundlagen, damit Suchmaschinen Ihre Website verstehen können.",
      bullets: [
        "Strukturierte Seiteninhalte",
        "Optimierte Seitentitel und Beschreibungen",
        "Technische SEO-Grundlagen",
      ],
      variant: "seo",
      link: { href: "/lokale-seo", label: "Mehr über lokale SEO" },
    },
    {
      id: "kontakt",
      title: "Vom ersten Besuch zur Anfrage.",
      description:
        "Klare Handlungsaufforderungen und kurze Kontaktwege erleichtern Interessenten den nächsten Schritt.",
      bullets: [
        "Gut sichtbare Kontaktmöglichkeiten",
        "Kontaktformulare je nach Paket",
        "Telefon- und E-Mail-Verlinkungen",
      ],
      image: {
        src: "/portfolio/desktop/he-immologis.webp",
        alt: "Kontaktbereich mit Anfragemöglichkeiten auf der Website von HE Immologis",
        width: 1920,
        height: 1200,
        tall: true,
        objectPosition: "center 88%",
      },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const webdesignReferencesSection = {
  eyebrow: "Ausgewählte Projekte",
  title: "So sieht individuelles Webdesign aus.",
  portfolioLabel: "Alle Referenzen entdecken",
  portfolioHref: "/portfolio",
  projectIds: ["tierhotel", "da-sound"] as const,
} as const;

export const webdesignPricingSection = {
  id: "preise",
  eyebrow: "Transparente Preise",
  title: "Was kostet Ihre neue Website?",
  lead: "Wählen Sie den passenden Leistungsumfang für Ihr Unternehmen. Vor Projektbeginn erhalten Sie ein individuelles Angebot mit transparenten Kosten.",
  comparisonLabel: "Alle Leistungen im Detail vergleichen",
} as const;

const inquiryByPackageId = Object.fromEntries(
  websitePackages.map((pkg) => [pkg.id, pkg.inquiry]),
) as Record<(typeof homePricingPackages)[number]["id"], (typeof websitePackages)[number]["inquiry"]>;

export const webdesignPricingPackages = homePricingPackages.map((pkg) => ({
    ...pkg,
    inquiry: inquiryByPackageId[pkg.id],
    ctaLabel: "Unverbindlich anfragen",
    href: contactWebdesignPaket(pkg.id, "webdesign"),
    inquiryHref: contactWebdesignPaket(pkg.id, "webdesign"),
  }));

export const webdesignAbout = {
  eyebrow: "Persönliche Betreuung",
  title: "Von der ersten Idee bis zur fertigen Website.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Bei Ihrem Website-Projekt bin ich von Anfang an Ihr direkter Ansprechpartner.",
    "Gemeinsam entwickeln wir einen Internetauftritt, der zu Ihrem Betrieb, Ihren Kunden und Ihren Zielen passt.",
  ],
  highlights: [
    "Persönlicher Ansprechpartner",
    "Transparente Abstimmung",
    "Betreuung auch nach dem Launch",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} as const;

export const webdesignFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zum Webdesign.",
} as const;

export const webdesignPageFaq: FaqItem[] = [
  {
    question: "Was kostet eine professionelle Website?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Umfangreichere Projekte kalkuliere ich als Business-Website auf Anfrage. Nach dem Erstgespräch erhalten Sie ein transparentes Festpreis-Angebot für den vereinbarten Umfang.",
  },
  {
    question: "Wie lange dauert die Erstellung?",
    answer:
      "Kompakte Websites sind oft in etwa 3 bis 6 Wochen online. Größere Projekte dauern entsprechend länger, je nach Umfang, Inhalten und Abstimmungsaufwand. Den Zeitplan besprechen wir zu Beginn offen.",
  },
  {
    question: "Welche Inhalte benötigen Sie von mir?",
    answer:
      "Sie liefern Ihre Unternehmensinfos, Ihr Logo und vorhandene Bilder. Texte, Design und technische Umsetzung übernehme ich auf Basis Ihrer Angaben. Fehlende Inhalte klären wir gemeinsam vor der Umsetzung.",
  },
  {
    question: "Kann ich meine Website später selbst bearbeiten?",
    answer:
      "Auf Wunsch richte ich eine Website so ein, dass Sie Texte und Bilder später selbst pflegen können. Gerne zeige ich Ihnen in einer Einweisung, wie das im Alltag funktioniert. Der genaue Umfang hängt vom vereinbarten Projekt ab.",
  },
  {
    question: "Ist Suchmaschinenoptimierung enthalten?",
    answer:
      "Jede Website erhält SEO-Grundlagen wie Seitentitel, Meta-Beschreibung und eine klare Seitenstruktur. Das verbessert die technische Basis, garantiert aber keine bestimmte Position bei Google. Für mehr regionale Sichtbarkeit biete ich Lokale SEO als eigene Leistung an.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
  {
    question: "Kann meine bestehende Website überarbeitet werden?",
    answer:
      "Ja. Ich überarbeite bestehenden Auftritt, passe das Design an und übernehme brauchbare Inhalte, soweit sie zum neuen Konzept passen. Bei vergleichbarem Umfang gilt dafür in der Regel das Firmenwebsite-Paket ab 1.340 €.",
    links: [{ label: "Website-Relaunch", href: "/website-relaunch" }],
  },
  {
    question: "Was kostet die laufende Betreuung?",
    answer:
      "Hosting, Wartung und technische Updates biete ich separat an. Ein Wartungspaket ist nicht verpflichtend, hilft aber, die Website langfristig sicher und aktuell zu halten.",
    links: [{ label: "Betreuung & Wartung", href: "/betreuung" }],
  },
  {
    question: "Wie funktionieren Domain und Hosting?",
    answer:
      "Domain und Hosting können Sie selbst verwalten oder ich unterstütze Sie bei Einrichtung und laufender Betreuung. Das passende Modell besprechen wir vor dem Start.",
    links: [{ label: "Betreuung", href: "/betreuung" }],
  },
];

export const webdesignContact = {
  title: "Bereit für Ihre neue Website?",
  lead: "Erzählen Sie mir von Ihrem Vorhaben. Gemeinsam finden wir heraus, welche Website zu Ihrem Unternehmen und Ihrem Budget passt.",
  primaryLabel: "Kostenloses Erstgespräch",
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Kostenlos und unverbindlich.",
} as const;

export const webdesignContextLinks = {
  title: "Weitere passende Leistungen",
  links: [
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    {
      label: "Webdesign für Immobilienmakler",
      href: "/immobilienmakler-webdesign",
    },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    { label: "Elektrotechnik Mager", href: "/portfolio/elektrotechnik-betrieb" },
    { label: "HE Immologis", href: "/portfolio/he-immologis" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Corporate Design", href: "/corporate-design" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Betreuung", href: "/betreuung" },
    { label: "Portfolio", href: "/portfolio" },
  ],
} as const;