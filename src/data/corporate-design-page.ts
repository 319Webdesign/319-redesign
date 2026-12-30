import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceAboutContent } from "@/components/service/ServiceAboutSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import { inquiries, mailtoHref } from "@/data/offers";

export const corporateDesignMeta = {
  title: "Corporate Design und Logo erstellen lassen",
  description:
    "Logo ab 290 €, Corporate Design ab 590 € und Business Branding ab 990 €: einheitlicher Markenauftritt für Handwerk und KMU – persönlich von 319Webdesign in Darmstadt und Rhein-Main.",
  ogTitle: "Corporate Design & Logoentwicklung | 319Webdesign",
  ogDescription:
    "Individuelles Logo und Corporate Design für kleine Unternehmen: transparente Pakete, persönliche Betreuung und optional kombinierbar mit Webdesign.",
  canonical: "/corporate-design",
} as const;

export const corporateDesignPageHero = {
  eyebrow: "CORPORATE DESIGN & LOGOENTWICKLUNG",
  title: "Ein Auftritt, der im Kopf bleibt.",
  titleLines: ["Ein Auftritt, der", "im Kopf bleibt."],
  lead: "Vom individuellen Logo bis zum vollständigen Erscheinungsbild. Ich entwickle ein Corporate Design, das zu Ihrem Unternehmen passt und Ihre Marke wiedererkennbar macht.",
  priceHint: "Individuelle Logoentwicklung ab 290 €",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("corporate-design", "corporate-design"),
  secondaryCta: "Designpakete ansehen",
  secondaryHref: "#preise",
} as const;

export const corporateDesignHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const corporateDesignHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.65rem)] !leading-[1.08]";

export const corporateDesignHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const corporateDesignHeroSectionClassName = "overflow-visible";

export const corporateDesignBenefits = {
  eyebrow: "IHRE VORTEILE",
  title: "Was macht Ihre Marke unverwechselbar?",
  lead: "Ein einheitlicher Auftritt sorgt dafür, dass Menschen Ihr Unternehmen wiedererkennen – online und im persönlichen Kontakt.",
  items: [
    {
      title: "Wiedererkennung",
      description:
        "Einheitliche Farben, Schriften und Gestaltung machen Ihr Unternehmen auf den ersten Blick erkennbar.",
    },
    {
      title: "Professioneller Eindruck",
      description:
        "Ein durchdachter Markenauftritt vermittelt Qualität und schafft Vertrauen bei potenziellen Kunden.",
    },
    {
      title: "Einheitliche Kommunikation",
      description:
        "Von der Visitenkarte bis zur Website entsteht ein konsistentes Erscheinungsbild für Ihr Unternehmen.",
    },
  ],
} as const;

