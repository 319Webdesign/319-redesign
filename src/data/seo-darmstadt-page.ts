import type { FaqItem } from "@/components/ui/FaqAccordion";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { ServiceAboutContent } from "@/components/service/ServiceAboutSection";
import type { ServiceFeatureContent } from "@/data/webdesign-page";

export const seoDarmstadtMeta = {
  title: "SEO Darmstadt | Suchmaschinenoptimierung",
  description:
    "Suchmaschinenoptimierung in Darmstadt für regionale Unternehmen: Struktur, Inhalte und Google-Unternehmensprofil. Persönlich und ohne Ranking-Garantien.",
  ogTitle: "SEO Darmstadt · 319Webdesign",
  ogDescription:
    "Gezielte Optimierung bestehender Leistungsseiten für Unternehmen in Darmstadt und Umgebung – ohne Ranking-Versprechen.",
  canonical: "/seo-darmstadt",
} as const;

export const seoDarmstadtPageHero = {
  eyebrow: "SEO DARMSTADT",
  title: "SEO für Unternehmen in Darmstadt.",
  titleLines: ["SEO für Unternehmen", "in Darmstadt."],
  lead: "Ich unterstütze Unternehmen und Handwerksbetriebe in Darmstadt dabei, ihre bestehende Website gezielt für relevante Suchanfragen zu verbessern.",
  priceHint: "Optimierung einer Leistungsseite ab 329 €",
  primaryCta: "SEO-Erstgespräch vereinbaren",
  primaryHref: contactLeistungOnly("seo", "seo-darmstadt"),
  secondaryCta: "Leistungsumfang ansehen",
  secondaryHref: "#leistungsumfang",
} as const;

export const seoDarmstadtHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[40.625rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[41rem] xl:pr-8";

export const seoDarmstadtHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2.25rem,3.2vw,3.65rem)] !leading-[1.08]";

export const seoDarmstadtHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const seoDarmstadtHeroSectionClassName = "overflow-visible";

export const seoDarmstadtProblems = {
  eyebrow: "Regionale Herausforderungen",
  title: "Werden Sie in Darmstadt von Ihren Kunden gefunden?",
  lead: "Viele Betriebe haben eine Website – aber nicht die Inhalte und Strukturen, die bei regionalen Suchanfragen in Darmstadt und Umgebung greifen.",
  items: [
    {
      title: "Regionale Dienstleistungen",
      description:
        "Ihre Kunden suchen nach Leistungen mit Ortsbezug, etwa „Installateur Darmstadt“ oder „Steuerberater Darmstadt“. Fehlt dieser Bezug auf der passenden Seite, verpufft die Chance.",
    },
    {
      title: "Lokaler Wettbewerb",
      description:
        "In Darmstadt und dem Umland konkurrieren oft mehrere Anbieter um dieselben Suchbegriffe. Entscheidend sind klare Leistungsseiten – nicht allgemeine Floskeln.",
    },
    {
      title: "Suchanfragen aus Darmstadt und Umgebung",
      description:
        "Nicht jede Anfrage enthält das Wort Darmstadt. Auch Stadtteile, Nachbarorte und „in der Nähe“-Formulierungen gehören zur realen Suche – Ihre Seiten sollten das abbilden.",
    },
    {
      title: "Website und Unternehmensprofil",
      description:
        "Google Maps und Ihre Website sollten dieselben Leistungen, Kontaktdaten und Regionen zeigen. Widersprüche erschweren es, lokal vertrauenswürdig aufzutreten.",
    },
  ],
} as const;

export const seoDarmstadtFeatures = {
  eyebrow: "Meine Leistungen",
  title: "So verbessere ich Ihre Leistungsseite für Darmstadt.",
  rows: [
    {
      id: "analysis",
      title: "Bestandsaufnahme Ihrer Leistungsseite.",
      description:
        "Ich prüfe, ob Titel, Texte und Struktur zur Leistung und zur Region passen – und wo Unklarheiten Suchanfragen erschweren.",
      bullets: [
        "Seitentitel und Meta-Beschreibung",
        "Überschriften und Leserführung",
        "Regionaler Bezug und Einsatzgebiet",
      ],
      variant: "seo-checklist",
    },
    {
      id: "keywords",
      title: "Lokale Suchbegriffe verstehen.",
      description:
        "Welche Formulierungen nutzen Ihre Kunden in Darmstadt und Umgebung? Diese Erkenntnisse fließen in die Überarbeitung ein – ohne Keyword-Stuffing.",
      bullets: [
        "Relevante Suchbegriffe einordnen",
        "Leistung und Region verbinden",
        "Inhalte verständlich schärfen",
      ],
      variant: "seo-keywords",
    },
    {
      id: "links",
      title: "Interne Verlinkung und Profil.",
      description:
        "Sinnvolle Links zwischen Leistungsseiten und zum Google Unternehmensprofil helfen Besuchern und Suchmaschinen, Ihr Angebot einzuordnen.",
      bullets: [
        "Interne Links setzen",
        "Kontaktwege prüfen",
        "Abstimmung mit dem Unternehmensprofil",
      ],
      variant: "seo-gbp",
      link: {
        href: "/leistungen/google-unternehmensprofil",
        label: "Google Unternehmensprofil",
      },
    },
  ] satisfies readonly ServiceFeatureContent[],
} as const;

