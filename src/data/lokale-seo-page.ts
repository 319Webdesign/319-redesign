import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";

export const lokaleSeoPageHero = {
  eyebrow: "Lokale Suchmaschinenoptimierung",
  title:
    "Bei Google gefunden werden. Genau dort, wo Ihre Kunden suchen.",
  titleLines: [
    "Bei Google gefunden werden.",
    "Genau dort, wo Ihre",
    "Kunden suchen.",
  ],
  lead: "Ich verbessere die lokale Sichtbarkeit Ihrer Website bei Google – für Handwerk, Dienstleister und regionale Unternehmen in Rhein-Main. Persönlich, transparent und ohne Ranking-Versprechen.",
  priceHint: "Einmalig ab 490 € · Betreuung ab 99 €/Monat",
  primaryCta: "Kostenloses SEO-Erstgespräch",
  primaryHref: contactLeistungOnly("seo", "lokale-seo"),
  secondaryCta: "Pakete & Preise ansehen",
  secondaryHref: "#preise",
} as const;

export const lokaleSeoHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const lokaleSeoHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.375rem,3.35vw,3.75rem)] !leading-[1.1] [&_span]:text-pretty";

export const lokaleSeoHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const lokaleSeoHeroGridClassName =
  "lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:items-center lg:gap-10 xl:gap-12";

export const lokaleSeoHeroAsideClassName =
  "lg:flex lg:items-center lg:justify-center lg:overflow-visible lg:py-3";

export const lokaleSeoHeroSectionClassName = "overflow-visible";

export const lokaleSeoFaqTitleClassName =
  "max-w-none text-balance sm:max-w-none lg:max-w-none lg:text-[clamp(1.75rem,2.2vw,2.35rem)] lg:whitespace-normal xl:whitespace-nowrap";

export const lokaleSeoBenefits = {
  eyebrow: "Lokal sichtbar werden",
  title: "Ihre Kunden suchen bereits nach Ihnen.",
  lead: "Wenn Menschen einen Handwerker oder Dienstleister benötigen, beginnt die Suche häufig bei Google. Entscheidend ist, ob Ihr Unternehmen dabei gefunden wird.",
  items: [
    {
      title: "Bei Google sichtbar werden",
      description:
        "Verbessern Sie die Voraussetzungen dafür, dass potenzielle Kunden Ihre Leistungen bei relevanten Suchanfragen entdecken.",
    },
    {
      title: "Kunden aus Ihrer Region erreichen",
      description:
        "Richten Sie Ihre Website gezielt auf die Orte aus, in denen Sie Ihre Leistungen tatsächlich anbieten.",
    },
    {
      title: "Vertrauen aufbauen",
      description:
        "Aktuelle Unternehmensinformationen, aussagekräftige Bilder und echte Bewertungen erleichtern Interessenten die Entscheidung für Ihren Betrieb.",
    },
  ],
} as const;