export const corporateDesignFeatures = {
  eyebrow: "MEINE DESIGNLEISTUNGEN",
  title: "Alles für einen einheitlichen Markenauftritt.",
  rows: [
    {
      id: "logo",
      title: "Ein Logo mit Wiedererkennungswert.",
      description:
        "Ihr Logo begleitet Ihr Unternehmen auf der Website, auf Geschäftspapieren und in der täglichen Kommunikation. Gemeinsam entwickeln wir eine Gestaltung, die zu Ihnen passt.",
      bullets: [
        "Individuelle Logoentwicklung",
        "Farb- und Schwarz-Weiß-Varianten",
        "Transparente Dateiformate",
        "Skalierbare Vektordateien",
      ] as const,
      variant: "corporate-logo",
    },
    {
      id: "brandboard",
      title: "Farben und Schriften, die zusammenpassen.",
      description:
        "Ich entwickle ein abgestimmtes Farb- und Schriftkonzept, das Ihre Marke über alle Kontaktpunkte hinweg begleitet.",
      bullets: [
        "Primär- und Sekundärfarben",
        "Farbwerte für digitale Anwendungen",
        "Auswahl passender Schriftarten",
        "Empfehlungen zur Anwendung",
      ] as const,
      variant: "corporate-brandboard",
    },
    {
      id: "stationery",
      title: "Ein professioneller Eindruck bis ins Detail.",
      description:
        "Mit individuell gestalteten Geschäftsmaterialien präsentieren Sie Ihr Unternehmen auch außerhalb Ihrer Website einheitlich.",
      bullets: [
        "Visitenkarten",
        "Briefpapier",
        "E-Mail-Signaturen",
        "Digitale Geschäftsausstattung",
      ] as const,
      variant: "corporate-stationery",
    },
    {
      id: "social",
      title: "Ihre Marke auch online wiedererkennen.",
      description:
        "Einheitliche Gestaltungsvorlagen helfen Ihnen, Ihr Unternehmen auch in sozialen Netzwerken professionell zu präsentieren.",
      bullets: [
        "Social-Media-Vorlagen",
        "Profilbilder",
        "Titelbilder",
        "Einheitliche Gestaltungselemente",
      ] as const,
      variant: "corporate-social",
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const corporateDesignUnitySection = {
  eyebrow: "EINHEITLICHER AUFTRITT",
  title: "Eine Marke. Überall wiedererkennbar.",
  lead: "Ob auf Ihrer Website, Ihrer Visitenkarte oder Ihren Social-Media-Kanälen – alle Gestaltungselemente greifen ineinander.",
} as const;

export const corporateDesignPricingSection = {
  id: "preise",
  eyebrow: "TRANSPARENTE PREISE",
  title: "Was kostet ein Corporate Design?",
  lead: "Vom einzelnen Logo bis zum vollständigen Markenauftritt – wählen Sie den Umfang, der zu Ihrem Unternehmen passt.",
} as const;

export const corporateDesignPackages = [
  {
    id: "logo",
    name: "Logo",
    priceLabel: "ab 290 €",
    description:
      "Für Selbstständige und kleine Unternehmen, die mit einem eigenen Logo starten möchten.",
    features: [
      "Ein individueller Logoentwurf",
      "Zwei Korrekturrunden",
      "Farbvariante",
      "Schwarz-Weiß-Variante",
      "Transparenter Hintergrund",
      "PNG-, JPG- und SVG-Dateien",
    ] as const,
    inquiry: inquiries.corporateLogo,
    ctaLabel: "Logo anfragen",
    featured: false,
    headerKey: "logo" as const,
  },
  {
    id: "corporate-design",
    name: "Corporate Design",
    priceLabel: "ab 590 €",
    description:
      "Für Unternehmen, die ein einheitliches Erscheinungsbild entwickeln möchten.",
    features: [
      "Alle Leistungen des Logo-Pakets",
      "Individuelle Farbpalette",
      "Schriftkonzept",
      "Visitenkartendesign",
      "E-Mail-Signatur",
      "Kompakter Styleguide als PDF",
    ] as const,
    inquiry: inquiries.corporateDesignPackage,
    ctaLabel: "Corporate Design anfragen",
    featured: true,
    featuredHint: "Für einen einheitlichen Auftritt",
    headerKey: "brand" as const,
  },
  {
    id: "business-branding",
    name: "Business Branding",
    priceLabel: "ab 990 €",
    description:
      "Für Unternehmen, die ihre Marke umfassend und über mehrere Medien hinweg präsentieren möchten.",
    features: [
      "Alle Leistungen aus Corporate Design",
      "Briefpapier",
      "Drei Social-Media-Vorlagen",
      "Je ein Profil- und Titelbild",
      "Gestaltungsrichtlinien",
      "Erweiterter Styleguide als PDF",
    ] as const,
    inquiry: inquiries.corporateBusinessBranding,
    ctaLabel: "Business Branding anfragen",
    featured: false,
    headerKey: "business" as const,
  },
] as const;

export const corporateDesignWebSection = {
  title: "Logo und Website aus einer Hand.",
  lead: "Sie gründen ein Unternehmen oder möchten Ihren gesamten Auftritt modernisieren? Ich entwickle Ihre Website und Ihr Erscheinungsbild gemeinsam, damit von Anfang an alles zusammenpasst.",
  benefits: [
    "Ein persönlicher Ansprechpartner",
    "Einheitliches Erscheinungsbild",
    "Gemeinsam abgestimmte Gestaltung",
  ] as const,
  primaryCta: "Webdesign entdecken",
  primaryHref: "/webdesign",
  secondaryCta: "Gemeinsames Angebot anfragen",
  secondaryHref: mailtoHref(inquiries.corporate),
} as const;

export const corporateDesignProcessContent = {
  eyebrow: "Ablauf",
  title: "So entsteht Ihr Corporate Design.",
  lead: "",
  steps: [
    {
      title: "Kennenlernen",
      description:
        "Wir besprechen Ihr Unternehmen, Ihre Zielgruppe und Ihre Vorstellungen für den neuen Auftritt.",
    },
    {
      title: "Gestaltung",
      description:
        "Auf Grundlage unserer Abstimmung entwickle ich das visuelle Konzept und den ersten Entwurf.",
    },
    {
      title: "Abstimmung",
      description:
        "Gemeinsam verfeinern wir das Design innerhalb der vereinbarten Korrekturrunden.",
    },
    {
      title: "Übergabe",
      description:
        "Sie erhalten die vereinbarten Dateien und Gestaltungsvorgaben für Ihren weiteren Einsatz.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const corporateDesignAbout = {
  eyebrow: "Persönlich",
  title: "Ihr Ansprechpartner für Design und Web.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Bei Corporate-Design- und Webprojekten bin ich Ihr direkter Ansprechpartner – von der ersten Idee bis zur fertigen Umsetzung.",
    "Mir ist wichtig, dass Gestaltung und technische Umsetzung zusammenpassen. So entsteht ein Auftritt, den Sie langfristig nutzen können.",
  ],
  highlights: [
    "Direkte Kommunikation",
    "Individuelle Gestaltung",
    "Design und technische Umsetzung",
    "Persönliche Betreuung aus Trebur",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt – Ansprechpartner für Corporate Design und Webdesign",
  },
} satisfies ServiceAboutContent;

export const corporateDesignFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zum Corporate Design.",
} as const;

export const corporateDesignPageFaq: FaqItem[] = [
  {
    question: "Was ist Corporate Design?",
    answer:
      "Corporate Design beschreibt das visuelle Erscheinungsbild Ihres Unternehmens: Logo, Farben, Typografie und Anwendungen wie Website, E-Mail-Signatur oder Geschäftspapiere. Ziel ist ein einheitlicher, wiedererkennbarer Auftritt.",
  },
  {
    question: "Was ist der Unterschied zwischen Logo und Corporate Design?",
    answer:
      "Das Logo ist ein zentraler Bestandteil Ihrer Marke. Corporate Design definiert zusätzlich Farben, Schriften und Regeln, wie alle Elemente zusammenspielen – damit Ihr Auftritt über alle Kanäle hinweg stimmig wirkt.",
  },
  {
    question: "Was kostet die Erstellung eines Logos?",
    answer:
      "Das Logo-Paket startet ab 290 € und umfasst einen individuellen Entwurf mit zwei Korrekturrunden sowie die gängigen Dateiformate. Umfangreiche Sonderwünsche kalkuliere ich nach vorheriger Abstimmung.",
  },
  {
    question: "Wie viele Entwürfe erhalte ich?",
    answer:
      "Im Logo-Paket entwickeln wir gemeinsam einen individuellen Logoentwurf, den wir in den vereinbarten Korrekturrunden verfeinern. Zusätzliche Entwurfsrichtungen sind bei Bedarf separat möglich.",
  },
  {
    question: "Wie viele Korrekturrunden sind enthalten?",
    answer:
      "Im Logo-Paket sind zwei Korrekturrunden enthalten. In den Paketen Corporate Design und Business Branding gelten die dort beschriebenen Leistungen inklusive der Logo-Korrekturrunden. Weitere Runden werden transparent vorab vereinbart.",
  },
  {
    question: "Welche Dateiformate erhalte ich?",
    answer:
      "Je nach Paket erhalten Sie unter anderem PNG-, JPG- und SVG-Dateien sowie Varianten für helle und dunkle Hintergründe. Welche Formate Sie konkret benötigen, klären wir vor dem Start.",
  },
  {
    question: "Kann ein bestehendes Logo modernisiert werden?",
    answer:
      "Ja. Wenn Ihr Logo grundsätzlich passt, kann ich es für digitale Anwendungen optimieren oder in ein neues Gestaltungssystem einbinden. Ob eine komplette Neuentwicklung sinnvoller ist, besprechen wir in der Bestandsaufnahme.",
  },
  {
    question: "Sind Druckkosten enthalten?",
    answer:
      "Nein. Die Paketpreise beziehen sich auf Design und Dateien. Druckkosten, Schriftlizenzen und Produktion bei Druckereien werden separat beim jeweiligen Anbieter beauftragt.",
  },
  {
    question: "Kann ich Logo und Website gemeinsam beauftragen?",
    answer:
      "Ja – das ist oft sinnvoll. Ich kann Corporate Design und Webdesign aufeinander abstimmen, damit Farben, Typografie und Gestaltung von Anfang an zusammenpassen.",
    links: [{ label: "Webdesign", href: "/webdesign" }],
  },
];

export const corporateDesignContact = {
  title: "Wie soll Ihr Unternehmen wahrgenommen werden?",
  lead: "Lassen Sie uns gemeinsam einen Auftritt entwickeln, der zu Ihrem Unternehmen und Ihren Kunden passt.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("corporate-design", "corporate-design"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Individuell abgestimmt",
} as const;

export const corporateDesignContextLinks = {
  title: "Passende Leistungen und Themen",
  links: [
    { label: "Webdesign", href: "/webdesign" },
    { label: "Landingpage erstellen lassen", href: "/landingpage-erstellen-lassen" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Digitale Lösungen", href: "/digitale-loesungen" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;
