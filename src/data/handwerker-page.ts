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

export const handwerkerPageHero = {
  eyebrow: "Webdesign für Handwerker",
  title: "Webdesign für Handwerker, die online überzeugen wollen.",
  titleLines: [
    "Webdesign für ",
    "Handwerker, die online ",
    "überzeugen wollen.",
  ],
  lead: "Ich erstelle professionelle Websites für Handwerksbetriebe, die regional gefunden werden, ihre Arbeit überzeugend präsentieren und neue Kunden sowie Mitarbeiter erreichen möchten.",
  regionLine:
    "Persönliche Betreuung aus Trebur für Darmstadt und das Rhein-Main-Gebiet.",
  priceHint: "Individuelle Website ab 890 €",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "handwerker"),
  secondaryCta: "Handwerker-Projekte ansehen",
  secondaryHref: "#referenzen",
} as const;

export const handwerkerHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const handwerkerHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.375rem,3.35vw,3.75rem)] !leading-[1.1]";

export const handwerkerHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const handwerkerHeroGridClassName =
  "lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-12 xl:gap-14";

export const handwerkerHeroAsideClassName =
  "lg:flex lg:min-w-0 lg:items-center lg:justify-end lg:overflow-visible lg:pl-2 lg:py-2 xl:pl-4";

export const handwerkerHeroSectionClassName = "overflow-visible";

export const handwerkerClientLogosLead =
  "Handwerksbetriebe und weitere Unternehmen, die auf 319Webdesign vertrauen";

export const handwerkerClientLogos = [
  clientLogos[0],
  clientLogos[1],
  ...clientLogos.slice(2),
] as const;

export const handwerkerProblems = {
  eyebrow: "Kommt Ihnen das bekannt vor?",
  title: "Sie kümmern sich um Ihr Handwerk. Ihre Website bleibt liegen?",
  items: [
    {
      title: "Keine Zeit für die eigene Website",
      description:
        "Zwischen Baustellen, Kunden und Angeboten bleibt wenig Zeit, sich auch noch um die Website zu kümmern.",
    },
    {
      title: "Die besten Arbeiten sieht kaum jemand",
      description:
        "Sie setzen täglich hochwertige Projekte um. Auf Ihrer Website ist davon allerdings wenig zu sehen.",
    },
    {
      title: "Andere Betriebe werden zuerst gefunden",
      description:
        "Potenzielle Kunden suchen nach einem Handwerker in Ihrer Umgebung und landen bei der Konkurrenz.",
    },
  ],
} as const;

