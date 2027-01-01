import { ratgeberArticleQuelle } from "@/data/contact-sources";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { RatgeberArticle } from "../types";

const quelle = ratgeberArticleQuelle("was-braucht-eine-handwerker-website");

export const handwerkerWebsite: RatgeberArticle = {
  slug: "was-braucht-eine-handwerker-website",
  status: "published",
  category: "webdesign",
  title: "Was braucht eine gute Handwerker-Website? Die vollständige Checkliste",
  description:
    "Leistungsseiten, Einsatzgebiet, Projektfotos, Kontakt am Handy und Karrierebereich: was eine Handwerker-Website wirklich braucht, mit Beispielen aus fünf Gewerken.",
  seoTitle: "Handwerker-Website: Die vollständige Checkliste",
  metaDescription:
    "Was braucht eine gute Handwerker-Website? Leistungsseiten, Einsatzgebiet, Referenzen, Kontakt am Handy, Karrierebereich und lokale SEO – mit Checkliste.",
  publishedAt: "2026-12-15",
  updatedAt: "2027-01-01",
  author: "maik-schmidt",
  intro:
    "Die meisten Handwerksbetriebe haben genug zu tun. Trotzdem lohnt sich eine gute Website: Sie bringt die passenden Aufträge statt irgendwelcher Anfragen, hilft bei der Suche nach Fachkräften und beantwortet Fragen, für die sonst das Telefon klingelt. Diese Checkliste zeigt, was dafür nötig ist und was Sie sich sparen können.",
  shortAnswer:
    "Eine gute Handwerker-Website braucht klare Seiten zu den einzelnen Leistungen, ein sichtbares Einsatzgebiet, Fotos echter Projekte, eine Telefonnummer, die am Smartphone mit einem Tipp erreichbar ist, und ein kurzes Anfrageformular. Dazu kommen Vertrauenssignale wie Team und Bewertungen, die lokalen SEO-Grundlagen und, wenn Sie Personal suchen, ein Karrierebereich.",
  keyTakeaways: [
    "Kunden wollen in Sekunden sehen: Macht der Betrieb, was ich brauche, und kommt er zu mir?",
    "Eigene Seiten pro Leistung helfen Kunden und Google gleichermaßen.",
    "Echte Projektfotos überzeugen mehr als jedes Stockfoto.",
    "Die meisten Besucher kommen über das Smartphone, Anruf und Anfrage müssen dort einfach sein.",
    "Ein Karrierebereich ist für viele Betriebe heute genauso wichtig wie die Kundenansprache.",
  ],
  sections: [
    {
      id: "warum-eigene-website",
      title: "Warum Handwerker eine eigene Website brauchen",
      blocks: [
        {
          type: "p",
          text: "Viele Betriebe bekommen Aufträge über Empfehlungen. Aber auch wer empfohlen wurde, schaut sich vor dem Anruf meist kurz die Website an. Fehlt sie oder wirkt sie veraltet, entsteht schnell der Eindruck, der Betrieb sei nicht mehr aktiv.",
        },
        {
          type: "p",
          text: "Profile auf Portalen oder in sozialen Netzwerken sind eine sinnvolle Ergänzung, aber Sie bestimmen dort weder die Regeln noch die Darstellung. Die eigene Website ist der einzige Ort, an dem Sie selbst entscheiden, was Kunden über Ihren Betrieb erfahren.",
        },
      ],
    },
    {
      id: "leistungsseiten",
      title: "Klare Seiten zu Ihren Leistungen",
      blocks: [
        {
          type: "p",
          text: "Ein Satz wie „Wir bieten alle Leistungen rund ums Haus“ hilft niemandem. Kunden suchen konkret: „Wallbox installieren“, „Bad sanieren“, „Pflasterarbeiten“. Jede wichtige Leistung sollte deshalb eine eigene Seite haben.",
        },
        {
          type: "checklist",
          title: "Das gehört auf eine gute Leistungsseite",
          items: [
            "Eine klare Überschrift, die die Leistung benennt",
            "Für wen die Leistung gedacht ist, privat, gewerblich oder beides",
            "Wie der Ablauf aussieht, vom ersten Kontakt bis zur Abnahme",
            "Fotos von passenden Projekten",
            "Ein direkter Weg zur Anfrage am Ende der Seite",
          ],
        },
      ],
    },
    {
      id: "einsatzgebiet",
      title: "Einsatzgebiet und Standort sichtbar machen",
      blocks: [
        {
          type: "p",
          text: "Die zweite Frage jedes Kunden lautet: Kommt der Betrieb zu mir? Nennen Sie Ihr Einsatzgebiet konkret, etwa die Orte im Umkreis oder die Landkreise, in denen Sie arbeiten. Das hilft Besuchern und Google, Ihre Website richtig zuzuordnen.",
        },
        {
          type: "callout",
          tone: "tip",
          title: "Keine Ortsseiten auf Vorrat",
          text: "Zwanzig fast identische Seiten für zwanzig Orte bringen wenig und wirken schnell unseriös. Besser ist eine klare Angabe des Einsatzgebiets und, wo es echte Projekte gibt, Referenzen mit Ortsbezug.",
        },
      ],
    },
    {
      id: "referenzen",
      title: "Echte Projekte und Referenzfotos",
      blocks: [
        {
          type: "p",
          text: "Nichts überzeugt so sehr wie die eigene Arbeit. Zeigen Sie abgeschlossene Projekte mit Foto, einer kurzen Beschreibung der Aufgabe und, wenn der Kunde einverstanden ist, dem Ort. Vorher-nachher-Bilder wirken besonders stark, wenn Sie passendes Material haben.",
        },
        {
          type: "p",
          text: "Gute Fotos müssen nicht vom Profi sein. Ein aktuelles Smartphone, Tageslicht und eine aufgeräumte Baustelle reichen oft. Wichtig ist, dass es Ihre Projekte sind und nicht Bilder aus einer Datenbank.",
        },
      ],
    },
    {
      id: "kontakt-am-handy",
      title: "Kontakt am Smartphone: ein Tipp genügt",
      blocks: [
        {
          type: "p",
          text: "Wer einen Handwerker sucht, tut das oft unterwegs oder abends auf dem Sofa, meistens am Smartphone. Deshalb müssen die wichtigsten Wege zur Kontaktaufnahme dort sofort sichtbar und mit einem Tipp nutzbar sein.",
        },
        {
          type: "list",
          items: [
            "Telefonnummer als anklickbarer Link, gut sichtbar im oberen Bereich",
            "Ein Button zur Anfrage auf jeder Leistungsseite",
            "Erreichbarkeitszeiten, damit niemand ins Leere anruft",
            "WhatsApp oder E-Mail als Alternative, wenn Sie das im Alltag nutzen",
          ],
        },
      ],
    },
    {
      id: "anfrageformular",
      title: "Ein Anfrageformular, das vorsortiert",
      blocks: [
        {
          type: "p",
          text: "Ein gutes Formular spart Ihnen Rückfragen. Es fragt nur ab, was Sie für eine erste Einschätzung wirklich brauchen, und ist am Smartphone in einer Minute ausgefüllt.",
        },
        {
          type: "checklist",
          title: "Sinnvolle Felder",
          items: [
            "Art des Vorhabens, zum Beispiel als Auswahl",
            "Ort oder Postleitzahl",
            "Kurze Beschreibung",
            "Telefonnummer und bevorzugte Rückrufzeit",
            "Optional: Fotos hochladen",
          ],
        },
      ],
    },
    {
      id: "vertrauen",
      title: "Vertrauen aufbauen",
      blocks: [
        {
          type: "p",
          text: "Bevor jemand einen Betrieb ins Haus lässt, will er wissen, mit wem er es zu tun hat. Diese Elemente schaffen Vertrauen:",
        },
        {
          type: "list",
          items: [
            "Fotos von Team, Inhaber und Fahrzeugen",
            "Qualifikationen wie Meisterbrief oder Innungsmitgliedschaft, wenn sie zutreffen",
            "Echte Kundenstimmen oder ein Hinweis auf Ihre Google-Bewertungen",
            "Ein vollständiges Impressum mit Adresse",
            "Ein kurzer Abschnitt zur Geschichte des Betriebs",
          ],
        },
      ],
    },
    {
      id: "karriere",
      title: "Ein Karrierebereich für Fachkräfte und Azubis",
      blocks: [
        {
          type: "p",
          text: "Für viele Betriebe ist nicht der Auftrag knapp, sondern das Personal. Interessierte Fachkräfte und Azubis schauen sich fast immer zuerst die Website an. Ein eigener Karrierebereich zeigt offene Stellen, gibt Einblicke in den Arbeitsalltag und macht die Bewerbung einfach, idealerweise in wenigen Schritten am Smartphone.",
        },
        {
          type: "example",
          label: "Aus der Praxis",
          title: "Elektrotechnik Mager, Groß-Gerau",
          text: "Beim Relaunch der Website von Elektrotechnik Mager wurde ein eigener Karrierebereich integriert. Bewerbungen haben dort einen eigenen Weg, getrennt vom Kontaktformular für Kundenanfragen.",
          link: { label: "Projekt ansehen", href: "/portfolio/elektrotechnik-betrieb" },
        },
      ],
    },
    {
      id: "lokale-seo",
      title: "Lokale SEO-Grundlagen",
      blocks: [
        {
          type: "p",
          text: "Damit Ihr Betrieb bei Suchen wie „Elektriker Groß-Gerau“ auftaucht, muss Google verstehen, was Sie machen und wo. Die Grundlagen gehören in jede Handwerker-Website:",
        },
        {
          type: "checklist",
          items: [
            "Seitentitel, die Leistung und Region nennen",
            "Eine klare Überschriftenstruktur auf jeder Seite",
            "Name, Adresse und Telefonnummer überall identisch",
            "Interne Links zwischen verwandten Leistungen",
            "Schnelle Ladezeiten und gute Darstellung auf dem Smartphone",
          ],
        },
        {
          type: "p",
          text: "Mehr dazu auf der Seite zur [lokalen Suchmaschinenoptimierung](/lokale-seo). Wichtig: Diese Grundlagen sind eine Voraussetzung, keine Garantie für bestimmte Platzierungen.",
        },
      ],
    },
    {
      id: "unternehmensprofil",
      title: "Website und Google Unternehmensprofil verbinden",
      blocks: [
        {
          type: "p",
          text: "Bei regionalen Suchen erscheinen oft zuerst die Einträge aus Google Maps. Das Unternehmensprofil und die Website sollten deshalb zusammenpassen: dieselben Kontaktdaten, dieselben Leistungen, und das Profil verlinkt auf die passende Seite Ihrer Website.",
        },
        {
          type: "p",
          text: "Laut [Google](https://support.google.com/business/answer/7091?hl=de) hängt das lokale Ranking von Relevanz, Entfernung und Bekanntheit ab. Vollständige Angaben, aktuelle Fotos und Antworten auf Bewertungen helfen. Wie das konkret aussieht, steht unter [Google Unternehmensprofil optimieren](/leistungen/google-unternehmensprofil).",
        },
      ],
    },
    {
      id: "technik-und-recht",
      title: "Technik und rechtliche Pflichtangaben",
      blocks: [
        {
          type: "list",
          items: [
            "**Schnell:** Bilder komprimiert, keine unnötigen Erweiterungen.",
            "**Mobil:** Jede Seite auf dem Smartphone geprüft.",
            "**Sicher:** Verschlüsselte Verbindung (HTTPS) und regelmäßige Updates.",
            "**Pflegbar:** Sie können Projekte und Stellen selbst ergänzen, wenn das vereinbart ist.",
            "**Rechtlich:** Impressum, Datenschutzerklärung und, falls nötig, ein Cookie-Hinweis.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Hinweis",
          text: "Die rechtlichen Anforderungen hängen vom Einzelfall ab. Für verbindliche Auskünfte wenden Sie sich an eine Rechtsberatung.",
        },
      ],
    },
    {
      id: "beispiele-nach-gewerk",
      title: "Beispiele: Worauf es je nach Gewerk ankommt",
      blocks: [
        {
          type: "p",
          text: "Die Grundlagen gelten für alle. Die Schwerpunkte unterscheiden sich aber je nach Gewerk:",
        },
        {
          type: "table",
          caption: "Schwerpunkte nach Gewerk",
          head: ["Gewerk", "Was Kunden suchen", "Was die Website zeigen sollte"],
          rows: [
            [
              "Elektriker",
              "Installation, E-Mobilität, Photovoltaik, Notdienst",
              "Leistungen für Privat- und Gewerbekunden getrennt, Erreichbarkeit, Karriere",
            ],
            [
              "Garten- und Landschaftsbau",
              "Gartengestaltung, Pflaster, Pflege",
              "Große Projektfotos, saisonale Leistungen, Einsatzgebiet",
            ],
            [
              "Bauunternehmen",
              "Rohbau, Umbau, Sanierung",
              "Klare Leistungsstruktur, Referenzprojekte, Ansprechpartner",
            ],
            [
              "Maler",
              "Innen- und Fassadenarbeiten, Bodenbeläge",
              "Vorher-nachher-Bilder, Ablauf, Farbberatung",
            ],
            [
              "SHK",
              "Heizung, Bad, Wärmepumpe, Notdienst",
              "Notdienst-Hinweis, Förderthemen, Wartungsangebote",
            ],
          ],
        },
        {
          type: "example",
          label: "Aus der Praxis",
          title: "Baudienstleistungen Hofmann, Rhein-Main",
          text: "Für Baudienstleistungen Hofmann in Reinheim wurde die Website neu aufgebaut. Rohbau, Umbau, Erdarbeiten, Sonderprojekte und der mobile Kranservice haben eigene Seiten. Abgeschlossene Bauprojekte sind einzeln dokumentiert, der Weg zur Anfrage bleibt kurz.",
          link: {
            label: "Projekt ansehen",
            href: "/portfolio/baudienstleistungen-hofmann",
          },
        },
      ],
    },
    {
      id: "checkliste",
      title: "Die vollständige Checkliste",
      blocks: [
        { type: "infographic", variant: "handwerker-website" },
        {
          type: "checklist",
          title: "Inhalte",
          items: [
            "Eigene Seite für jede wichtige Leistung",
            "Einsatzgebiet konkret benannt",
            "Echte Projektfotos mit kurzer Beschreibung",
            "Team, Inhaber und Qualifikationen vorgestellt",
            "Kundenstimmen oder Hinweis auf Bewertungen",
            "Karrierebereich, wenn Sie Personal suchen",
          ],
        },
        {
          type: "checklist",
          title: "Kontakt",
          items: [
            "Telefonnummer am Smartphone mit einem Tipp erreichbar",
            "Anfrage-Button auf jeder Leistungsseite",
            "Kurzes Formular mit Vorhaben, Ort und Rückrufzeit",
            "Erreichbarkeitszeiten angegeben",
          ],
        },
        {
          type: "checklist",
          title: "Technik und Sichtbarkeit",
          items: [
            "Schnelle Ladezeit und gute Darstellung am Smartphone",
            "Seitentitel mit Leistung und Region",
            "Einheitliche Kontaktdaten auf Website und Google Unternehmensprofil",
            "HTTPS, Impressum und Datenschutzerklärung",
          ],
        },
      ],
    },
    {
      id: "fazit",
      title: "Fazit: Lieber klar als kompliziert",
      blocks: [
        {
          type: "p",
          text: "Eine gute Handwerker-Website muss nicht groß sein. Sie muss die Fragen beantworten, die Kunden und Bewerber haben, und den Weg zum Anruf so kurz wie möglich machen. Wer seine Leistungen klar zeigt, echte Projekte belegt und am Handy gut erreichbar ist, hat den wichtigsten Teil schon erledigt.",
        },
        {
          type: "p",
          text: "Wie ich Websites für Handwerksbetriebe umsetze, steht auf der Seite [Webdesign für Handwerker](/webdesign-handwerker). Haben Sie schon eine Website, die nicht mehr passt, lesen Sie den Ratgeber zum [Relaunch ohne SEO-Verluste](/ratgeber/website-relaunch-ohne-seo-verluste) oder schauen Sie sich an, wie ein [Website-Relaunch](/website-relaunch) bei mir abläuft. Weitere Beispiele finden Sie im [Portfolio](/portfolio).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wie viele Seiten braucht eine Handwerker-Website?",
      answer:
        "So viele, wie Sie wichtige Leistungen haben, plus Startseite, Über uns, Referenzen, Kontakt und gegebenenfalls Karriere. Für viele Betriebe sind das zwischen fünf und fünfzehn Seiten.",
    },
    {
      question: "Brauche ich professionelle Fotos?",
      answer:
        "Nicht zwingend. Gute Smartphone-Fotos bei Tageslicht von echten Projekten wirken oft glaubwürdiger als perfekte Studiobilder. Für Team- und Inhaberfotos lohnt sich ein professionelles Shooting eher.",
    },
    {
      question: "Reicht ein Profil bei Google oder auf Social Media?",
      answer:
        "Als Ergänzung ja, als Ersatz eher nicht. Auf der eigenen Website bestimmen Sie selbst Inhalte und Darstellung, und das Google Unternehmensprofil wirkt stärker, wenn es auf eine gute Website verlinkt.",
    },
    {
      question: "Sollte ich Preise auf meiner Website angeben?",
      answer:
        "Das hängt vom Gewerk ab. Bei standardisierten Leistungen können Richtpreise helfen, unpassende Anfragen zu vermeiden. Bei individuellen Projekten reicht oft eine Erklärung, wovon der Preis abhängt.",
    },
  ],
  sources: [
    {
      label: "Google Unternehmensprofil-Hilfe: Lokales Ranking verbessern",
      href: "https://support.google.com/business/answer/7091?hl=de",
    },
    {
      label: "Google: SEO-Startleitfaden",
      href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=de",
    },
  ],
  relatedServices: [
    {
      label: "Webdesign für Handwerker",
      text: "Neue Websites und Überarbeitungen für Handwerksbetriebe.",
      href: "/webdesign-handwerker",
    },
    {
      label: "Lokale SEO",
      text: "Damit Ihr Betrieb bei Suchen mit Ortsbezug auftaucht.",
      href: "/lokale-seo",
    },
    {
      label: "Google Unternehmensprofil",
      text: "Profil, Fotos und Bewertungen passend zur Website.",
      href: "/leistungen/google-unternehmensprofil",
    },
    {
      label: "Website-Relaunch",
      text: "Bestehende Websites neu aufbauen, ohne Sichtbarkeit zu verschenken.",
      href: "/website-relaunch",
    },
  ],
  relatedArticles: ["wie-lange-dauert-seo", "website-relaunch-ohne-seo-verluste"],
  inArticleCta: {
    afterSectionId: "checkliste",
    text: "Sie planen eine neue Website für Ihren Betrieb?",
    buttonLabel: "Webdesign für Handwerker anfragen",
    href: contactLeistungOnly("webdesign", quelle),
  },
  cta: {
    title: "Sie möchten wissen, was Ihrer Handwerker-Website noch fehlt?",
    lead: "Schicken Sie mir Ihr Gewerk, Ihren Standort und, falls vorhanden, den Link zu Ihrer Website. Ich sage Ihnen, wo der größte Hebel liegt.",
    primaryLabel: "Kostenloses Erstgespräch",
    primaryHref: contactLeistungOnly("webdesign", quelle),
  },
};
