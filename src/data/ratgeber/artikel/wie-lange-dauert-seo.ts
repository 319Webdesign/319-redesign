import { ratgeberArticleQuelle } from "@/data/contact-sources";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { RatgeberArticle } from "../types";

const quelle = ratgeberArticleQuelle("wie-lange-dauert-seo");

export const wieLangeDauertSeo: RatgeberArticle = {
  slug: "wie-lange-dauert-seo",
  status: "published",
  featured: true,
  category: "seo",
  title:
    "Wie lange dauert SEO? Wann Unternehmen mit ersten Ergebnissen rechnen können",
  description:
    "Crawling, Indexierung, Rankings und Anfragen: was nach Wochen realistisch ist, was nach Monaten, und welche Faktoren die Dauer bestimmen.",
  seoTitle: "Wie lange dauert SEO? Zeitrahmen und erste Ergebnisse",
  metaDescription:
    "Wie lange dauert Suchmaschinenoptimierung wirklich? Erfahren Sie, wann erste SEO-Ergebnisse sichtbar werden und welche Faktoren die Dauer beeinflussen.",
  publishedAt: "2026-12-15",
  author: "maik-schmidt",
  intro:
    "„Wann sehen wir Ergebnisse?“ ist die Frage, die ich im Erstgespräch zu SEO am häufigsten höre. Die ehrliche Antwort hat zwei Teile: Manche Veränderungen zeigen sich nach wenigen Wochen, belastbare Ergebnisse brauchen meist mehrere Monate. Dieser Artikel erklärt, woran das liegt und woran Sie erkennen, ob sich etwas bewegt.",
  shortAnswer:
    "Erste messbare Veränderungen, etwa mehr Impressionen in der Google Search Console, zeigen sich oft nach einigen Wochen. Spürbare Entwicklungen bei Rankings und Klicks brauchen meist drei bis sechs Monate, belastbare Ergebnisse bei Anfragen eher sechs bis zwölf Monate. Das sind Richtwerte: Ausgangslage, Wettbewerb und Umfang der Maßnahmen können den Verlauf deutlich verändern.",
  keyTakeaways: [
    "Google braucht Zeit, um Änderungen zu erfassen. Laut Google kann allein das Crawling einige Tage bis mehrere Wochen dauern.",
    "Crawling, Indexierung, Rankings, Impressionen, Klicks und Anfragen sind verschiedene Stufen, die nacheinander sichtbar werden.",
    "Bestehende Websites mit Geschichte reagieren meist schneller als neue Domains.",
    "Wer Platz 1 in kurzer Zeit garantiert, ist laut Google nicht vertrauenswürdig.",
    "Bewerten Sie Änderungen frühestens nach einigen Wochen und immer über vergleichbare Zeiträume.",
  ],
  sections: [
    {
      id: "warum-seo-zeit-braucht",
      title: "Warum SEO Zeit braucht",
      blocks: [
        {
          type: "p",
          text: "Wenn Sie eine Seite überarbeiten, sieht Google das nicht sofort. Die Suchmaschine muss die Seite erst erneut abrufen, den Inhalt verarbeiten, neu einordnen und mit allen anderen Seiten vergleichen, die zu denselben Suchanfragen passen. Jeder dieser Schritte braucht Zeit, und Google entscheidet selbst, wann eine Seite wieder an der Reihe ist.",
        },
        {
          type: "p",
          text: "Google schreibt dazu im [SEO-Startleitfaden](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=de), dass sich manche Änderungen innerhalb weniger Stunden auswirken, andere erst nach mehreren Monaten. Die Empfehlung: einige Wochen abwarten, bevor man beurteilt, ob eine Maßnahme etwas gebracht hat.",
        },
        {
          type: "p",
          text: "Dazu kommt: SEO ist selten eine einzelne Änderung. Meist geht es um mehrere Bausteine wie Technik, Inhalte, Seitenstruktur und das Google Unternehmensprofil, die sich gegenseitig verstärken. Bis alle greifen, vergehen in der Regel Monate.",
        },
      ],
    },
    {
      id: "stufen-der-sichtbarkeit",
      title: "Crawling, Indexierung, Rankings und Anfragen sind nicht dasselbe",
      blocks: [
        {
          type: "p",
          text: "Viele Missverständnisse entstehen, weil „SEO-Ergebnis“ für jeden etwas anderes bedeutet. Es hilft, die Stufen zu trennen. Sie werden ungefähr in dieser Reihenfolge sichtbar:",
        },
        {
          type: "table",
          caption: "Die Stufen bis zur Anfrage (Zeitangaben sind Richtwerte)",
          head: ["Stufe", "Was passiert", "Typischer Zeitrahmen", "Wo Sie es sehen"],
          rows: [
            [
              "Crawling",
              "Google ruft die Seite ab",
              "Einige Tage bis mehrere Wochen",
              "URL-Prüfung in der Search Console",
            ],
            [
              "Indexierung",
              "Google nimmt die Seite in den Suchindex auf",
              "Nach dem Crawling, nicht garantiert",
              "Bericht „Seitenindexierung“",
            ],
            [
              "Impressionen",
              "Die Seite erscheint in Suchergebnissen",
              "Oft die erste messbare Veränderung",
              "Leistungsbericht",
            ],
            [
              "Rankings",
              "Die Seite steigt für passende Suchanfragen",
              "Wochen bis Monate",
              "Leistungsbericht, durchschnittliche Position",
            ],
            [
              "Klicks",
              "Suchende besuchen die Seite",
              "Meist nach besseren Positionen",
              "Leistungsbericht",
            ],
            [
              "Anfragen",
              "Besucher nehmen Kontakt auf",
              "Zuletzt, oft nach Monaten",
              "Formular, Telefon, E-Mail",
            ],
          ],
        },
        {
          type: "p",
          text: "Laut der [Google-Dokumentation zum erneuten Crawlen](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=de) kann das Crawling „einige Tage oder mehrere Wochen dauern“. Eine Anfrage über das URL-Prüftool garantiert außerdem nicht, dass die Seite überhaupt in die Suchergebnisse aufgenommen wird.",
        },
      ],
    },
    {
      id: "realistischer-zeitplan",
      title: "Ein realistischer Zeitplan",
      blocks: [
        {
          type: "p",
          text: "So sieht der Verlauf in vielen Projekten aus, die ich betreue. Er ist kein Versprechen, sondern eine Orientierung, damit Sie wissen, was wann normal ist.",
        },
        { type: "infographic", variant: "seo-zeitplan" },
        {
          type: "timeline",
          items: [
            {
              period: "Woche 1–4",
              title: "Fundament",
              text: "Technische Fehler werden behoben, Seitentitel und Struktur überarbeitet, die Search Console eingerichtet. In den Zahlen passiert noch wenig, weil Google die Änderungen erst erfassen muss.",
            },
            {
              period: "Monat 2–3",
              title: "Erste Signale",
              text: "Überarbeitete Seiten werden neu gecrawlt. Häufig steigen zuerst die Impressionen für Suchbegriffe, für die die Seite vorher kaum sichtbar war.",
            },
            {
              period: "Monat 3–6",
              title: "Spürbare Bewegung",
              text: "Positionen verbessern sich für die wichtigsten Leistungen, Klicks nehmen zu. Jetzt lässt sich erkennen, welche Seiten funktionieren und welche nachgeschärft werden müssen.",
            },
            {
              period: "Monat 6–12",
              title: "Belastbare Ergebnisse",
              text: "Die Entwicklung stabilisiert sich. Erst in diesem Zeitraum lässt sich seriös beurteilen, ob über die Website mehr passende Anfragen kommen.",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Richtwerte, keine Zusage",
          text: "In einer Nische mit wenig Wettbewerb kann es schneller gehen, bei umkämpften Begriffen oder einer neuen Domain deutlich länger. Rankings können zwischendurch auch schwanken, ohne dass etwas falsch gelaufen ist.",
        },
      ],
    },
    {
      id: "faktoren",
      title: "Welche Faktoren die Dauer beeinflussen",
      blocks: [
        {
          type: "p",
          text: "Warum geht es bei einem Betrieb schneller als beim anderen? Diese Punkte machen den größten Unterschied:",
        },
        {
          type: "list",
          items: [
            "**Ausgangslage:** Eine Website, die schon für einige Begriffe gefunden wird, hat einen Vorsprung gegenüber einer neuen Domain.",
            "**Technik:** Ladezeit, Darstellung auf dem Smartphone und eine saubere Seitenstruktur entscheiden mit, wie gut Google die Seiten erfassen kann.",
            "**Wettbewerb:** Je mehr Anbieter um denselben Suchbegriff konkurrieren, desto länger dauert der Weg nach oben.",
            "**Suchbegriffe:** Ein konkreter Begriff wie „Badsanierung Groß-Gerau“ ist schneller erreichbar als ein allgemeiner wie „Badsanierung“.",
            "**Inhalte:** Seiten, die eine Frage besser beantworten als andere, setzen sich eher durch.",
            "**Kontinuität:** Einmalige Optimierung bringt weniger als regelmäßige Arbeit an Inhalten und Struktur.",
            "**Bekanntheit:** Erwähnungen und Verweise von anderen Websites, etwa von Verbänden, Partnern oder regionalen Medien.",
          ],
        },
      ],
    },
    {
      id: "neue-und-bestehende-websites",
      title: "Neue Website oder bestehende Website",
      blocks: [
        {
          type: "p",
          text: "Eine **neue Domain** startet bei null. Google kennt sie noch nicht und hat keine Erfahrungswerte. Hier sind sechs bis zwölf Monate bis zu stabilen Ergebnissen eher die Regel als die Ausnahme.",
        },
        {
          type: "p",
          text: "Eine **bestehende Website** mit einigen Jahren Geschichte reagiert oft schneller auf Verbesserungen, weil Google sie regelmäßig besucht. Wenn eine Leistungsseite bereits auf Seite zwei der Suchergebnisse steht, kann eine gezielte Überarbeitung schon nach wenigen Wochen Wirkung zeigen.",
        },
        {
          type: "p",
          text: "Ein Sonderfall ist der **Relaunch**: Wenn sich viele Adressen gleichzeitig ändern, muss Google die Website neu einordnen. Vorübergehende Schwankungen sind dann normal. Wie Sie das Risiko kleinhalten, steht im Ratgeber [Website-Relaunch ohne SEO-Verluste](/ratgeber/website-relaunch-ohne-seo-verluste).",
        },
      ],
    },
    {
      id: "lokale-seo",
      title: "Wie lange dauert lokale SEO?",
      blocks: [
        {
          type: "p",
          text: "Bei regionalen Suchanfragen wie „Elektriker Darmstadt“ spielt neben der Website das Google Unternehmensprofil eine große Rolle. Änderungen am Profil, etwa korrigierte Kategorien oder neue Fotos, werden oft schneller sichtbar als Änderungen auf der Website.",
        },
        {
          type: "p",
          text: "Google nennt in seiner [Hilfe zum lokalen Ranking](https://support.google.com/business/answer/7091?hl=de) drei Faktoren: Relevanz, Entfernung und Bekanntheit. Die Entfernung können Sie nicht beeinflussen. Relevanz und Bekanntheit wachsen mit vollständigen Angaben, echten Bewertungen und einer Website, die zum Profil passt. Bewertungen kommen nicht über Nacht, deshalb ist auch lokale SEO ein Thema von Monaten.",
        },
        {
          type: "p",
          text: "Mehr zu den Grundlagen finden Sie auf der Seite zur [lokalen Suchmaschinenoptimierung](/lokale-seo) und zur [Optimierung des Google Unternehmensprofils](/leistungen/google-unternehmensprofil).",
        },
      ],
    },
    {
      id: "wettbewerb",
      title: "Der Wettbewerb entscheidet mit",
      blocks: [
        {
          type: "p",
          text: "SEO ist immer ein Vergleich. Google zeigt nicht die „gute“ Seite, sondern die, die für eine Suchanfrage am besten passt. Wie viel Aufwand nötig ist, hängt deshalb stark davon ab, gegen wen Sie antreten.",
        },
        {
          type: "example",
          label: "Vereinfachtes Beispiel",
          title: "Zwei Betriebe, zwei Ausgangslagen",
          text: "Ein Malerbetrieb in einer Kleinstadt im Kreis Groß-Gerau konkurriert für „Maler + Ort“ mit wenigen anderen Betrieben, von denen viele keine eigene Leistungsseite haben. Ein Steuerbüro in Darmstadt trifft für „Steuerberater Darmstadt“ auf Dutzende Kanzleien mit gepflegten Websites. Mit denselben Maßnahmen wird der Malerbetrieb meist deutlich früher sichtbar.",
        },
      ],
    },
    {
      id: "erfolg-messen",
      title: "So messen Sie, ob SEO wirkt",
      blocks: [
        {
          type: "p",
          text: "Das wichtigste Werkzeug ist die kostenlose Google Search Console. Ihr [Leistungsbericht](https://support.google.com/webmasters/answer/7576553?hl=de) zeigt vier Kennzahlen:",
        },
        {
          type: "list",
          items: [
            "**Impressionen:** wie oft Ihre Seiten in den Suchergebnissen erschienen sind.",
            "**Klicks:** wie oft Suchende auf Ihre Website gewechselt sind.",
            "**Klickrate (CTR):** Klicks geteilt durch Impressionen.",
            "**Durchschnittliche Position:** wo Ihre Seiten im Schnitt angezeigt wurden.",
          ],
        },
        {
          type: "checklist",
          title: "Worauf Sie bei der Auswertung achten sollten",
          items: [
            "Vergleichbare Zeiträume gegenüberstellen, etwa die letzten drei Monate mit den drei Monaten davor",
            "Suchanfragen mit Ihrem Firmennamen getrennt von allgemeinen Suchanfragen betrachten",
            "Einzelne Leistungsseiten statt nur die ganze Website ansehen",
            "Saisonale Schwankungen berücksichtigen, zum Beispiel bei Heizung oder Garten",
            "Am Ende die Anfragen zählen, nicht nur Rankings",
          ],
        },
      ],
    },
    {
      id: "unrealistische-versprechen",
      title: "Woran Sie unrealistische Versprechen erkennen",
      blocks: [
        {
          type: "p",
          text: "Weil SEO Zeit braucht, ist die Versuchung groß, sich von schnellen Versprechen überzeugen zu lassen. Google selbst warnt in seinem [Artikel zur Auswahl eines SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de): Niemand kann eine Platzierung auf Position 1 garantieren.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Vorsicht bei diesen Aussagen",
          text: "„Platz 1 in vier Wochen garantiert“, „Wir haben einen besonderen Draht zu Google“, „1.000 Backlinks für 99 Euro“. Gekaufte Links und automatisch erzeugte Massenseiten verstoßen gegen die Richtlinien von Google und können Sichtbarkeit kosten.",
        },
        {
          type: "p",
          text: "Ein seriöser Anbieter nennt Zeiträume als Spanne, erklärt, wovon sie abhängen, und misst Erfolg an Klicks und Anfragen.",
        },
      ],
    },
    {
      id: "beschleunigen",
      title: "Was Sie selbst beschleunigen können",
      blocks: [
        {
          type: "p",
          text: "Zaubern kann niemand, aber einige Dinge sorgen dafür, dass Google Änderungen schneller bemerkt und richtig einordnet:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Technische Fehler zuerst beheben, damit Google die Seiten überhaupt sauber abrufen kann.",
            "Jeder wichtigen Leistung eine eigene, klar benannte Seite geben.",
            "Neue und geänderte Seiten intern verlinken, etwa von der Startseite oder verwandten Seiten.",
            "Eine aktuelle Sitemap in der Search Console einreichen und wichtige Seiten über das URL-Prüftool zur Indexierung anmelden.",
            "Das Google Unternehmensprofil vollständig pflegen.",
            "Dranbleiben: regelmäßig auswerten und nachschärfen statt einmal optimieren und vergessen.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Was nicht hilft",
          text: "Mehrfach dieselbe URL zur Indexierung einreichen. Google schreibt ausdrücklich, dass eine Seite dadurch nicht schneller gecrawlt wird.",
        },
      ],
    },
    {
      id: "fazit",
      title: "Fazit: Geduld mit Plan",
      blocks: [
        {
          type: "p",
          text: "SEO ist kein Schalter, sondern ein Prozess. Rechnen Sie mit einigen Wochen bis zu ersten Signalen und mit mehreren Monaten bis zu belastbaren Ergebnissen. Entscheidend ist, dass Sie in dieser Zeit wissen, was passiert, und anhand der richtigen Zahlen erkennen, ob es in die richtige Richtung geht.",
        },
        {
          type: "p",
          text: "Wenn Sie wissen möchten, wo Ihre Website heute steht und welcher Zeitrahmen in Ihrem Fall realistisch ist, schauen Sie sich meine [SEO-Betreuung für Unternehmen in Darmstadt](/seo-darmstadt) an. Liegt das Problem eher auf der Website selbst, hilft eine [gezielte Website-Optimierung](/website-optimierung).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kann man SEO beschleunigen?",
      answer:
        "Teilweise. Technische Fehler beheben, eine Sitemap einreichen, neue Seiten intern verlinken und das Google Unternehmensprofil pflegen hilft Google, Änderungen schneller zu erfassen. Wie schnell sich Rankings verbessern, entscheidet aber Google, und bezahlen lässt sich das nicht.",
    },
    {
      question: "Wann sollte ich SEO-Ergebnisse bewerten?",
      answer:
        "Frühestens einige Wochen nach einer Änderung, wie Google selbst empfiehlt. Für eine seriöse Bewertung des Gesamterfolgs sollten Sie drei bis sechs Monate betrachten und immer vergleichbare Zeiträume gegenüberstellen.",
    },
    {
      question: "Warum steigen meine Impressionen, aber nicht die Klicks?",
      answer:
        "Häufig erscheint die Seite neu für Suchbegriffe, steht dort aber noch auf hinteren Positionen, wo kaum jemand klickt. Das ist ein normales Zwischenstadium. Steigen die Impressionen dauerhaft ohne Klicks, lohnt sich ein Blick auf Seitentitel und Beschreibung.",
    },
    {
      question: "Warum schwanken meine Rankings?",
      answer:
        "Google aktualisiert seine Systeme laufend, Wettbewerber ändern ihre Seiten, und nach eigenen Änderungen wird die Website neu bewertet. Schwankungen über einige Tage sind normal. Aussagekräftig ist der Trend über Wochen und Monate.",
    },
    {
      question: "Lohnt sich SEO, wenn es so lange dauert?",
      answer:
        "Für die meisten Unternehmen ja, weil gute Rankings dauerhaft Besucher bringen, ohne dass für jeden Klick bezahlt wird. Wer sofort Sichtbarkeit braucht, kann parallel Anzeigen schalten und die organische Sichtbarkeit in Ruhe aufbauen.",
    },
  ],
  sources: [
    {
      label: "Google: SEO-Startleitfaden",
      href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=de",
    },
    {
      label: "Google: Google um erneutes Crawlen deiner URLs bitten",
      href: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=de",
    },
    {
      label: "Google: Brauchst du einen SEO?",
      href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de",
    },
    {
      label: "Search Console-Hilfe: Leistungsbericht",
      href: "https://support.google.com/webmasters/answer/7576553?hl=de",
    },
    {
      label: "Google Unternehmensprofil-Hilfe: Lokales Ranking verbessern",
      href: "https://support.google.com/business/answer/7091?hl=de",
    },
  ],
  relatedServices: [
    {
      label: "SEO für Unternehmen in Darmstadt",
      text: "Analyse, Umsetzung und Auswertung mit realistischen Zeiträumen.",
      href: "/seo-darmstadt",
    },
    {
      label: "Lokale SEO",
      text: "Sichtbarkeit bei Suchanfragen mit Ortsbezug.",
      href: "/lokale-seo",
    },
    {
      label: "Google Unternehmensprofil",
      text: "Das Profil vollständig und passend zur Website aufstellen.",
      href: "/leistungen/google-unternehmensprofil",
    },
    {
      label: "Website-Optimierung",
      text: "Wenn die Seite gefunden wird, aber keine Anfragen bringt.",
      href: "/website-optimierung",
    },
  ],
  relatedArticles: [
    "website-relaunch-ohne-seo-verluste",
    "was-braucht-eine-handwerker-website",
  ],
  inArticleCta: {
    afterSectionId: "erfolg-messen",
    text: "Sie möchten wissen, wie Ihre Website aktuell bei Google aufgestellt ist?",
    buttonLabel: "Kostenloses SEO-Erstgespräch",
    href: contactLeistungOnly("seo", quelle),
  },
  cta: {
    title: "Sie möchten wissen, welcher Zeitrahmen für Ihre Website realistisch ist?",
    lead: "Im Erstgespräch schaue ich mir Ihre Ausgangslage an und sage Ihnen ehrlich, was in welchem Zeitraum möglich ist.",
    primaryLabel: "Kostenloses Erstgespräch",
    primaryHref: contactLeistungOnly("seo", quelle),
  },
};
