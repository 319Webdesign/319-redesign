import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import {
  firmenwebsitePriceLabel,
  inquiries,
  mailtoHref,
} from "@/data/offers";

export const relaunchMeta = {
  title:
    "Website-Relaunch · Bestehende Website überarbeiten lassen · 319Webdesign",
  description:
    "Website-Relaunch für Handwerk und Unternehmen in Darmstadt und Rhein-Main: neues Design, mobile Optimierung und technische Umstellung mit Weiterleitungen. Transparent ab 1.340 € bei vergleichbarem Umfang.",
  canonical: "/website-relaunch",
  ogTitle: "Website-Relaunch · 319Webdesign",
  ogDescription:
    "Bestehende Website modernisieren: Design, Struktur und Technik – persönlich umgesetzt mit Vorher-Nachher-Beispielen aus echten Projekten.",
} as const;

export const relaunchPageHero = {
  eyebrow: "Website-Relaunch",
  title: "Ihre Website kann mehr. Zeit für einen Neustart.",
  titleLines: [
    "Ihre Website",
    "kann mehr.",
    "Zeit für einen Neustart.",
  ],
  lead: "Ich modernisiere bestehende Websites für Handwerksbetriebe und Unternehmen – mit einem neuen Design, klaren Inhalten und einer modernen technischen Grundlage.",
  primaryCta: "Relaunch besprechen",
  primaryHref: contactLeistungOnly("relaunch", "relaunch"),
  secondaryCta: "Vorher & Nachher ansehen",
  secondaryHref: "#vorher-nachher",
} as const;

export const relaunchHeroCopyClassName =
  "mx-auto max-w-[38rem] text-center lg:mx-0 lg:max-w-none lg:pr-6 lg:text-left xl:pr-10";

export const relaunchHeroTitleClassName = "!text-wrap max-w-none";

export const relaunchHeroLeadClassName =
  "mx-auto max-w-[30rem] sm:max-w-[32rem] lg:mx-0 lg:max-w-[33.75rem]";

export const relaunchHeroContainerClassName =
  "py-10 sm:py-11 lg:min-h-[34rem] lg:py-14 xl:min-h-[35.5rem] xl:py-16";

export const relaunchHeroGridClassName =
  "lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-8 xl:gap-10";

export const relaunchHeroSectionClassName = "overflow-visible";

export const relaunchHeroAsideClassName =
  "lg:relative lg:flex lg:min-h-[25rem] lg:items-center lg:justify-center lg:overflow-visible lg:py-4 xl:min-h-[27rem]";

export const relaunchProblems = {
  eyebrow: "Zeit für Veränderung?",
  title: "Wann lohnt sich ein Website-Relaunch?",
  lead: "Ihre Website sollte die Qualität Ihres Unternehmens widerspiegeln. Diese Anzeichen sprechen dafür, den bestehenden Auftritt zu überarbeiten.",
  items: [
    {
      title: "Veraltetes Design",
      description:
        "Ihr Unternehmen hat sich weiterentwickelt, Ihre Website ist jedoch stehen geblieben.",
    },
    {
      title: "Wenige Anfragen",
      description:
        "Ihre Website wird besucht, aber nur selten nehmen Interessenten Kontakt auf.",
    },
    {
      title: "Schlechte mobile Darstellung",
      description:
        "Auf dem Smartphone sind Texte, Bilder oder Menüs nur schwer zu bedienen.",
    },
    {
      title: "Lange Ladezeiten",
      description:
        "Besucher müssen warten, bevor sie Ihre Leistungen kennenlernen können.",
    },
    {
      title: "Schlechte Auffindbarkeit",
      description:
        "Bei wichtigen Suchanfragen finden potenzielle Kunden vor allem Ihre Wettbewerber.",
    },
    {
      title: "Umständliche Pflege",
      description:
        "Schon kleine Änderungen an Ihrer Website kosten unnötig viel Zeit.",
    },
  ],
} as const;

export const relaunchBeforeAfter = {
  sectionId: "vorher-nachher",
  eyebrow: "Der Unterschied",
  title: "So viel kann ein Relaunch verändern.",
  lead: "Verschieben Sie den Regler und vergleichen Sie den ursprünglichen Internetauftritt mit der überarbeiteten Website.",
  before: {
    src: "/tierhotel-vorher.png",
    alt: "Vorher: älterer Webauftritt von Tierhotel Rhein-Main",
  },
  after: {
    src: "/tierhotel-header.png",
    alt: "Nachher: überarbeitete Website von Tierhotel Rhein-Main",
  },
  projectName: "Tierhotel Rhein-Main",
  projectDescription:
    "Der bisherige Auftritt wirkte veraltet und vermittelte zu wenig Vertrauen. Leistungen, Ablauf und Kontakt sollten klar erkennbar werden – bei einem regional stark nachgefragten Angebot.",
  improvements: [
    "Übersichtliche Struktur für Leistungen, Ablauf und Kontakt",
    "Zeitgemäßes Design mit professionellem erstem Eindruck",
    "Responsive Umsetzung für Smartphone, Tablet und Desktop",
  ] as const,
  projectHref: "/portfolio/tierhotel-rhein-main",
} as const;