export const seoDarmstadtSearchExample = {
  eyebrow: "Lokale Suchanfrage",
  title: "So suchen Ihre Kunden in der Region.",
  lead: "Die Beispielansicht zeigt typische regionale Suchbegriffe – ohne Versprechen auf bestimmte Positionen.",
  bullets: [
    "Leistung und Ort kombiniert",
    "Nachbarorte und Einsatzgebiete",
    "Unterschiedliche Branchen und Intentionen",
  ],
  link: {
    label: "Umfassende lokale SEO-Pakete",
    href: "/lokale-seo",
  },
  disclaimer:
    "Rankings werden von Google bestimmt. Die Optimierung einer einzelnen Seite ersetzt keine langfristige SEO-Strategie.",
} as const;

export const seoDarmstadtLokaleSeoCrossSell = {
  lead: "Das Einstiegsangebot ab 329 € richtet sich auf eine bestehende Leistungsseite. Wenn Sie Website, Unternehmensprofil und weitere Themen dauerhaft entwickeln möchten, sind die Pakete unter Lokale SEO der passende Weg – ohne doppelte Berechnung derselben Einzelleistung.",
} as const;

export const seoDarmstadtAbout = {
  eyebrow: "Regionaler Ansprechpartner",
  title: "Persönliche SEO-Betreuung aus Trebur für Darmstadt.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign mit Sitz in Trebur im Kreis Groß-Gerau. Von hier aus betreue ich Unternehmen in Darmstadt, im Rhein-Main-Gebiet und darüber hinaus – überwiegend digital, mit kurzen Wegen per Telefon und Video.",
    "Ich habe keine Niederlassung in Darmstadt. Dafür kenne ich die Region, in der viele meiner Kunden tätig sind, und arbeite mit nachvollziehbaren Maßnahmen statt mit Versprechen auf Platz 1.",
  ],
  highlights: [
    "Fester Ansprechpartner",
    "Ehrliche Einordnung von Zeitrahmen",
    "Technik und Texte aus einer Hand",
  ],
  cta: { label: "Mehr über mich", href: "/uber-mich" },
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} satisfies ServiceAboutContent;

export const seoDarmstadtFaqSection = {
  eyebrow: "FAQ",
  title: "Häufige Fragen zur Suchmaschinenoptimierung in Darmstadt.",
} as const;

export const seoDarmstadtFaqTitleClassName =
  "min-w-0 max-w-full text-balance [overflow-wrap:anywhere] sm:max-w-none lg:max-w-none lg:text-[clamp(1.75rem,2.2vw,2.35rem)]";

