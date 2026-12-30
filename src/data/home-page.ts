import type { FaqItem } from "@/components/ui/FaqAccordion";
import {
  firmenwebsitePriceLabel,
  websitePackages,
} from "@/data/offers";
import { contactQuelleOnly, contactWebdesignPaket } from "@/lib/build-contact-url";

export const homePricingIntro = {
  eyebrow: "Leistungen & Preise",
  title: "Die passende Website für Ihren Betrieb.",
  lead: "Vom kompakten Internetauftritt bis zur umfangreichen Unternehmenswebsite. Sie erhalten ein transparentes Angebot, das zu Ihren Anforderungen passt.",
} as const;

export const homePricingPackages = [
  {
    id: "landingpage" as const,
    name: "Landingpage",
    priceLabel: websitePackages[0].priceLabel,
    description:
      "Ideal für einzelne Angebote, Dienstleistungen oder einen kompakten Unternehmensauftritt.",
    features: [
      "Individuelles Webdesign",
      "Eine kompakte Seite",
      "Optimierung für Smartphones",
      "Kontaktmöglichkeiten",
      "SEO-Grundlagen",
    ],
    ctaLabel: "Landingpage entdecken",
    href: "/landingpage-erstellen-lassen",
    image: {
      src: "/hero/hofmann-preview.webp",
      alt: "Website-Vorschau Baudienstleistungen Hofmann",
      width: 1600,
      height: 1000,
    },
    featured: false,
  },
  {
    id: "firmenwebsite" as const,
    name: "Firmenwebsite",
    priceLabel: firmenwebsitePriceLabel,
    description:
      "Für Unternehmen, die ihre Leistungen professionell präsentieren und neue Kunden gewinnen möchten.",
    features: [
      "Individuelles Webdesign",
      "Mehrere Unterseiten",
      "Ausführliche Leistungsdarstellung",
      "Kontaktformular",
      "SEO-Grundlagen",
    ],
    ctaLabel: "Firmenwebsite entdecken",
    href: "/webdesign",
    image: {
      src: "/hero/tierhotel-preview.webp",
      alt: "Website-Vorschau Tierhotel Rhein-Main",
      width: 1600,
      height: 1000,
    },
    featured: true,
  },
  {
    id: "business" as const,
    name: "Business-Website",
    priceLabel: websitePackages[2].priceLabel,
    description:
      "Für umfangreiche Projekte mit individuellen Anforderungen und besonderen Funktionen.",
    features: [
      "Individuelle Seitenstruktur",
      "Erweiterte Funktionen",
      "Schnittstellen und Integrationen",
      "Individuelle Inhaltsverwaltung",
      "Erweiterbare Lösungen",
    ],
    ctaLabel: "Projekt besprechen",
    href: contactWebdesignPaket("business", "startseite"),
    image: {
      src: "/hero/he-immologis-preview.webp",
      alt: "Website-Vorschau Immologis",
      width: 1600,
      height: 1000,
    },
    featured: false,
  },
] as const;

export const homePricingMoreServices = [
  { label: "Lokale SEO", href: "/lokale-seo" },
  { label: "Website-Relaunch", href: "/website-relaunch" },
  { label: "Corporate Design", href: "/corporate-design" },
  { label: "Digitale Lösungen", href: "/digitale-loesungen" },
  { label: "Betreuung & Wartung", href: "/betreuung" },
] as const;

export const homeProcessContent = {
  eyebrow: "So funktioniert es",
  title: "In drei Schritten zu Ihrer neuen Website.",
  lead: "Ein klarer Ablauf, ein persönlicher Ansprechpartner und transparente Kosten von Anfang an.",
  steps: [
    {
      title: "Kennenlernen & Planung",
      description:
        "Wir besprechen Ihre Wünsche, Ziele und Vorstellungen. Anschließend erhalten Sie ein unverbindliches Angebot mit einem transparenten Festpreis.",
    },
    {
      title: "Design & Umsetzung",
      description:
        "Ich entwickle Ihre individuelle Website und stimme die Gestaltung mit Ihnen ab. Ihre Rückmeldungen fließen direkt in die Umsetzung ein.",
    },
    {
      title: "Veröffentlichung & Betreuung",
      description:
        "Nach Ihrer Freigabe geht Ihre Website online. Auch danach unterstütze ich Sie auf Wunsch bei Änderungen, Wartung und Weiterentwicklung.",
    },
  ],
} as const;

export const homeTopicsContent = {
  eyebrow: "Gerade jetzt wichtig",
  title: "Ist Ihre Website noch auf dem neuesten Stand?",
  lead: "Diese drei Themen sollten Unternehmen bei ihrem Online-Auftritt im Blick behalten.",
  items: [
    {
      title: "Digitale Barrierefreiheit",
      description:
        "Können auch Menschen mit Einschränkungen Ihre Website problemlos bedienen? Eine barrierearme Gestaltung macht Ihre Inhalte für mehr Menschen zugänglich.",
      cta: "Website prüfen lassen",
      href: "/website-optimierung",
      accent: "border-t-cta/90",
    },
    {
      title: "Datenschutz & Cookies",
      description:
        "Kontaktformulare, externe Inhalte und Tracking sollten technisch sauber eingebunden sein. Ich unterstütze Sie bei der technischen Umsetzung.",
      cta: "Technik überprüfen lassen",
      href: contactQuelleOnly("startseite"),
      accent: "border-t-brand-soft",
    },
    {
      title: "Sichtbarkeit in der KI-Suche",
      description:
        "Immer mehr Suchanfragen werden über KI-Assistenten gestellt. Verständliche Inhalte und eine klare Seitenstruktur helfen dabei, Ihr Unternehmen digital einzuordnen.",
      cta: "Sichtbarkeit verbessern",
      href: "/lokale-seo",
      accent: "border-t-white/35",
    },
  ],
} as const;

