export const kontaktMeta = {
  title: {
    absolute: "Kontakt & Projektanfrage | 319Webdesign",
  },
  description:
    "Schreib Maik Schmidt direkt per E-Mail oder WhatsApp. Kurze Nachricht reicht für den ersten Kontakt zu Website, Relaunch oder SEO-Optimierung.",
  ogTitle: "Kontakt & Projektanfrage | 319Webdesign",
  ogDescription:
    "Schreib Maik Schmidt direkt per E-Mail oder WhatsApp. Kurze Nachricht reicht für den ersten Kontakt.",
  canonical: "/kontakt",
} as const;

export const kontaktHero = {
  eyebrow: "Kontakt",
  headline: "Schreib mir direkt zu deinem Vorhaben.",
  lead: "Du planst eine neue Website, möchtest deinen bestehenden Auftritt verbessern oder eine Leistungsseite überarbeiten? Eine kurze Nachricht per E-Mail oder WhatsApp reicht für den ersten Kontakt.",
  trust: ["Unverbindlich", "Persönlich", "Direkter Ansprechpartner"],
} as const;

export const kontaktPerson = {
  eyebrow: "Dein Ansprechpartner",
  name: "Maik Schmidt",
  company: "319Webdesign",
  text: "Deine Anfrage landet direkt bei mir. Ich schaue mir dein Vorhaben persönlich an und melde mich anschließend bei dir.",
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt – persönlicher Ansprechpartner bei 319Webdesign",
  },
  phoneDisplay: "+49 (0) 177 3236 454",
  trustItems: [
    "Unverbindliche Anfrage",
    "Persönlicher Ansprechpartner",
    "Individuelles Angebot",
    "Klare Website-Pakete",
  ],
} as const;

export const kontaktFormContent = {
  headline: "Oder schreib kurz über das Formular.",
  lead: "Name, E-Mail und eine kurze Nachricht reichen. Den Link zu deiner bestehenden Website kannst du optional angeben.",
  submitLabel: "Nachricht senden",
  submitNote: "Unverbindlich und ohne Verpflichtung.",
  privacyNote: "Mit dem Absenden nimmst du die Datenschutzerklärung zur Kenntnis.",
  privacyHref: "/datenschutz",
  successTitle: "Danke für Ihre Anfrage.",
  successText:
    "Ich habe deine Nachricht erhalten und schaue mir dein Vorhaben persönlich an. Ich melde mich anschließend bei dir.",
  successLinks: [
    { label: "Zur Startseite", href: "/" },
    { label: "Projekte ansehen", href: "/portfolio" },
  ],
} as const;

export const kontaktTopics = [
  { id: "neue-website", label: "Neue Website" },
  { id: "redesign", label: "Bestehende Website / Redesign" },
  { id: "website-optimierung", label: "Website-Optimierung" },
  { id: "lokale-seo", label: "Lokale SEO" },
  { id: "corporate-design", label: "Corporate Design" },
  { id: "digitale-loesung", label: "Digitale Lösung" },
  { id: "betreuung", label: "Betreuung & Wartung" },
  { id: "unsicher", label: "Noch nicht sicher" },
] as const;

export type KontaktTopicId = (typeof kontaktTopics)[number]["id"];

export function isKontaktTopicId(
  value: string | undefined,
): value is KontaktTopicId {
  return kontaktTopics.some((topic) => topic.id === value);
}

export const kontaktUnsure = {
  eyebrow: "Noch nicht sicher?",
  headline: "Sie müssen noch nicht wissen, welche Lösung Sie brauchen.",
  lead: "Beschreiben Sie einfach, was aktuell nicht funktioniert oder was Sie gerne verbessern möchten. Im ersten Gespräch schauen wir gemeinsam, welche Lösung für Ihr Unternehmen sinnvoll ist.",
  examples: [
    "Unsere Website ist veraltet.",
    "Wir werden bei Google kaum gefunden.",
    "Unsere Website bringt keine Anfragen.",
    "Unser Unternehmensauftritt wirkt uneinheitlich.",
    "Wir möchten einen Prozess digitalisieren.",
    "Wir brauchen jemanden, der unsere Website betreut.",
  ],
  closing: "Genau dafür ist das Erstgespräch da.",
  links: [
    { label: "Leistungen ansehen", href: "/leistungen" },
    { label: "Webdesign", href: "/webdesign" },
  ],
} as const;

export const kontaktNextSteps = {
  eyebrow: "So geht es weiter",
  headline: "Von Ihrer Nachricht zum ersten Gespräch.",
  steps: [
    {
      number: "01",
      title: "Anfrage senden",
      text: "Sie erzählen mir kurz von Ihrem Vorhaben.",
    },
    {
      number: "02",
      title: "Ich schaue mir Ihr Projekt an",
      text: "Wenn bereits eine Website vorhanden ist, kann ich mir diese vor dem Gespräch ansehen.",
    },
    {
      number: "03",
      title: "Persönlicher Austausch",
      text: "Wir sprechen über Ihre Situation, Ziele und Anforderungen.",
    },
    {
      number: "04",
      title: "Nächste Schritte",
      text: "Wenn die Zusammenarbeit passt, erhalten Sie einen konkreten Vorschlag bzw. ein individuelles Angebot.",
    },
  ],
} as const;

export const kontaktFaq = [
  {
    question: "Ist das Erstgespräch kostenlos?",
    answer:
      "Ja. Das erste Gespräch ist kostenlos und unverbindlich. Dabei geht es zunächst darum, Ihr Unternehmen, Ihr Vorhaben und die Anforderungen kennenzulernen.",
  },
  {
    question: "Muss ich bereits genau wissen, was ich brauche?",
    answer:
      "Nein. Eine grobe Vorstellung oder Beschreibung des aktuellen Problems reicht völlig aus. Gemeinsam können wir anschließend klären, welche Lösung sinnvoll ist.",
  },
  {
    question: "Brauche ich bereits Texte und Bilder?",
    answer:
      "Nein. Falls für ein Website-Projekt noch keine fertigen Inhalte vorhanden sind, kann 319Webdesign bei Struktur, Texten und der Auswahl geeigneter Bilder unterstützen.",
  },
  {
    question: "Kann ich auch mit einer bestehenden Website anfragen?",
    answer:
      "Ja. Bestehende Websites können analysiert, überarbeitet, erweitert oder vollständig neu aufgebaut werden.",
  },
  {
    question: "Was kostet eine Website?",
    answer:
      "Eine Landingpage startet ab 890 €, eine Firmenwebsite ab 1.340 €. Mehr Seiten oder zusätzliche Funktionen kalkuliere ich als Business-Website auf Anfrage. Die SEO-Optimierung einer bestehenden Leistungsseite startet ab 329 €.",
  },
  {
    question: "Arbeitest du nur mit Unternehmen aus der Region?",
    answer:
      "Der Schwerpunkt liegt auf regionalen Unternehmen und persönlichen Projekten im Rhein-Main-Gebiet. Eine Zusammenarbeit ist je nach Projekt jedoch auch vollständig digital möglich.",
  },
] as const;

export const kontaktClosing = {
  headline: "Lieber direkt schreiben?",
  lead: "Du erreichst mich ohne Formular per E-Mail oder WhatsApp. Eine kurze Beschreibung deines Vorhabens reicht.",
  callCta: "Jetzt anrufen",
  emailCta: "Per E-Mail anfragen",
} as const;