export const relaunchFeatures = {
  eyebrow: "Das wird verbessert",
  title: "Ein Relaunch ist mehr als ein neues Design.",
  rows: [
    {
      id: "design",
      title: "Ein Auftritt, der wieder zu Ihnen passt.",
      description:
        "Ich entwickle ein neues Erscheinungsbild, das Ihre Leistungen, Ihre Zielgruppe und die Identität Ihres Unternehmens berücksichtigt.",
      bullets: [
        "Individuelle Gestaltung",
        "Moderne Typografie",
        "Übersichtliche Navigation",
      ],
      image: {
        src: "/portfolio/desktop/heinerfilm.webp",
        alt: "Desktop-Vorschau der Website von Heinerfilm",
        width: 1920,
        height: 1200,
      },
    },
    {
      id: "mobile",
      title: "Überzeugend auf jedem Bildschirm.",
      description:
        "Die neue Website wird so aufgebaut, dass Ihre Kunden auch unterwegs schnell die passenden Informationen finden.",
      bullets: [
        "Responsive Darstellung",
        "Intuitive Bedienung",
        "Optimierte Bildgrößen",
      ],
      variant: "phones",
    },
    {
      id: "structure",
      title: "Schneller von der Suche zur Anfrage.",
      description:
        "Bestehende Inhalte werden gemeinsam geprüft, sinnvoll strukturiert und bei Bedarf überarbeitet. Besucher finden leichter den Weg zu Ihren Leistungen.",
      bullets: [
        "Verständliche Leistungsseiten",
        "Klare Seitenstruktur",
        "Gezielte Kontaktmöglichkeiten",
      ],
      image: {
        src: "/portfolio/desktop/mager.webp",
        alt: "Leistungsübersicht auf der Website von Elektrotechnik Mager",
        width: 1920,
        height: 1200,
      },
    },
    {
      id: "seo",
      title: "Bestehende Sichtbarkeit im Blick behalten.",
      description:
        "Beim Relaunch berücksichtige ich bestehende URLs, relevante Inhalte und technische SEO-Grundlagen, damit der Übergang zur neuen Website möglichst reibungslos gelingt.",
      bullets: [
        "Überprüfung bestehender URLs",
        "Einrichtung notwendiger Weiterleitungen",
        "Übernahme relevanter Metadaten",
      ],
      variant: "seo",
      link: { href: "/lokale-seo", label: "Mehr über lokale SEO" },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const relaunchReferencesSection = {
  eyebrow: "Kundenreferenz",
  title: "Das sagt mein Kunde zum Relaunch.",
  portfolioLabel: "Alle Referenzen entdecken",
  portfolioHref: "/portfolio",
  projectIds: ["tierhotel"] as const,
} as const;

export const relaunchOfferSection = {
  eyebrow: "Transparente Kosten",
  title: "Was kostet ein Website-Relaunch?",
  lead: "Die Kosten hängen davon ab, welche Inhalte übernommen werden können und welche Funktionen Sie zukünftig benötigen.",
  priceFactorsTitle: "Was beeinflusst den Preis?",
  priceFactors: [
    "Umfang der bestehenden Website",
    "Anzahl der Unterseiten",
    "Übernahme und Überarbeitung von Inhalten",
    "Bestehende technische Funktionen",
    "Migration und Weiterleitungen",
    "Zusätzliche individuelle Anforderungen",
  ],
  offerTitle: "Relaunch einer Firmenwebsite",
  priceLabel: firmenwebsitePriceLabel,
  priceNote:
    "Bei vergleichbarem Leistungsumfang gelten die Preise einer neuen Firmenwebsite. Zusätzliche Migrationen und Sonderfunktionen werden individuell berücksichtigt.",
  inquiry: inquiries.relaunch,
  ctaLabel: "Relaunch anfragen",
  trustLine:
    "Sie erhalten vor Projektbeginn ein transparentes Angebot.",
} as const;

export const relaunchProcessContent = {
  eyebrow: "Die Zusammenarbeit",
  title: "So entsteht Ihre neue Website.",
  lead: "Ein klarer Ablauf von der Bestandsaufnahme bis zur Veröffentlichung – persönlich abgestimmt und mit transparenten Festpreisen, wo der Umfang es zulässt.",
  steps: [
    {
      title: "Bestandsaufnahme",
      description:
        "Wir prüfen Ihre bestehende Website und besprechen, was erhalten bleiben und was verbessert werden soll.",
    },
    {
      title: "Konzeption und Design",
      description:
        "Ich entwickle die neue Seitenstruktur und ein passendes Design für Ihr Unternehmen.",
    },
    {
      title: "Umsetzung und Prüfung",
      description:
        "Die neue Website entsteht in einer separaten Testumgebung. Sie können das Ergebnis vor der Veröffentlichung prüfen.",
    },
    {
      title: "Veröffentlichung",
      description:
        "Nach Ihrer Freigabe erfolgt die technische Umstellung. Anschließend werden die wichtigsten Funktionen und Weiterleitungen überprüft.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const relaunchProcessCta = {
  label: "Relaunch gemeinsam planen",
  href: contactLeistungOnly("relaunch", "relaunch"),
} as const;

export const relaunchFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zum Website-Relaunch.",
} as const;

export const relaunchPageFaq: FaqItem[] = [
  {
    question: "Wann lohnt sich ein Website-Relaunch?",
    answer:
      "Wenn Technik, Struktur oder Auftritt nicht mehr zu Ihrem Unternehmen passen und punktuelle Korrekturen das nicht lösen. Typische Anlässe sind veraltete Systeme, eine schwache mobile Darstellung oder Leistungen, die auf der Website kaum zu finden sind.",
    links: [{ label: "Website gezielt verbessern", href: "/website-optimierung" }],
  },
  {
    question: "Was kostet die Überarbeitung meiner Website?",
    answer:
      "Bei vergleichbarem Leistungsumfang startet die Firmenwebsite ab 1.340 €. Es gibt keinen separaten pauschalen Aufpreis für den Relaunch. Zusätzliche Migration, viele Weiterleitungen oder der Nachbau von Funktionen kalkuliere ich nach Sichtung der bestehenden Website.",
    links: [{ label: "Firmenwebsite", href: "/webdesign" }],
  },
  {
    question: "Kann meine bisherige Domain erhalten bleiben?",
    answer:
      "Ja. In der Regel bleibt Ihre Domain unverändert. Wir richten die neue Website darunter ein und kümmern uns bei Bedarf um DNS-Einstellungen mit Ihrem Hoster.",
  },
  {
    question: "Bleibt meine Website während der Erstellung online?",
    answer:
      "Ja. Die bisherige Website bleibt in der Regel erreichbar, während die neue Version in einer Testumgebung entsteht. Erst nach Ihrer Freigabe erfolgt die Umstellung.",
  },
  {
    question: "Was passiert mit meinen bestehenden Google-Rankings?",
    answer:
      "Garantieren lässt sich das nicht. Bei größeren Umbauten können Rankings vorübergehend schwanken. Mit sauberen Weiterleitungen, erhaltenen Inhalten und einer durchdachten Struktur lässt sich das Risiko jedoch deutlich senken.",
    links: [
      {
        label: "Ratgeber: Relaunch ohne SEO-Verluste",
        href: "/ratgeber/website-relaunch-ohne-seo-verluste",
      },
    ],
  },
  {
    question: "Können vorhandene Texte und Bilder übernommen werden?",
    answer:
      "Brauchbare Inhalte übernehme ich, soweit sie zum neuen Auftritt passen. Fehlende Texte, neue Bilder oder stark überarbeitete Leistungsseiten besprechen wir vorab transparent.",
  },
  {
    question: "Kann meine WordPress-Website überarbeitet werden?",
    answer:
      "Das hängt vom vereinbarten Umfang und der technischen Basis ab. Nach einer Bestandsaufnahme entscheiden wir gemeinsam, ob eine Überarbeitung im bestehenden System sinnvoll ist oder ein Neustart die bessere Lösung ist.",
  },
  {
    question: "Wie lange dauert ein Relaunch?",
    answer:
      "Je nach Umfang, vorhandenen Inhalten und Rückmeldungen planen wir in der Regel mehrere Wochen bis etwa zwei Monate. Den Zeitplan besprechen wir zu Beginn offen.",
  },
  {
    question: "Kann ich anschließend meine Inhalte selbst bearbeiten?",
    answer:
      "Das hängt vom gewählten System und vereinbarten Umfang ab. Bei einem CMS wie WordPress können Sie Texte und Bilder nach einer Einweisung selbst pflegen. Welche Bereiche das umfasst, legen wir vorab fest.",
    links: [{ label: "Betreuung", href: "/betreuung" }],
  },
];

export const relaunchContact = {
  title: "Was lässt sich an Ihrer Website verbessern?",
  lead: "Schicken Sie mir den Link zu Ihrer bestehenden Website. Gemeinsam besprechen wir, welche Verbesserungen für Ihr Unternehmen sinnvoll sind.",
  primaryLabel: "Website besprechen",
  primaryHref: contactLeistungOnly("relaunch", "relaunch"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Kostenlos und unverbindlich.",
} as const;

export const relaunchContextLinks = {
  title: "Weitere passende Leistungen",
  links: [
    { label: "Website erstellen lassen", href: "/webdesign" },
    { label: "Landingpage erstellen lassen", href: "/landingpage-erstellen-lassen" },
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Betreuung und Wartung", href: "/betreuung" },
    { label: "Referenzen", href: "/portfolio" },
    { label: "Kontakt", href: contactLeistungOnly("relaunch", "relaunch") },
  ],
} as const;