export const homeAboutContent = {
  eyebrow: "Über mich",
  title: "Ihr Webdesigner. Ihr direkter Ansprechpartner.",
  paragraphs: [
    "Ich bin Maik Schmidt, Gründer von 319Webdesign aus Trebur.",
    "Ich unterstütze Handwerksbetriebe, Selbstständige und regionale Unternehmen dabei, sich online professionell zu präsentieren und neue Kunden zu erreichen.",
    "Von der ersten Idee bis zur fertigen Website arbeiten Sie direkt mit mir zusammen. Sie wissen jederzeit, wer sich um Ihr Projekt kümmert.",
  ],
  highlights: [
    "Direkter Kontakt ohne Umwege",
    "Persönliche Betreuung aus der Region",
    "Unterstützung auch nach der Veröffentlichung",
  ],
  ctaLabel: "Mehr über mich",
  href: "/uber-mich",
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} as const;

export const homeFaqContent = {
  eyebrow: "Häufige Fragen",
  title: "Was Sie vor dem Start wissen sollten.",
} as const;

export const homeFaqItems: FaqItem[] = [
  {
    question: "Was kostet eine professionelle Website?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Umfangreichere Projekte mit mehr Seiten oder besonderen Funktionen kalkuliere ich als Business-Website auf Anfrage. Nach dem Erstgespräch erhalten Sie ein transparentes Festpreis-Angebot für den vereinbarten Umfang.",
    links: [{ label: "Pakete im Überblick", href: "/webdesign#pakete" }],
  },
  {
    question: "Wie lange dauert die Erstellung?",
    answer:
      "Kompakte Websites sind oft in etwa 3 bis 6 Wochen online. Größere Projekte dauern entsprechend länger, je nach Umfang, Inhalten und Abstimmungsaufwand. Den Zeitplan besprechen wir zu Beginn offen.",
  },
  {
    question: "Welche Inhalte muss ich bereitstellen?",
    answer:
      "Sie liefern Ihre Unternehmensinfos, Ihr Logo und vorhandene Bilder. Texte, Design und technische Umsetzung übernehme ich auf Basis Ihrer Angaben. Fehlende Inhalte klären wir gemeinsam, bevor es in die Umsetzung geht.",
  },
  {
    question: "Kann ich meine Website später selbst bearbeiten?",
    answer:
      "Auf Wunsch richte ich eine Website so ein, dass Sie Texte und Bilder später selbst pflegen können. Gerne zeige ich Ihnen in einer Einweisung, wie das im Alltag funktioniert. Der genaue Umfang hängt vom vereinbarten Projekt ab.",
  },
  {
    question: "Wird meine Website bei Google gefunden?",
    answer:
      "Jede Website erhält SEO-Grundlagen wie Seitentitel, Meta-Beschreibung und eine klare Seitenstruktur. Das verbessert die technische Basis, garantiert aber keine bestimmte Position bei Google. Für mehr regionale Sichtbarkeit biete ich Lokale SEO als eigene Leistung an.",
    links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
  },
  {
    question: "Kann meine bestehende Website überarbeitet werden?",
    answer:
      "Ja. Ich überarbeite bestehenden Auftritt, passe das Design an und übernehme brauchbare Inhalte, soweit sie zum neuen Konzept passen. Bei vergleichbarem Umfang gilt dafür in der Regel das Firmenwebsite-Paket ab 1.340 €; zusätzliche Migration oder Funktionen kalkuliere ich nach Sichtung.",
    links: [{ label: "Website-Relaunch", href: "/website-relaunch" }],
  },
  {
    question: "Wie funktionieren Domain und Hosting?",
    answer:
      "Domain und Hosting können Sie selbst verwalten oder ich unterstütze Sie bei Einrichtung und laufender Betreuung. Hosting, Wartung und technische Updates biete ich separat an und bespreche das passende Modell vor dem Start.",
    links: [{ label: "Betreuung & Wartung", href: "/betreuung" }],
  },
  {
    question: "Unterstützen Sie mich auch nach der Veröffentlichung?",
    answer:
      "Ja. Auf Wunsch bleibe ich Ihr Ansprechpartner für Änderungen, technische Betreuung, Updates und Weiterentwicklung. Ein Wartungspaket ist nicht verpflichtend, hilft aber, die Website langfristig sicher und aktuell zu halten.",
    links: [{ label: "Betreuung", href: "/betreuung" }],
  },
];

export const homeContactContent = {
  title: "Lassen Sie uns über Ihre Website sprechen.",
  lead: "Erzählen Sie mir von Ihrem Vorhaben. In einem kostenlosen Erstgespräch klären wir gemeinsam, welche Lösung zu Ihrem Unternehmen passt.",
  primaryLabel: "Kostenloses Erstgespräch",
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Kostenlos und unverbindlich.",
} as const;