export const handwerkerFeatures = {
  eyebrow: "Ihre Handwerker-Website",
  title: "Was eine gute Handwerker-Website ausmacht.",
  rows: [
    {
      id: "leistungen",
      title: "Zeigen Sie, was Ihr Betrieb kann.",
      description:
        "Von der einzelnen Reparatur bis zum kompletten Bauprojekt – Ihre Kunden erkennen auf Anhieb, welche Arbeiten Sie übernehmen.",
      bullets: [
        "Übersichtliche Leistungsseiten",
        "Verständliche Leistungsbeschreibungen",
        "Individuelle Gestaltung passend zum Betrieb",
      ],
      image: {
        src: "/portfolio/desktop/hofmann.webp",
        alt: "Leistungsübersicht auf der Website von Baudienstleistungen Hofmann",
        width: 1920,
        height: 1200,
        objectPosition: "center 18%",
      },
    },
    {
      id: "referenzen",
      title: "Ihre Arbeit spricht für sich.",
      description:
        "Mit echten Projektbildern und ausgewählten Referenzen zeigen Sie Interessenten bereits vor dem ersten Gespräch, welche Qualität sie erwarten dürfen.",
      bullets: [
        "Hochwertige Projektgalerien",
        "Darstellung abgeschlossener Arbeiten",
        "Vorher-Nachher-Vergleiche nach Vereinbarung",
      ],
      image: {
        src: "/case-hofmann.png",
        alt: "Projektübersicht auf der Website von Baudienstleistungen Hofmann",
        width: 1920,
        height: 1080,
        tall: true,
        objectPosition: "center 36%",
      },
    },
    {
      id: "mobile",
      title: "Auch unterwegs schnell erreichbar.",
      description:
        "Viele Interessenten suchen direkt mit dem Smartphone nach einem passenden Handwerksbetrieb. Ihre Website macht die Kontaktaufnahme besonders einfach.",
      bullets: [
        "Responsive Darstellung",
        "Direkter Anruf per Fingertipp",
        "Kurze Kontaktwege",
      ],
      variant: "phones",
      devicePreview: {
        desktop: {
          src: "/portfolio/desktop/hofmann.webp",
          alt: "Desktop-Ansicht der Website von Baudienstleistungen Hofmann",
          width: 1920,
          height: 1200,
        },
        mobile: {
          src: "/portfolio/mobile/hofmann.webp",
          alt: "Mobile Ansicht der Website von Baudienstleistungen Hofmann",
          width: 780,
          height: 1688,
        },
      },
      devicePreviewClassName: "max-w-xl sm:max-w-2xl",
    },
    {
      id: "anfrage",
      title: "Vom Website-Besucher zur Projektanfrage.",
      description:
        "Ein übersichtliches Kontaktformular kann bereits die wichtigsten Informationen zum geplanten Vorhaben abfragen.",
      bullets: [
        "Auswahl der gewünschten Leistung",
        "Beschreibung des Bauvorhabens",
        "Kontaktdaten und Einsatzort",
      ],
      variant: "handwerker-form",
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const handwerkerReferencesSection = {
  sectionId: "referenzen",
  eyebrow: "Aus der Praxis",
  title: "Websites für echte Handwerksbetriebe.",
  portfolioHref: "/portfolio",
  portfolioLabel: "Alle Referenzen entdecken",
  projects: [
    {
      slug: "elektrotechnik-betrieb" as const,
      description:
        "Elektrotechnik Mager aus Groß-Gerau hat eigene Seiten für Starkstrom, Schwachstrom sowie Modernisierung und Wartung. Anfragen laufen über ein Kontaktformular. Bewerbungen haben einen eigenen Karrierebereich, getrennt von Kundenanfragen.",
      deliverables: [
        "Eigene Leistungsseiten für Starkstrom, Schwachstrom und Modernisierung",
        "Karrierebereich mit eigenem Bewerbungsweg",
        "Kontaktformular für Kundenanfragen",
      ],
    },
    {
      slug: "baudienstleistungen-hofmann" as const,
      description:
        "Baudienstleistungen Hofmann aus Reinheim hat eigene Seiten für Rohbau und Beton, Umbau, Erdarbeiten, Sonderprojekte und den mobilen Kranservice. Abgeschlossene Bauprojekte sind einzeln dokumentiert, der Weg zur Anfrage bleibt kurz.",
      deliverables: [
        "Eigene Seiten je Bauleistung, inklusive Kranservice",
        "Einzelne Projektseiten zu abgeschlossenen Arbeiten",
        "Kurzer Weg zur Projektanfrage per Telefon oder Kontakt",
      ],
    },
  ],
} as const;

export const handwerkerCareerSection = {
  eyebrow: "Mitarbeiter gewinnen",
  title: "Ihre Website kann auch bei der Mitarbeitersuche helfen.",
  lead: "Zeigen Sie potenziellen Mitarbeitern, was Ihren Betrieb als Arbeitgeber auszeichnet. Mit einer eigenen Karriereseite und einem unkomplizierten Bewerbungsformular erleichtern Sie den ersten Kontakt.",
  points: [
    "Individuelle Karriereseite",
    "Darstellung offener Stellen",
    "Vorstellung des Teams",
    "Digitale Bewerbungsformulare",
    "Mobil optimierte Bewerbung",
  ],
  note: "Ein umfangreicher Karrierebereich ist eine optionale Zusatzleistung – je nach Umfang im Paket Business oder separat vereinbart.",
  ctaLabel: "Karriereseite besprechen",
  ctaHref: contactLeistungOnly("webdesign", "handwerker"),
  image: {
    src: "/portfolio/mobile/mager.webp",
    alt: "Karrierebereich auf der Website von Elektrotechnik Mager",
    width: 780,
    height: 1688,
    objectPosition: "center 40%",
  },
} as const;

export const handwerkerLocalSeoSection = {
  eyebrow: "Lokale Suchmaschinenoptimierung",
  title: "Dort gefunden werden, wo Ihre Kunden suchen.",
  lead: "Ob Elektriker in Darmstadt, Maler in Groß-Gerau oder ein Bauunternehmen im Rhein-Main-Gebiet – ich berücksichtige bei der Erstellung Ihrer Website die Leistungen und Einsatzgebiete Ihres Betriebs.",
  bullets: [
    "Regionale Suchbegriffe",
    "Strukturierte Leistungsseiten",
    "Technische SEO-Grundlagen",
    "Google Unternehmensprofil nach Vereinbarung",
  ],
  link: { label: "Mehr über lokale SEO", href: "/lokale-seo" },
  disclaimer:
    "Weiterführende lokale SEO-Betreuung und die Optimierung des Google Unternehmensprofils sind eigene Leistungen – nicht automatisch im Website-Paket enthalten.",
} as const;

export const handwerkerPricingSection = {
  id: "preise",
  eyebrow: "Transparente Preise",
  title: "Was kostet eine Website für Handwerker?",
  lead: "Drei klare Pakete – mit Festpreisen, wo der Umfang es zulässt. Karrierebereiche, erweiterte Galerien oder laufende SEO-Betreuung besprechen wir separat.",
  comparisonLabel: "Alle Leistungen im Detail vergleichen",
} as const;

const handwerkerPackageImages: Record<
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
    src: "/hero/hofmann-preview.webp",
    alt: "Designbeispiel: kompakte Handwerker-Website – Baudienstleistungen Hofmann",
    width: 1600,
    height: 1000,
    objectPosition: "center 20%",
  },
  firmenwebsite: {
    src: "/case-hofmann.png",
    alt: "Designbeispiel: Firmenwebsite mit Leistungen – Baudienstleistungen Hofmann",
    width: 1920,
    height: 1080,
    objectPosition: "center 32%",
  },
  business: {
    src: "/case-etm.png",
    alt: "Designbeispiel: umfangreicher Betriebsauftritt – Elektrotechnik Mager",
    width: 1897,
    height: 867,
    objectPosition: "center 48%",
  },
};

const handwerkerPackageDescriptions: Record<
  (typeof homePricingPackages)[number]["id"],
  string
> = {
  landingpage:
    "Für kleinere Betriebe und Selbstständige, die ihre wichtigsten Leistungen kompakt präsentieren möchten.",
  firmenwebsite:
    "Für Handwerksbetriebe mit mehreren Leistungen, Referenzen und einer ausführlichen Unternehmensvorstellung.",
  business:
    "Für umfangreiche Betriebswebsites mit individuellen Funktionen, Karrierebereichen und zusätzlichen Leistungsseiten.",
};

export const handwerkerPricingPackages = homePricingPackages.map((pkg) => ({
  ...pkg,
  description: handwerkerPackageDescriptions[pkg.id],
  image: handwerkerPackageImages[pkg.id],
  inquiry: inquiries.handwerker,
  ctaLabel: "Unverbindlich anfragen",
  href: contactWebdesignPaket(pkg.id, "handwerker"),
  inquiryHref: contactWebdesignPaket(pkg.id, "handwerker"),
}));

export const handwerkerPricingExtras = [
  "Karrierebereich",
  "Erweiterte Projektgalerie",
  "Individuelle Anfrageformulare",
  "Weitere Standortseiten",
  "Laufende SEO-Betreuung",
] as const;

export const handwerkerProcessContent = {
  eyebrow: "So funktioniert es",
  title: "Ihre neue Website in drei Schritten.",
  lead: "Sie konzentrieren sich auf Ihren Betrieb – ich übernehme Gestaltung und Umsetzung. Dabei haben Sie durchgehend einen direkten Ansprechpartner.",
  steps: [
    {
      title: "Kennenlernen",
      description:
        "Sie erzählen mir von Ihrem Betrieb, Ihren Leistungen und Ihren Vorstellungen. Gemeinsam klären wir den benötigten Umfang.",
    },
    {
      title: "Gestaltung und Umsetzung",
      description:
        "Ich übernehme die Gestaltung und technische Umsetzung. Vorhandene Bilder und Informationen arbeite ich in die Website ein.",
    },
    {
      title: "Veröffentlichung",
      description:
        "Nach Ihrer Freigabe geht Ihre neue Website online. Auf Wunsch kümmere ich mich anschließend auch um die weitere Betreuung.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const handwerkerProcessCta = {
  label: "Kostenloses Erstgespräch",
  href: contactLeistungOnly("webdesign", "handwerker"),
} as const;

export const handwerkerAbout = {
  eyebrow: "Persönliche Betreuung",
  title: "Ein Ansprechpartner für Ihre gesamte Website.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur. Ich unterstütze Handwerksbetriebe dabei, ihre tägliche Arbeit auch online professionell zu präsentieren.",
    "Sie sprechen direkt mit mir – vom ersten Gespräch bis zur Veröffentlichung Ihrer Website.",
  ],
  highlights: [
    "Persönlicher Ansprechpartner",
    "Verständliche Abstimmung",
    "Fokus auf Handwerk und Region",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} as const;

export const handwerkerFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zur Handwerker-Website.",
} as const;

export const handwerkerFaqTitle = handwerkerFaqSection.title;

export const handwerkerPageFaq: FaqItem[] = [
  {
    question: "Was kostet eine Website für einen Handwerksbetrieb?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Umfangreichere Betriebswebsites mit Karrierebereich, zusätzlichen Leistungsseiten oder individuellen Formularen kalkuliere ich als Business-Website auf Anfrage. Nach dem Erstgespräch erhalten Sie ein transparentes Angebot für den vereinbarten Umfang.",
    links: [{ label: "Preise ansehen", href: "/webdesign-handwerker#preise" }],
  },
  {
    question: "Wie lange dauert die Erstellung?",
    answer:
      "Kompakte Websites sind oft in etwa 3 bis 6 Wochen online. Größere Projekte mit mehr Seiten, Karrierebereich oder aufwendigen Inhalten dauern entsprechend länger – abhängig von Umfang, Bildmaterial und Abstimmungsaufwand.",
  },
  {
    question: "Muss ich die Texte selbst schreiben?",
    answer:
      "Sie kennen Ihren Betrieb am besten. Auf dieser Grundlage strukturiere und formuliere ich die Inhalte für Ihre Website. Wichtig sind Ihre Angaben zu Leistungen, Einsatzgebiet und Besonderheiten – daraus entstehen verständliche Texte für Ihre Zielgruppe.",
  },
  {
    question: "Welche Bilder werden benötigt?",
    answer:
      "Am überzeugendsten wirken Fotos Ihrer realen Arbeiten: abgeschlossene Projekte, Team, Fahrzeuge oder Baustellen, soweit datenschutzrechtlich und für Sie vertretbar. Fehlen passende Aufnahmen, besprechen wir Alternativen und einen sinnvollen Aufbau.",
  },
  {
    question: "Kann ich später selbst Projekte hinzufügen?",
    answer:
      "Das hängt vom vereinbarten System ab. Bei WordPress oder einem vergleichbaren CMS können Texte und Bilder oft selbst gepflegt werden – inklusive Einweisung. Welche Bereiche Sie eigenständig pflegen, legen wir vor Projektstart fest.",
    links: [{ label: "Website-Betreuung", href: "/betreuung" }],
  },
  {
    question: "Kann meine bestehende Website überarbeitet werden?",
    answer:
      "Ja. Ich prüfe, ob Ihre bestehende Seite verbessert oder ein Relaunch sinnvoller ist. Das hängt von Technik, Struktur und Ihren Zielen ab.",
    links: [
      { label: "Website-Relaunch", href: "/website-relaunch" },
      { label: "Website-Optimierung", href: "/website-optimierung" },
    ],
  },
  {
    question: "Kann ich über die Website Mitarbeiter suchen?",
    answer:
      "Ja, mit einem eigenen Karrierebereich: offene Stellen, Einblicke in Ihren Betrieb und eine kurze Bewerbung am Smartphone. Ein umfangreicher Karrierebereich ist je nach Paket eine Zusatzleistung – Beispiel: Elektrotechnik Mager im Portfolio.",
    links: [
      {
        label: "Projekt Elektrotechnik Mager",
        href: "/portfolio/elektrotechnik-betrieb",
      },
    ],
  },
  {
    question: "Wie werde ich bei Google in meiner Region gefunden?",
    answer:
      "In jedem Website-Paket sind SEO-Grundlagen enthalten: klare Seitentitel, strukturierte Leistungsseiten und verständliche Inhalte mit regionalem Bezug. Weiterführende lokale SEO und das Google Unternehmensprofil sind separate Leistungen.",
    links: [
      { label: "Lokale SEO", href: "/lokale-seo" },
      { label: "SEO in Darmstadt", href: "/seo-darmstadt" },
    ],
  },
  {
    question: "Wer kümmert sich nach der Veröffentlichung?",
    answer:
      "Auf Wunsch übernehme ich Updates, technische Betreuung und kleinere Anpassungen im Rahmen einer Website-Betreuung. Hosting und Domain besprechen wir im Erstgespräch.",
    links: [{ label: "Betreuung und Wartung", href: "/betreuung" }],
  },
];

export const handwerkerContextLinks = {
  title: "Passende Leistungen für Ihren Betrieb",
  links: [
    { label: "Webdesign", href: "/webdesign" },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Google Unternehmensprofil", href: "/leistungen/google-unternehmensprofil" },
    { label: "Ratgeber Handwerker-Website", href: "/ratgeber/was-braucht-eine-handwerker-website" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const handwerkerContact = {
  title: "Zeigen Sie online, was Ihr Handwerk ausmacht.",
  lead: "Lassen Sie uns gemeinsam besprechen, welche Website zu Ihrem Betrieb, Ihren Leistungen und Ihrem Budget passt.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactLeistungOnly("webdesign", "handwerker"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Transparente Festpreise",
} as const;