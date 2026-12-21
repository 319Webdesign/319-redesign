/**
 * Inhalte der Landingpage /website-optimierung.
 * Du-Ansprache, aus Maiks Ich-Perspektive.
 */

export const websiteOptimierungPath = "/website-optimierung";

export const websiteOptimierungTitle = "Bestehende Website verbessern";

export const websiteOptimierungContactHref =
  "/kontakt?thema=website-optimierung";

export const websiteOptimierungMeta = {
  title: "Bestehende Website verbessern lassen | 319Webdesign",
  description:
    "Bestehende Leistungsseite überarbeiten lassen: Prüfung, konkrete Änderungen an Titel, Inhalt und internen Links. SEO-Optimierung ab 329 €.",
} as const;

/** Kurztext für die Leistungsübersicht. */
export const websiteOptimierungCardLead =
  "Deine Website steht bereits? Ich prüfe eine bestehende Leistungsseite und überarbeite sie konkret. SEO-Optimierung ab 329 €.";

export const websiteOptimierungHero = {
  headline: "Bestehende Leistungsseite überarbeiten lassen",
  lead: "Deine Website steht bereits? Ich prüfe eine bestehende Leistungsseite und verbessere Titel, Überschriften, Inhalte und interne Links. Du bekommst die überarbeitete Seite und eine kurze Zusammenfassung der Änderungen.",
  primaryCta: "Per E-Mail anfragen",
  primaryHref: websiteOptimierungContactHref,
  secondaryCta: "Beispiel ansehen",
  secondaryHref: "#praxisbeispiel",
} as const;

export const websiteOptimierungExampleId = "praxisbeispiel";

export const websiteOptimierungOfferId = "anfrageweg";

export const websiteOptimierungCases = {
  title: "Was möchtest du auf deiner Website verbessern?",
  lead: "Du kannst deine Website überarbeiten lassen, ohne sie neu zu bauen. Oft reicht es, eine Firmenwebsite an genau der Stelle zu verbessern, die im Alltag stört.",
  items: [
    {
      title: "Anfrageweg vereinfachen",
      problem:
        "Besucher lesen über eine Leistung und landen anschließend in einem allgemeinen Kontaktbereich. Dort ist nicht erkennbar, worum es geht.",
      change:
        "Ich setze einen passenden Anfrage-Button direkt bei der Leistung. Wenn das System es unterstützt, wähle ich das Anliegen im vorhandenen Formular vor.",
      benefit:
        "So lässt sich der Anfrageweg auf der Website verbessern. Du erkennst beim Eingang, welche Leistung gemeint ist.",
    },
    {
      title: "Eine Leistung verständlicher darstellen",
      problem:
        "Eine wichtige Leistung steht bisher nur in einer kurzen Aufzählung. Interessenten können Umfang und Einsatzgebiet schlecht einschätzen.",
      change:
        "Ich überarbeite die vorhandene Leistungsseite so, dass Interessenten den Leistungsumfang und das Einsatzgebiet einschätzen und gezielt anfragen können.",
      benefit:
        "Wer die Leistung sucht, erkennt schneller, ob dein Betrieb passt, und findet direkt den passenden Anfrageweg.",
    },
    {
      title: "Projekte oder Stellen besser zeigen",
      problem:
        "Gute Arbeit oder offene Stellen sind vorhanden, aber an der falschen Stelle oder ohne klaren nächsten Schritt.",
      change:
        "Ich kann Referenzen auf der Website ergänzen, direkt bei der passenden Leistung. Oder ich mache den Weg von einer Stellenanzeige zur Bewerbung klarer.",
      example:
        "Eine Referenz bei der Leistung passt, wenn Besucher sehen sollen, wie diese Arbeit aussieht. Ein klarer Weg von der Stelle zur Bewerbung passt, wenn sich jemand auf eine offene Stelle melden soll.",
      benefit:
        "Besucher finden den passenden Beleg oder die passende Bewerbung, ohne erst suchen zu müssen.",
    },
  ],
  feasibility:
    "Eine WordPress-Website überarbeiten, eine Next.js-Seite anpassen oder einen Website-Baukasten ergänzen kommt grundsätzlich infrage. Auch selbst erstellte oder KI-unterstützt erstellte Websites. Du kannst deine Homepage optimieren lassen, wenn sich die gewünschte Änderung umsetzen lässt. Das hängt von System, Zugängen und vorhandenen Funktionen ab.",
  region:
    "Ich unterstütze damit regionale Unternehmen im Rhein-Main-Gebiet, vor allem mit Website-Optimierung für Handwerksbetriebe in Trebur und im Raum Groß-Gerau und Darmstadt.",
} as const;