export const lokaleSeoFeatures = {
  eyebrow: "Meine SEO-Leistungen",
  title: "So verbessere ich Ihre lokale Sichtbarkeit.",
  rows: [
    {
      id: "keywords",
      title: "Verstehen, wonach Ihre Kunden suchen.",
      description:
        "Ich untersuche, welche Suchbegriffe für Ihre Leistungen und Ihre Region relevant sind. Diese Erkenntnisse bilden die Grundlage für die Optimierung Ihrer Website.",
      bullets: [
        "Relevante Suchbegriffe ermitteln",
        "Regionale Suchanfragen berücksichtigen",
        "Bestehende Seiten gezielt ausrichten",
      ],
      variant: "seo-keywords",
    },
    {
      id: "gbp",
      title: "Ihr Unternehmen auf Google und Google Maps.",
      description:
        "Ein vollständig gepflegtes Unternehmensprofil hilft Interessenten, wichtige Informationen über Ihren Betrieb schnell zu finden.",
      bullets: [
        "Unternehmensinformationen optimieren",
        "Kategorien und Leistungen prüfen",
        "Öffnungszeiten und Kontaktdaten pflegen",
      ],
      variant: "seo-gbp",
      link: {
        href: "/leistungen/google-unternehmensprofil",
        label: "Mehr zum Google Unternehmensprofil",
      },
    },
    {
      id: "onpage",
      title: "Eine Website, die Suchmaschinen verstehen.",
      description:
        "Ich überprüfe technische Grundlagen und optimiere bestehende Inhalte, damit Suchmaschinen die Leistungen und den regionalen Bezug Ihres Unternehmens besser einordnen können.",
      bullets: [
        "Seitentitel und Meta-Beschreibungen",
        "Überschriften und Inhaltsstruktur",
        "Interne Verlinkungen und strukturierte Daten",
      ],
      variant: "seo-checklist",
    },
    {
      id: "monitoring",
      title: "Die Entwicklung Ihrer Website im Blick.",
      description:
        "Bei einer laufenden Betreuung werte ich die Entwicklung Ihrer Website regelmäßig aus und zeige Ihnen verständlich, wo weiterer Optimierungsbedarf besteht.",
      bullets: [
        "Google Search Console auswerten",
        "Suchanfragen beobachten",
        "Technische Auffälligkeiten erkennen",
      ],
      variant: "seo-dashboard",
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const lokaleSeoPricingSection = {
  id: "preise",
  eyebrow: "Transparente Preise",
  title: "Lokale SEO mit klaren Kosten.",
  lead: "Ob einmalige Optimierung oder kontinuierliche Betreuung – Sie entscheiden, welche Unterstützung zu Ihrem Unternehmen passt.",
} as const;

export const lokaleSeoReportSection = {
  eyebrow: "Transparente Betreuung",
  title: "Sie wissen, was sich entwickelt.",
  lead: "Sie erhalten jeden Monat eine verständliche Zusammenfassung der wichtigsten Entwicklungen Ihrer Website.",
  bullets: [
    "Entwicklung der Google-Klicks",
    "Impressionen in der Google-Suche",
    "Relevante Suchanfragen",
    "Technische Auffälligkeiten",
    "Empfehlungen für den nächsten Monat",
  ],
} as const;

export const lokaleSeoProcessContent = {
  eyebrow: "So funktioniert es",
  title: "In vier Schritten zu Ihrer lokalen SEO-Strategie.",
  lead: "Vom ersten Gespräch bis zur laufenden Auswertung – strukturiert, nachvollziehbar und auf Ihr regionales Geschäft abgestimmt.",
  steps: [
    {
      title: "Kennenlernen",
      description:
        "Wir besprechen Ihre Leistungen, Ihre Zielgruppe und die Regionen, in denen Sie Kunden erreichen möchten.",
    },
    {
      title: "Analyse",
      description:
        "Ich prüfe Ihre bestehende Website und identifiziere technische und inhaltliche Optimierungsmöglichkeiten.",
    },
    {
      title: "Optimierung",
      description:
        "Die vereinbarten Maßnahmen werden an Ihrer Website und Ihrem Unternehmensprofil umgesetzt.",
    },
    {
      title: "Auswertung",
      description:
        "Bei laufender Betreuung beobachte ich die Entwicklung und leite weitere Empfehlungen ab.",
    },
  ],
} satisfies HomeProcessSectionContent;

export const lokaleSeoProcessCta = {
  label: "SEO-Erstgespräch vereinbaren",
  href: contactLeistungOnly("seo", "lokale-seo"),
} as const;

export const lokaleSeoFaqSection = {
  eyebrow: "Antworten",
  title: "Häufige Fragen zur lokalen SEO.",
} as const;

export const lokaleSeoPageFaq: FaqItem[] = [
  {
    question: "Was ist lokale Suchmaschinenoptimierung?",
    answer:
      "Lokale SEO umfasst Maßnahmen, mit denen Unternehmen bei Suchanfragen mit regionalem Bezug besser gefunden werden können. Dazu gehören unter anderem die Website, lokale Inhalte und ein gepflegtes Google Unternehmensprofil.",
  },
  {
    question: "Wie lange dauert es, bis SEO wirkt?",
    answer:
      "Suchmaschinenoptimierung ist ein langfristiger Prozess. Wie schnell sich Veränderungen zeigen, hängt von Wettbewerb, Branche, Region und Ausgangslage ab. Erste Hinweise können früher sichtbar werden, nachhaltige Entwicklung braucht in der Regel Zeit.",
    links: [
      {
        label: "Ratgeber: Wie lange dauert SEO?",
        href: "/ratgeber/wie-lange-dauert-seo",
      },
    ],
  },
  {
    question: "Was kostet lokale SEO?",
    answer:
      "Die einmalige Grundoptimierung SEO Start beginnt ab 490 €. Für laufende Betreuung gibt es SEO Basis ab 99 € monatlich und SEO Plus ab 179 € monatlich. Umfangreiche Zusatzarbeiten rechne ich nach vorheriger Abstimmung mit 75 € pro Stunde ab.",
    links: [{ label: "Preise ansehen", href: "/lokale-seo#preise" }],
  },
  {
    question: "Was unterscheidet SEO von Google Ads?",
    answer:
      "Bei lokaler SEO geht es um die organisische Sichtbarkeit Ihrer Website und Ihres Unternehmensprofils. Google Ads sind bezahlte Anzeigen und nicht Bestandteil der SEO-Pakete. Beides kann sich ergänzen, wird aber getrennt geplant und abgerechnet.",
  },
  {
    question: "Benötige ich ein Google Unternehmensprofil?",
    answer:
      "Für viele regionale Unternehmen ist ein gepflegtes Google Unternehmensprofil sehr sinnvoll. Es hilft Interessenten, Kontakt, Öffnungszeiten und Standort schnell zu finden. In den Paketen SEO Start und SEO Plus ist die Optimierung bzw. Pflege des Profils enthalten.",
    links: [
      {
        label: "Google Unternehmensprofil",
        href: "/leistungen/google-unternehmensprofil",
      },
    ],
  },
  {
    question: "Kann meine bestehende Website optimiert werden?",
    answer:
      "Ja. SEO Start richtet sich an bestehende Websites mit bis zu fünf Inhaltsseiten und einem Standort. Größere technische Themen oder zusätzliche Seiten besprechen wir nach Sichtung separat.",
    links: [{ label: "Website-Optimierung", href: "/website-optimierung" }],
  },
  {
    question: "Was unterscheidet SEO Basis und SEO Plus?",
    answer:
      "SEO Basis konzentriert sich auf Monitoring, Auswertung und Handlungsempfehlungen. SEO Plus enthält zusätzlich die aktive Optimierung bestehender Inhalte, Meta-Daten, interne Verlinkung und die Pflege des Unternehmensprofils – innerhalb eines vereinbarten Rahmens von bis zu zwei Stunden pro Monat.",
  },
  {
    question: "Muss ich zuerst SEO Start buchen?",
    answer:
      "Nicht zwingend. Für die monatliche Betreuung sollte eine sinnvolle SEO-Grundlage vorhanden sein. Ist Ihre Website bereits gut aufgestellt, kann ich nach einer kurzen Prüfung direkt in SEO Basis oder SEO Plus starten. SEO Start ist bei einer noch auszubauenden Grundlage der sinnvolle Einstieg.",
  },
  {
    question: "Wie lange läuft die monatliche Betreuung?",
    answer:
      "SEO Basis und SEO Plus haben eine Mindestlaufzeit von drei Monaten. Danach ist die Betreuung monatlich kündbar. Die Kündigungsmodalitäten werden vor Start schriftlich festgehalten.",
  },
  {
    question: "Kann eine bestimmte Google-Platzierung garantiert werden?",
    answer:
      "Nein. Seriöse Suchmaschinenoptimierung kann keine bestimmte Position oder Anzahl an Kundenanfragen garantieren. Rankings werden von Google bestimmt und hängen von vielen Faktoren ab. Meine Arbeit konzentriert sich auf nachvollziehbare technische und inhaltliche Verbesserungen.",
  },
];

export const lokaleSeoContextLinks = {
  title: "Passende Leistungen und Themen",
  links: [
    { label: "SEO in Darmstadt", href: "/seo-darmstadt" },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    {
      label: "Google Unternehmensprofil",
      href: "/leistungen/google-unternehmensprofil",
    },
    { label: "Webdesign", href: "/webdesign" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Betreuung und Wartung", href: "/betreuung" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const lokaleSeoContact = {
  title: "Wie sichtbar ist Ihr Unternehmen bei Google?",
  lead: "Lassen Sie uns gemeinsam besprechen, welche Möglichkeiten Ihre Website bietet und welche SEO-Maßnahmen für Ihren Betrieb sinnvoll sind.",
  primaryLabel: "Kostenloses SEO-Erstgespräch",
  primaryHref: contactLeistungOnly("seo", "lokale-seo"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Keine Ranking-Garantien",
} as const;