export const seoDarmstadtPageFaq: FaqItem[] = [
  {
    question: "Wie lange dauert SEO in Darmstadt?",
    answer:
      "Erste Veränderungen zeigen sich oft nach einigen Wochen, belastbare Entwicklungen meist erst nach mehreren Monaten. Der Standort ändert daran wenig – entscheidend sind Ausgangslage, Wettbewerb in Ihrer Branche und Umfang der Maßnahmen. Google empfiehlt, nach Änderungen einige Wochen abzuwarten, bevor Sie ihre Wirkung beurteilen.",
    links: [
      { label: "Ratgeber: Wie lange dauert SEO?", href: "/ratgeber/wie-lange-dauert-seo" },
    ],
  },
  {
    question: "Was kostet SEO in Darmstadt?",
    answer:
      "Die Optimierung einer bestehenden Leistungsseite startet ab 329 €. Ich prüfe die Seite und überarbeite je nach Befund Titel, Beschreibung, Überschriften, Inhalte und interne Links. Eine umfangreichere Betreuung kalkuliere ich nach Sichtung. Rankings oder KI-Empfehlungen kann ich nicht zusagen.",
    links: [{ label: "Leistungsumfang", href: "#leistungsumfang" }],
  },
  {
    question: "Woran erkenne ich eine seriöse SEO-Agentur?",
    answer:
      "Daran, dass sie erklärt, was sie tut, realistische Zeiträume nennt und keine Platzierungen garantiert. Gute Anbieter zeigen nachvollziehbare Referenzen, messen Erfolg an Klicks und Anfragen statt nur an Rankings und lassen Sie jederzeit Zugriff auf Ihre eigenen Daten behalten.",
  },
  {
    question: "Kann eine SEO-Agentur Platz 1 bei Google garantieren?",
    answer:
      "Nein. Google entscheidet selbst über die Reihenfolge der Suchergebnisse. Google rät ausdrücklich zur Vorsicht bei Anbietern, die eine Platzierung auf Position 1 garantieren.",
  },
  {
    question: "Welche Maßnahmen gehören zu einer SEO-Betreuung?",
    answer:
      "Typisch sind Analyse, Planung von Themen und Suchbegriffen, Überarbeitung von Seitentiteln, Texten und Struktur, technische Korrekturen, interne Verlinkung, das Google Unternehmensprofil und regelmäßige Auswertung. Welche Bausteine sinnvoll sind, hängt von Ihrer Website ab.",
    links: [
      { label: "Google Unternehmensprofil", href: "/leistungen/google-unternehmensprofil" },
    ],
  },
  {
    question: "Wie wird SEO-Erfolg gemessen?",
    answer:
      "Mit den Daten der Google Search Console und Ihren eigenen Anfragen. Impressionen, Klicks, Klickrate und durchschnittliche Position zeigen die Sichtbarkeit. Ob SEO sich lohnt, zeigt sich daran, ob über die Leistungsseiten mehr passende Anfragen kommen.",
  },
  {
    question: "Brauche ich SEO, wenn ich Google Ads nutze?",
    answer:
      "Beides ergänzt sich. Anzeigen bringen sofort Sichtbarkeit, aber nur, solange Sie dafür bezahlen. Organische Rankings brauchen länger, wirken dafür ohne Kosten pro Klick. Viele Unternehmen nutzen Anzeigen für den Start und bauen parallel die organische Sichtbarkeit auf.",
  },
  {
    question: "Funktioniert SEO auch für kleine Unternehmen?",
    answer:
      "Ja, gerade bei regionalen Suchanfragen. Wer in Darmstadt oder im Umland nach einem Betrieb sucht, sieht meist nur wenige lokale Anbieter. Mit gut strukturierten Leistungsseiten und einem gepflegten Unternehmensprofil können auch kleinere Betriebe sichtbar werden.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
  {
    question: "Muss meine Website für SEO neu erstellt werden?",
    answer:
      "Nicht unbedingt. Ist die technische Basis solide, reicht oft eine gezielte Überarbeitung von Struktur und Inhalten. Ein Relaunch lohnt sich erst, wenn System, Ladezeit oder Aufbau die Optimierung dauerhaft ausbremsen.",
    links: [
      { label: "Website-Optimierung", href: "/website-optimierung" },
      { label: "Website-Relaunch", href: "/website-relaunch" },
    ],
  },
  {
    question: "Arbeiten Sie mit unseriösen SEO-Methoden?",
    answer:
      "Nein. Gekaufte Links, versteckte Texte oder automatisch erzeugte Massenseiten verstoßen gegen die Richtlinien von Google und können Sichtbarkeit kosten. Ich arbeite ausschließlich mit nachvollziehbaren Maßnahmen.",
  },
];

export const seoDarmstadtContextLinks = {
  title: "Passende Leistungen für Ihren Online-Auftritt",
  links: [
    { label: "Lokale SEO", href: "/lokale-seo" },
    { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
    { label: "Google Unternehmensprofil", href: "/leistungen/google-unternehmensprofil" },
    { label: "Website-Optimierung", href: "/website-optimierung" },
    { label: "Website-Relaunch", href: "/website-relaunch" },
    { label: "Wie lange dauert SEO? (Ratgeber)", href: "/ratgeber/wie-lange-dauert-seo" },
    { label: "Kontakt", href: "/kontakt" },
  ],
} as const;

export const seoDarmstadtContact = {
  title: "Welche Leistungsseite soll ich mir ansehen?",
  lead: "Schicken Sie mir den Link zu Ihrer Website und beschreiben Sie kurz, welche Seite ich für Darmstadt und Ihre Leistung überarbeiten soll.",
  primaryLabel: "SEO-Erstgespräch vereinbaren",
  primaryHref: contactLeistungOnly("seo", "seo-darmstadt"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Ohne Ranking-Garantien",
} as const;