export const websiteOptimierungOffer = {
  title: "SEO-Optimierung einer bestehenden Leistungsseite",
  price: "Ab 329 €",
  includesLabel: "Das bekommst du",
  includes: [
    "Prüfung einer bestehenden Leistungsseite.",
    "Je nach Befund: Seitentitel, Meta-Beschreibung, Überschriften, Inhalte und interne Links.",
    "Ergänzung relevanter Kundenfragen, Einsatzgebiete oder echter Projektbeispiele, wenn passende Informationen vorliegen.",
    "Eine kurze Zusammenfassung der umgesetzten Änderungen.",
  ],
  note: "Der Einstieg gilt für eine bestehende Leistungsseite. Weitere Seiten, ein neues Formular oder technische Sonderfälle kalkuliere ich nach Sichtung. Google und KI-Suchen lesen Titel, Überschriften und Seitentext. Eine bestimmte Platzierung oder Empfehlung lässt sich daraus nicht ableiten.",
  cta: "Per E-Mail anfragen",
  ctaHref: websiteOptimierungContactHref,
} as const;

export const websiteOptimierungExample = {
  title: "So kann ein kürzerer Anfrageweg aussehen",
  badge: "Beispiel",
  text: "Ein Besucher liest auf der Leistungsseite, welche Badumbauten der Betrieb anbietet. Direkt darunter findet er den Button „Beratung zur Badmodernisierung anfragen“. Im Formular ist Badmodernisierung bereits als Thema ausgewählt. Der Betrieb erkennt beim Eingang der Anfrage, worum es geht.",
  note: "Dieses Szenario ist ein Beispiel. Es ist keine Kundenwebsite.",
  parts: [
    {
      title: "Leistungsseite",
      text: "Ein Besucher liest auf der Leistungsseite, welche Badumbauten der Betrieb anbietet.",
    },
    {
      title: "Anfrage-Button",
      text: "Direkt darunter findet er den Button „Beratung zur Badmodernisierung anfragen“. Im Formular ist Badmodernisierung bereits als Thema ausgewählt.",
    },
    {
      title: "Beim Eingang",
      text: "Der Betrieb erkennt beim Eingang der Anfrage, worum es geht.",
    },
  ],
} as const;

export const websiteOptimierungReference = {
  title: "Elektrotechnik Mager",
  projectSlug: "elektrotechnik-betrieb",
  text: "Der Website-Relaunch für Elektrotechnik Mager aus Groß-Gerau zeigt eine klarere Leistungsstruktur und getrennte Kontaktwege für Anfragen und Bewerbungen. Das war ein kompletter Neuaufbau, kein einzelnes Einstiegspaket.",
  linkLabel: "Projekt Elektrotechnik Mager ansehen",
} as const;

export const websiteOptimierungProcess = {
  title: "So läuft die Optimierung ab",
  lead: "Sie schicken Ihre Website und das Anliegen. Ich prüfe die Stelle und setze danach nur den vereinbarten Umfang um.",
  steps: [
    {
      title: "Website und Anliegen schicken",
      text: "Sie schicken Ihre Website und sagen, was Sie verbessern möchten.",
    },
    {
      title: "Vorschlag mit Festpreis",
      text: "Ich prüfe die passende Stelle, die technische Machbarkeit und den Aufwand. Danach erhalten Sie einen konkreten Vorschlag mit Festpreis.",
    },
    {
      title: "Umsetzen und testen",
      text: "Nach Ihrer Freigabe setze ich die vereinbarte Änderung um und teste, ob sie funktioniert.",
    },
  ],
  relaunchBefore:
    "Die gezielte Überarbeitung ist die Leistung dieser Seite. Wenn Sie die Website grundlegend neu aufbauen möchten, ist ein kompletter Relaunch ein eigener Weg:",
  relaunchLink: {
    label: "Website komplett neu aufbauen",
    href: "/website-relaunch",
  },
} as const;

