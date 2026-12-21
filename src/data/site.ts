export const siteConfig = {
  name: "319Webdesign",
  tagline: "Premium Webdesign für Handwerk & regionale Unternehmen",
  region: "Darmstadt & Rhein-Main",
  phone: "+49 177 3236454",
  phoneHref: "tel:+491773236454",
  whatsappHref: "https://wa.me/491773236454",
  email: "Maik.Schmidt@319Webdesign.de",
  legalEmail: "kontakt@319webdesign.com",
  address: {
    street: "Weserstrasse 4",
    zip: "65468",
    city: "Trebur",
    country: "Deutschland",
  },
  googleRating: "5,0",
  projectCount: "15+",
  social: {
    instagram: "https://instagram.com/319webdesign",
    whatsapp: "https://wa.me/491773236454",
    facebook: "https://www.facebook.com/319webdesign",
  },
};

export const navLinks = [
  { label: "Leistungen", href: "/leistungen", megaMenu: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Über mich", href: "/uber-mich" },
  { label: "Ratgeber", href: "/ratgeber" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export type LeistungenMegaIcon =
  | "globe"
  | "search"
  | "palette"
  | "settings"
  | "shield";

export type LeistungenMegaLink = {
  label: string;
  href: string;
};

export type LeistungenMegaCategory = {
  id: string;
  title: string;
  shortDescription: string;
  icon: LeistungenMegaIcon;
  href: string;
  headline: string;
  description: string;
  features: readonly LeistungenMegaLink[];
  ctaLabel: string;
};

export const leistungenMegaMenu = {
  label: "Leistungen",
  href: "/leistungen",
  categories: [
    {
      id: "webdesign",
      title: "Webdesign",
      shortDescription: "Moderne Unternehmenswebsites",
      icon: "globe" as const,
      href: "/webdesign",
      headline: "Websites, die Vertrauen schaffen und Kunden gewinnen.",
      description:
        "Individuelle Unternehmenswebsites, die professionell wirken, gefunden werden können und Besucher zur Kontaktaufnahme führen.",
      features: [
        { label: "Webdesign", href: "/webdesign" },
        { label: "Website Relaunch", href: "/website-relaunch" },
        { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
        {
          label: "Webdesign für Immobilienmakler",
          href: "/immobilienmakler-webdesign",
        },
        { label: "Webdesign Darmstadt", href: "/webdesign/darmstadt" },
      ],
      ctaLabel: "Mehr über Webdesign",
    },
    {
      id: "seo",
      title: "Lokale SEO",
      shortDescription: "Mehr Sichtbarkeit bei Google",
      icon: "search" as const,
      href: "/lokale-seo",
      headline: "Mehr Sichtbarkeit bei Google.",
      description:
        "Lokale Suchmaschinenoptimierung für Unternehmen, die regional gefunden werden möchten – verständlich und ohne Ranking-Garantien.",
      features: [
        { label: "Lokale SEO", href: "/lokale-seo" },
        {
          label: "Google Unternehmensprofil",
          href: "/leistungen/google-unternehmensprofil",
        },
        {
          label: "Bestehende Website verbessern",
          href: "/website-optimierung",
        },
        { label: "SEO Darmstadt", href: "/seo-darmstadt" },
      ],
      ctaLabel: "Mehr über SEO",
    },
    {
      id: "branding",
      title: "Markenauftritt",
      shortDescription: "Corporate Design & Gestaltung",
      icon: "palette" as const,
      href: "/corporate-design",
      headline: "Ein professioneller Markenauftritt.",
      description:
        "Vom Logo bis zur HTML-E-Mail-Signatur entsteht ein einheitlicher Unternehmensauftritt.",
      features: [{ label: "Corporate Design", href: "/corporate-design" }],
      ctaLabel: "Mehr über Corporate Design",
    },
    {
      id: "digital",
      title: "Digitale Lösungen",
      shortDescription: "Automatisierungen & Formulare",
      icon: "settings" as const,
      href: "/digitale-loesungen",
      headline: "Digitale Prozesse vereinfachen.",
      description:
        "Praktische Lösungen für mehr Effizienz im Arbeitsalltag.",
      features: [{ label: "Digitale Lösungen", href: "/digitale-loesungen" }],
      ctaLabel: "Mehr über digitale Lösungen",
    },
    {
      id: "care",
      title: "Betreuung",
      shortDescription: "Wartung & Support",
      icon: "shield" as const,
      href: "/betreuung",
      headline: "Auch nach dem Livegang für Sie da.",
      description:
        "Langfristige Betreuung, Wartung und technische Unterstützung.",
      features: [{ label: "Website-Betreuung", href: "/betreuung" }],
      ctaLabel: "Betreuung ansehen",
    },
  ] satisfies readonly LeistungenMegaCategory[],
  footer: {
    text: "Nicht sicher, welche Leistung zu Ihrem Projekt passt?",
    overviewLabel: "Alle Leistungen ansehen",
    overviewHref: "/leistungen",
    ctaLabel: "Kostenloses Erstgespräch vereinbaren",
    ctaHref: "/kontakt",
  },
} as const;

export const processSteps = [
  {
    title: "Kennenlernen",
    description:
      "Ziele, Zielgruppe und Ist-Zustand — unverbindlich und auf Augenhöhe.",
  },
  {
    title: "Konzept & Design",
    description:
      "Struktur, SEO-Grundlage und individuelles Layout, das zu Ihnen passt.",
  },
  {
    title: "Entwicklung",
    description:
      "Schnell, sauber und modern umgesetzt — ohne Baukasten-Kompromisse.",
  },
  {
    title: "Livegang & Betreuung",
    description:
      "Online gehen mit gutem Gefühl — und danach ein fester Ansprechpartner.",
  },
];

export const services = [
  {
    title: "Webdesign",
    description:
      "Individuelle Websites, die Vertrauen aufbauen und Anfragen generieren — modern und premium.",
    href: "/webdesign",
    icon: "globe" as const,
  },
  {
    title: "Webdesign Darmstadt",
    description:
      "Lokales Webdesign für Handwerk und regionale Unternehmen im Raum Darmstadt.",
    href: "/webdesign/darmstadt",
    icon: "globe" as const,
  },
  {
    title: "Corporate Design",
    description:
      "Einheitlicher Unternehmensauftritt mit Logo, Farben, Typografie und weiteren Gestaltungselementen.",
    href: "/corporate-design",
    icon: "palette" as const,
  },
  {
    title: "Digitale Lösungen",
    description:
      "Formulare, Terminbuchung, Schnittstellen und praktische Automatisierungen für den Unternehmensalltag.",
    href: "/digitale-loesungen",
    icon: "settings" as const,
  },
  {
    title: "Lokale SEO",
    description:
      "Lokale Sichtbarkeit bei Google: Website, Unternehmensprofil und regionale Suchanfragen – verständlich und ohne Garantien.",
    href: "/lokale-seo",
    icon: "search" as const,
  },
  {
    title: "SEO Darmstadt",
    description:
      "Lokale SEO für Betriebe im Raum Darmstadt – Struktur, Inhalte und technische Grundlage.",
    href: "/seo-darmstadt",
    icon: "search" as const,
  },
  {
    title: "Website Relaunch",
    description:
      "Von veraltet zu überzeugend — Design, Technik und Conversion neu gedacht.",
    href: "/website-relaunch",
    icon: "refresh" as const,
  },
  {
    title: "Homepage für Handwerker",
    description:
      "Websites, die Handwerksbetriebe als Auftraggeber ernst nehmen — klar und regional.",
    href: "/webdesign-handwerker",
    icon: "wrench" as const,
  },
  {
    title: "Website-Betreuung",
    description:
      "Wartung, Updates, Backups und kleinere Änderungen – persönlich und optional für 79 € im Monat.",
    href: "/betreuung",
    icon: "shield" as const,
  },
  {
    title: "Google Unternehmensprofil",
    description:
      "Mehr lokale Anfragen über Google — Profil, Fotos und Bewertungen sauber aufgestellt.",
    href: "/leistungen/google-unternehmensprofil",
    icon: "map" as const,
  },
];

export const digitalSolutions = [
  {
    id: "websites",
    title: "Ihre Website",
    description:
      "Individuelle Unternehmenswebsites, Landingpages und Redesigns, die Vertrauen schaffen und neue Kunden gewinnen.",
    items: [
      "Unternehmenswebsite",
      "Landingpages",
      "Onepager",
      "Website-Redesign",
    ],
    href: "/webdesign",
  },
  {
    id: "branding",
    title: "Ihr Markenauftritt",
    description:
      "Ein einheitlicher Markenauftritt sorgt für Wiedererkennung und Professionalität – online und darüber hinaus.",
    items: [
      "Corporate Design",
      "Farbwelt",
      "Logo",
      "E-Mail-Signaturen",
      "Social-Media-Grafiken",
    ],
    href: "/corporate-design",
  },
  {
    id: "visibility",
    title: "Ihre Sichtbarkeit",
    description:
      "Damit Kunden Ihr Unternehmen dort finden, wo sie nach Ihren Leistungen suchen.",
    items: [
      "Lokale SEO",
      "Google Unternehmensprofil",
      "Keyword-Recherche",
      "Landingpages",
    ],
    href: "/lokale-seo",
  },
  {
    id: "tools",
    title: "Ihre digitalen Prozesse",
    description:
      "Digitale Lösungen, die Ihren Arbeitsalltag vereinfachen und Anfragen effizienter machen.",
    items: [
      "Kontaktformulare",
      "Terminbuchung",
      "CRM",
      "Automatisierungen",
      "Newsletter",
    ],
    href: "/digitale-loesungen",
  },
  {
    id: "care",
    title: "Ihre Betreuung",
    description:
      "Auch nach dem Livegang bleibe ich Ihr Ansprechpartner und entwickle Ihre Website gemeinsam mit Ihrem Unternehmen weiter.",
    items: ["Wartung", "Updates", "Backups", "Hosting", "Support"],
    href: "/betreuung",
  },
];

/** @deprecated Import aus `@/data/projects` bevorzugen — bleibt für Home/Related kompatibel */
export { projects } from "./projects";

export const testimonials = [
  {
    quote:
      "Endlich eine Website, die unser Handwerk ernst nimmt — persönlich betreut und messbar besser auffindbar.",
    name: "Thomas M.",
    company: "Elektrotechnik Mager GmbH",
  },
  {
    quote:
      "Kein Agentur-Gerede, sondern klare Schritte. Das Erstgespräch allein hat schon mehr gebracht als Monate Baukasten.",
    name: "Sandra K.",
    company: "Regionales Dienstleistungsunternehmen",
  },
];

export const faqItems = [
  {
    question: "Was kostet eine professionelle Website?",
    answer:
      "Jedes Projekt ist individuell, daher gibt es keinen festen Pauschalpreis. Der Umfang, die gewünschten Funktionen und Ihre Anforderungen entscheiden über den Preis. Nach einem unverbindlichen Erstgespräch erhalten Sie ein transparentes Angebot, das genau zu Ihrem Projekt passt.",
  },
  {
    question: "Wie läuft ein Website-Projekt bei 319Webdesign ab?",
    answer:
      "Zu Beginn lernen wir Ihr Unternehmen und Ihre Ziele kennen. Anschließend entwickeln wir ein individuelles Konzept, gestalten das Design und setzen Ihre Website technisch um. Selbstverständlich sind Korrekturen möglich – wir arbeiten so lange gemeinsam daran, bis das Ergebnis Ihren Vorstellungen entspricht.",
  },
  {
    question: "Wie lange dauert die Erstellung einer Website?",
    answer:
      "Die meisten Projekte werden innerhalb von 3 bis 8 Wochen umgesetzt. Kleinere Websites sind häufig bereits nach 3 bis 5 Wochen online, größere Projekte benötigen je nach Umfang etwa 5 bis 8 Wochen.",
  },
  {
    question: "Benötige ich bereits Texte und Bilder?",
    answer:
      "Nein. Falls Sie noch keine passenden Inhalte haben, unterstütze ich Sie dabei. Gemeinsam finden wir passende Bilder und erstellen professionelle Texte, damit Ihre Website von Anfang an einen hochwertigen Eindruck hinterlässt.",
  },
  {
    question: "Kann ich meine Website später selbst bearbeiten?",
    answer:
      "Ja. WordPress-Websites lassen sich auf Wunsch einfach selbst pflegen. Gerne zeige ich Ihnen in einer persönlichen Einweisung, wie Sie Texte oder Bilder später eigenständig ändern können.",
  },
  {
    question: "Übernimmst du auch Wartung und Betreuung?",
    answer:
      "Ja. Auf Wunsch übernehme ich die technische Betreuung Ihrer Website. Das Wartungspaket beinhaltet Updates, Backups sowie bis zu zwei Arbeitsstunden pro Monat für kleinere Änderungen oder Anpassungen. Eine Wartung ist nicht verpflichtend, wird jedoch empfohlen, damit Ihre Website langfristig sicher und aktuell bleibt.",
  },
  {
    question: "Kannst du auch bestehende Websites überarbeiten?",
    answer:
      "Ja. Ich überarbeite bestehende Websites, modernisiere das Design und übernehme auf Wunsch vorhandene Inhalte. Auch der Umzug auf ein neues System oder die technische Migration gehören dazu.",
    links: [
      { label: "Website neu aufbauen", href: "/website-relaunch" },
      { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    ],
  },
  {
    question: "Ist Suchmaschinenoptimierung (SEO) bereits enthalten?",
    answer:
      "Ja. Jede Website wird technisch für Suchmaschinen optimiert und mit den wichtigsten SEO-Grundlagen erstellt. Dazu gehören unter anderem eine saubere Seitenstruktur, schnelle Ladezeiten und eine suchmaschinenfreundliche Umsetzung. Umfangreichere SEO-Maßnahmen, wie lokale Suchmaschinenoptimierung oder langfristige Strategien, können zusätzlich umgesetzt werden.",
    links: [
      { label: "Lokale Suchmaschinenoptimierung", href: "/lokale-seo" },
      {
        label: "Suchmaschinenoptimierung in Darmstadt",
        href: "/seo-darmstadt",
      },
    ],
  },
];

export const problems = [
  {
    title: "Der erste Eindruck",
    text: "Eine veraltete Website kostet Vertrauen – noch bevor ein Besucher Kontakt aufnimmt.",
  },
  {
    title: "Die Sichtbarkeit",
    text: "Wer bei Google kaum gefunden wird, verliert potenzielle Kunden an die Konkurrenz.",
  },
  {
    title: "Das Ergebnis",
    text: "Eine gute Website überzeugt nicht nur optisch, sondern unterstützt Ihr Unternehmen dabei, neue Anfragen zu gewinnen.",
  },
];

export const whyPoints = [
  {
    title: "Persönliche Betreuung",
    text: "Sie sprechen während des gesamten Projekts direkt mit mir – von der ersten Idee bis zum Livegang. Keine wechselnden Ansprechpartner und keine anonymen Prozesse.",
  },
  {
    title: "SEO von Anfang an",
    text: "Eine gute Website muss nicht nur gut aussehen. Inhalte, Struktur und Technik werden von Beginn an so aufgebaut, dass Google sie optimal verstehen kann.",
  },
  {
    title: "Individuelles Design",
    text: "Keine Baukastensysteme. Keine fertigen Templates. Jede Website wird individuell für Ihr Unternehmen entwickelt.",
  },
  {
    title: "Performance",
    text: "Kurze Ladezeiten, moderne Technologien und saubere Entwicklung sorgen für eine Website, die langfristig überzeugt.",
  },
  {
    title: "Langfristige Betreuung",
    text: "Auch nach dem Livegang bleibe ich Ihr Ansprechpartner für Weiterentwicklungen, Wartung und Fragen rund um Ihre Website.",
  },
];
