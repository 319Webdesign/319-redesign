/**
 * Inhalte der Landingpage /website-optimierung.
 * Sie-Ansprache, aus Maiks Ich-Perspektive.
 */

export const websiteOptimierungPath = "/website-optimierung";

export const websiteOptimierungTitle = "Bestehende Website verbessern";

export const websiteOptimierungContactHref =
  "/kontakt?thema=website-optimierung";

export const websiteOptimierungMeta = {
  title: "Bestehende Website verbessern lassen | 319Webdesign",
  description:
    "Ihre Website steht bereits? Ich verbessere Leistungsseiten, Kontaktwege und Formulare. Anfrageweg ab 229 € einmalig. Für Betriebe im Raum Trebur und Groß-Gerau.",
} as const;

/** Kurztext für die Leistungsübersicht. */
export const websiteOptimierungCardLead =
  "Ihre Website steht bereits? Ich verbessere gezielt den Anfrageweg, eine Leistungsseite oder einen anderen vereinbarten Bereich. Einstieg ab 229 € einmalig.";

export const websiteOptimierungHero = {
  headline: "Bestehende Website verbessern lassen",
  lead: "Ihre Website steht bereits? Ich helfe Ihnen, konkrete Stellen zu verbessern. Zum Beispiel mache ich den Weg zur Anfrage einfacher, überarbeite eine unklare Leistungsseite oder ergänze passende Projektbeispiele. Nach einem kurzen Blick auf Ihre Website sage ich Ihnen, was sich in Ihrem aktuellen System umsetzen lässt.",
  primaryCta: "Website und Anliegen schicken",
  primaryHref: websiteOptimierungContactHref,
  secondaryCta: "Beispiel ansehen",
  secondaryHref: "#praxisbeispiel",
} as const;

export const websiteOptimierungExampleId = "praxisbeispiel";

export const websiteOptimierungOfferId = "anfrageweg";

export const websiteOptimierungCases = {
  title: "Was möchten Sie auf Ihrer Website verbessern?",
  lead: "Sie können Ihre Website überarbeiten lassen, ohne sie neu zu bauen. Oft reicht es, eine Firmenwebsite an genau der Stelle zu verbessern, die im Alltag stört.",
  items: [
    {
      title: "Anfrageweg vereinfachen",
      problem:
        "Besucher lesen über eine Leistung und landen anschließend in einem allgemeinen Kontaktbereich. Dort ist nicht erkennbar, worum es geht.",
      change:
        "Ich setze einen passenden Anfrage-Button direkt bei der Leistung. Wenn das System es unterstützt, wähle ich das Anliegen im vorhandenen Formular vor.",
      benefit:
        "So lässt sich der Anfrageweg auf der Website verbessern. Sie erkennen beim Eingang, welche Leistung gemeint ist.",
    },
    {
      title: "Eine Leistung verständlicher darstellen",
      problem:
        "Eine wichtige Leistung steht bisher nur in einer kurzen Aufzählung. Interessenten können Umfang und Einsatzgebiet schlecht einschätzen.",
      change:
        "Ich überarbeite die vorhandene Leistungsseite so, dass Interessenten den Leistungsumfang und das Einsatzgebiet einschätzen und gezielt anfragen können.",
      benefit:
        "Wer die Leistung sucht, erkennt schneller, ob Ihr Betrieb passt, und findet direkt den passenden Anfrageweg.",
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
    "Eine WordPress-Website überarbeiten, eine Next.js-Seite anpassen oder einen Website-Baukasten ergänzen kommt grundsätzlich infrage. Auch selbst erstellte oder KI-unterstützt erstellte Websites. Sie können Ihre Homepage optimieren lassen, wenn sich die gewünschte Änderung umsetzen lässt. Das hängt von System, Zugängen und vorhandenen Funktionen ab.",
  region:
    "Ich unterstütze damit regionale Unternehmen im Rhein-Main-Gebiet, vor allem mit Website-Optimierung für Handwerksbetriebe in Trebur und im Raum Groß-Gerau und Darmstadt.",
} as const;

export const websiteOptimierungOffer = {
  title: "Anfrageweg auf einer Leistungsseite verbessern",
  price: "Ab 229 € einmalig für einen einfachen Fall.",
  includesLabel: "Vereinbarter Umfang",
  includes: [
    "Eine bestehende Leistungsseite und ihren Anfrageweg am Smartphone prüfen.",
    "Einen kurzen Hinweis und einen passenden Anfrage-Button ergänzen.",
    "Das Anliegen im vorhandenen Formular vorauswählen, sofern das technisch möglich ist.",
    "Den Weg vom Klick am Smartphone bis zum Eingang einer Testanfrage prüfen.",
  ],
  note: "Den Festpreis bestätige ich, nachdem ich Website, Zugang und Formular geprüft habe. Ein neues Formular, individuelle Entwicklung und Änderungen an mehreren Seiten kalkuliere ich separat. Der Einstiegspreis gilt für dieses konkrete Paket. Andere Optimierungen bekommen ein Angebot nach Aufwand.",
  cta: "Anfrageweg besprechen",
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
      "Ja. Sie können Ihre bestehende Website optimieren lassen und behalten Domain, System und alle Seiten, die wir nicht anfassen. Einen kompletten Neubau brauche ich dafür nicht.",
  },
  {
    question:
      "Arbeiten Sie auch mit WordPress, Next.js und Website-Baukästen?",
    answer:
      "Ja. WordPress, Next.js, Website-Baukästen und auch selbst oder mit KI erstellte Seiten kommen grundsätzlich infrage. Ob sich die gewünschte Änderung umsetzen lässt, hängt vom System, den Zugängen und den vorhandenen Funktionen ab.",
  },
  {
    question:
      "Kann ich nur eine einzelne Leistungsseite oder mein Kontaktformular verbessern lassen?",
    answer:
      "Ja. Sie können nur eine einzelne Leistungsseite verbessern oder das Kontaktformular optimieren. Die übrige Website bleibt, wie sie ist.",
  },
  {
    question: "Was ist im Preis ab 229 € enthalten?",
    answer:
      "Der Preis gilt für einen einfachen Anfrageweg auf einer bestehenden Leistungsseite. Ich prüfe die Seite am Smartphone, ergänze einen kurzen Hinweis und einen passenden Anfrage-Button und wähle das Anliegen im vorhandenen Formular vor, wenn das technisch möglich ist. Danach prüfe ich den Weg bis zum Eingang einer Testanfrage. Den Festpreis bestätige ich nach einem Blick auf Website, Zugang und Formular. Ein neues Formular, individuelle Entwicklung und Änderungen an mehreren Seiten kalkuliere ich separat.",
    links: [
      {
        label: "Umfang des Einstiegsangebots",
        href: `#${websiteOptimierungOfferId}`,
      },
    ],
  },
  {
    question: "Welche Zugänge brauchen Sie für die Umsetzung?",
    answer:
      "In der Regel Zugang zum Website-System, also zum Beispiel zu WordPress oder zum Baukasten, und bei Bedarf zum Formular. Welche Zugänge genau nötig sind, sage ich Ihnen nach der Prüfung. Zugangsdaten brauche ich erst, wenn Sie den Umfang freigegeben haben.",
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
  title: "Was soll auf Ihrer Website einfacher werden?",
  lead: "Schicken Sie mir den Link zu Ihrer Website und schreiben Sie in ein bis zwei Sätzen, was Sie verbessern möchten.",
  cta: "Website und Anliegen schicken",
  ctaHref: websiteOptimierungContactHref,
} as const;