export type WebsiteOptimierungFaqItem = {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
};

export const websiteOptimierungFaqTitle =
  "Häufige Fragen zur gezielten Verbesserung";

export const websiteOptimierungFaq: WebsiteOptimierungFaqItem[] = [
  {
    question: "Kann ich meine bestehende Website behalten?",
    answer:
      "Ja. Du kannst deine bestehende Website optimieren lassen und behältst Domain, System und alle Seiten, die ich nicht anfasse. Einen kompletten Neubau brauche ich dafür nicht.",
  },
  {
    question:
      "Arbeitest du auch mit WordPress, Next.js und Website-Baukästen?",
    answer:
      "Ja. WordPress, Next.js, Website-Baukästen und auch selbst oder mit KI erstellte Seiten kommen grundsätzlich infrage. Ob sich die gewünschte Änderung umsetzen lässt, hängt vom System, den Zugängen und den vorhandenen Funktionen ab.",
  },
  {
    question:
      "Kann ich nur eine einzelne Leistungsseite verbessern lassen?",
    answer:
      "Ja. Sie können nur eine einzelne Leistungsseite verbessern oder das Kontaktformular optimieren. Die übrige Website bleibt, wie sie ist.",
  },
  {
    question: "Was ist im Preis ab 329 € enthalten?",
    answer:
      "Der Einstieg umfasst die Prüfung und konkrete Überarbeitung einer bestehenden Leistungsseite. Je nach Befund verbessere ich Seitentitel, Meta-Beschreibung, Überschriften, Inhalte und interne Links. Wenn passende Informationen vorliegen, kann ich Kundenfragen, Einsatzgebiete oder echte Projektbeispiele ergänzen. Eine kurze Zusammenfassung der Änderungen ist enthalten.",
    links: [
      {
        label: "Umfang des Einstiegsangebots",
        href: `#${websiteOptimierungOfferId}`,
      },
    ],
  },
  {
    question:       "Welche Zugänge brauchst du für die Umsetzung?",
    answer:
      "In der Regel Zugang zum Website-System, also zum Beispiel zu WordPress oder zum Baukasten. Welche Zugänge genau nötig sind, sage ich dir nach der Prüfung. Zugangsdaten brauche ich erst, wenn du den Umfang freigegeben hast.",
  },
  {
    question: "Kann ich nach der Änderung meine Inhalte weiterhin selbst pflegen?",
    answer:
      "Ja, soweit Ihr System das bisher schon erlaubt. Ich ändere die vereinbarte Stelle und lasse Ihnen die Pflege, die Sie heute schon haben. Texte und Bilder ändern Sie weiter selbst, wenn Ihr System das vorsieht.",
  },
];

export const websiteOptimierungRelated = {
  eyebrow: "Einordnung",
  title: "Mehr Möglichkeiten für Ihren Online-Auftritt",
  lead: "Die gezielte Verbesserung bleibt die Leistung dieser Seite. Sichtbarkeit und ein Neuaufbau für Handwerk sind eigene Wege.",
  items: [
    {
      label: "Lokale Suchmaschinenoptimierung",
      text: "Wenn die bestehende Website bei regionalen Suchanfragen verständlicher werden soll.",
      href: "/lokale-seo",
    },
    {
      label: "SEO-Betreuung in Darmstadt",
      text: "Für Betriebe, deren Kunden in Darmstadt nach der Leistung suchen.",
      href: "/seo-darmstadt",
    },
    {
      label: "Websites für Handwerksbetriebe",
      text: "Wenn Leistungen, Einsatzgebiet und Anfragen neu aufgebaut werden sollen.",
      href: "/webdesign-handwerker",
    },
  ],
} as const;

export const websiteOptimierungClosing = {
  title: "Welche Leistungsseite soll ich mir ansehen?",
  lead: "Schick mir den Link zu deiner Website und schreib kurz, welche Seite ich überarbeiten soll.",
  cta: "Per E-Mail anfragen",
  ctaHref: websiteOptimierungContactHref,
} as const;
