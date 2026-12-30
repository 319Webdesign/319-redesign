import { ratgeberArticleQuelle } from "@/data/contact-sources";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { RatgeberArticle } from "../types";

const quelle = ratgeberArticleQuelle("website-relaunch-ohne-seo-verluste");

export const relaunchOhneSeoVerluste: RatgeberArticle = {
  slug: "website-relaunch-ohne-seo-verluste",
  status: "published",
  category: "website-relaunch",
  title:
    "Website-Relaunch ohne SEO-Verluste? So schützen Sie Ihre bestehende Sichtbarkeit",
  description:
    "Bestandsaufnahme, URL-Plan, 301-Weiterleitungen und Monitoring: die vollständige Checkliste, damit ein Relaunch Ihre Rankings nicht unnötig kostet.",
  seoTitle: "Website-Relaunch und SEO: Checkliste für deine Rankings",
  metaDescription:
    "Website-Relaunch ohne Rankingverluste: Bestandsaufnahme, URL-Plan, 301-Weiterleitungen, technische Prüfung und Monitoring. Die komplette Checkliste für Unternehmen.",
  publishedAt: "2026-12-15",
  author: "maik-schmidt",
  intro:
    "Eine neue Website soll mehr Anfragen bringen, nicht weniger. Trotzdem passiert es immer wieder: Nach dem Relaunch sieht die Seite besser aus, aber die Besucher aus Google bleiben weg. Fast immer liegt das nicht am Design, sondern an Adressen, Inhalten und Technik, die beim Umbau verloren gegangen sind. Dieser Ratgeber zeigt, wie Sie das verhindern.",
  shortAnswer:
    "Ein Relaunch ohne jedes Risiko ist nicht möglich, aber Verluste lassen sich mit Planung deutlich begrenzen. Entscheidend sind fünf Dinge: eine Bestandsaufnahme der Seiten, die heute Besucher bringen, ein vollständiger Plan von alten zu neuen URLs, dauerhafte 301-Weiterleitungen, erhaltene Inhalte und Seitentitel sowie eine enge Kontrolle in den Wochen nach dem Livegang. Vorübergehende Schwankungen sind laut Google normal.",
  keyTakeaways: [
    "Die meisten SEO-Verluste nach einem Relaunch entstehen durch geänderte Adressen ohne Weiterleitung und gelöschte Inhalte.",
    "Vor dem Umbau muss klar sein, welche Seiten heute Impressionen, Klicks und Anfragen bringen.",
    "Jede geänderte URL braucht eine dauerhafte serverseitige Weiterleitung auf die inhaltlich passende neue Seite.",
    "Google rechnet bei mittelgroßen Websites mit einigen Wochen oder länger, bis ein Umzug verarbeitet ist.",
    "Auch mit bester Planung lassen sich Verluste nicht vollständig ausschließen, wohl aber deutlich verringern.",
  ],
  sections: [
    {
      id: "warum-rankings-verloren-gehen",
      title: "Warum ein Relaunch Rankings kosten kann",
      blocks: [
        {
          type: "p",
          text: "Google kennt Ihre Website unter bestimmten Adressen. Jede dieser Adressen hat über die Jahre Signale gesammelt: für welche Suchbegriffe sie relevant ist, welche anderen Websites auf sie verweisen, wie sie in die Struktur Ihrer Website eingebunden ist.",
        },
        {
          type: "p",
          text: "Bei einem Relaunch ändern sich oft mehrere Dinge gleichzeitig: Adressen, Texte, Seitenstruktur, Technik. Wenn alte Adressen danach ins Leere führen oder Inhalte fehlen, die vorher gefunden wurden, muss Google die Website neu einordnen. Im ungünstigsten Fall verschwinden Seiten aus dem Index, die bisher Anfragen gebracht haben.",
        },
      ],
    },
    {
      id: "typische-fehler",
      title: "Die häufigsten Fehler bei einem Relaunch",
      blocks: [
        {
          type: "list",
          items: [
            "**Keine Weiterleitungen:** Alte URLs liefern eine Fehlerseite, Besucher und Google landen im Nichts.",
            "**Alles auf die Startseite weiterleiten:** Google behandelt solche Weiterleitungen oft wie fehlende Seiten.",
            "**Gut rankende Inhalte gekürzt oder gelöscht:** Die neue Seite ist schöner, beantwortet aber die Fragen nicht mehr, für die sie gefunden wurde.",
            "**Seitentitel nicht übernommen:** Bewährte Titel werden durch allgemeine Formulierungen ersetzt.",
            "**Testumgebung bleibt gesperrt:** Eine noindex-Anweisung oder Sperre in der robots.txt wird beim Livegang nicht entfernt.",
            "**Interne Links zeigen auf alte Adressen:** Das erzeugt unnötige Weiterleitungsketten.",
            "**Niemand schaut nach dem Livegang hin:** Fehler fallen erst auf, wenn die Anfragen schon zurückgegangen sind.",
          ],
        },
      ],
    },
    {
      id: "bestandsaufnahme",
      title: "Schritt 1: Bestandsaufnahme vor dem Umbau",
      blocks: [
        {
          type: "p",
          text: "Bevor eine einzige neue Seite gestaltet wird, braucht es ein vollständiges Bild der bestehenden Website. Das ist die Grundlage für alle späteren Entscheidungen.",
        },
        {
          type: "checklist",
          items: [
            "Alle bestehenden URLs erfassen, zum Beispiel über die Sitemap und ein Crawling-Tool",
            "Daten aus der Google Search Console der letzten 12 Monate sichern: Seiten, Suchanfragen, Impressionen, Klicks, Position",
            "Prüfen, welche Seiten Anfragen bringen, etwa über Formular-Auswertungen",
            "Verweisende Websites im Bericht „Links“ der Search Console notieren",
            "Seitentitel, Beschreibungen und Überschriften der wichtigsten Seiten dokumentieren",
            "Bestehende Weiterleitungen aus früheren Umbauten festhalten",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Daten sichern, bevor sie fehlen",
          text: "Exportieren Sie die Search-Console-Daten vor dem Livegang. Danach vermischen sich alte und neue URLs in den Berichten, und der Vergleich wird schwieriger.",
        },
      ],
    },
    {
      id: "wichtige-seiten",
      title: "Schritt 2: Erfolgreiche Seiten identifizieren",
      blocks: [
        {
          type: "p",
          text: "Nicht jede Seite ist gleich wichtig. Für jede bestehende URL treffen Sie eine Entscheidung: übernehmen, zusammenführen oder entfernen. Die Daten aus der Bestandsaufnahme zeigen, wo Sie vorsichtig sein müssen.",
        },
        {
          type: "table",
          caption: "Entscheidungshilfe für bestehende Seiten",
          head: ["Situation", "Entscheidung", "Was zu tun ist"],
          rows: [
            [
              "Seite bringt Klicks oder Anfragen",
              "Übernehmen",
              "Inhalt erhalten und verbessern, URL möglichst beibehalten",
            ],
            [
              "Mehrere schwache Seiten zum selben Thema",
              "Zusammenführen",
              "Eine starke Seite schaffen, die alten per 301 dorthin weiterleiten",
            ],
            [
              "Seite hat externe Verweise, aber veralteten Inhalt",
              "Übernehmen oder weiterleiten",
              "Auf die inhaltlich passendste neue Seite weiterleiten",
            ],
            [
              "Seite ohne Besucher, ohne Verweise, ohne Nutzen",
              "Entfernen",
              "Weiterleiten, wenn es ein passendes Ziel gibt, sonst Statuscode 404 oder 410",
            ],
          ],
        },
      ],
    },
    {
      id: "url-struktur",
      title: "Schritt 3: Die neue URL-Struktur planen",
      blocks: [
        {
          type: "p",
          text: "Die sicherste URL ist die, die sich nicht ändert. Wenn eine bestehende Adresse sinnvoll ist, behalten Sie sie. Ändern Sie URLs nur dort, wo es einen echten Grund gibt, etwa weil die alte Struktur unverständlich war oder Leistungen neu gegliedert werden.",
        },
        {
          type: "list",
          items: [
            "Kurze, sprechende Adressen in Kleinbuchstaben, zum Beispiel /leistungen/badsanierung",
            "Eine einheitliche Schreibweise, etwa durchgehend ohne Schrägstrich am Ende",
            "Keine Parameter oder Dateiendungen, die vom System abhängen",
            "Die Domain beibehalten, wenn es keinen zwingenden Grund für einen Wechsel gibt",
          ],
        },
      ],
    },
    {
      id: "weiterleitungen",
      title: "Schritt 4: 301-Weiterleitungen richtig einrichten",
      blocks: [
        {
          type: "p",
          text: "Für jede geänderte Adresse brauchen Sie eine dauerhafte Weiterleitung auf die inhaltlich passende neue Seite. Google empfiehlt in der [Dokumentation zu Weiterleitungen](https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=de) serverseitige Weiterleitungen mit den Statuscodes 301 oder 308, weil Google sie am zuverlässigsten versteht.",
        },
        {
          type: "table",
          caption: "Beispiel für einen Weiterleitungsplan (fiktive Adressen)",
          head: ["Alte URL", "Neue URL", "Typ"],
          rows: [
            ["/leistungen.html", "/leistungen", "301"],
            ["/elektro-installation.php", "/leistungen/elektroinstallation", "301"],
            ["/news/neue-mitarbeiter-2019", "/karriere", "301"],
            ["/kontakt-formular", "/kontakt", "301"],
          ],
        },
        {
          type: "checklist",
          title: "Darauf kommt es an",
          items: [
            "Jede alte URL zeigt auf genau ein passendes Ziel, nicht pauschal auf die Startseite",
            "Keine Ketten: alte URL leitet direkt auf das endgültige Ziel",
            "Auch frühere Weiterleitungen auf das neue Ziel aktualisieren",
            "Varianten mit und ohne www sowie http und https berücksichtigen",
            "Weiterleitungen dauerhaft bestehen lassen",
          ],
        },
      ],
    },
    {
      id: "inhalte-erhalten",
      title: "Schritt 5: Inhalte, Seitentitel und Beschreibungen erhalten",
      blocks: [
        {
          type: "p",
          text: "Eine Weiterleitung allein reicht nicht, wenn auf der neuen Seite die Inhalte fehlen, für die die alte gefunden wurde. Prüfen Sie für jede wichtige Seite, welche Suchanfragen sie heute bedient, und stellen Sie sicher, dass die neue Seite diese Fragen mindestens genauso gut beantwortet.",
        },
        {
          type: "list",
          items: [
            "Bewährte Seitentitel übernehmen oder nur behutsam verbessern",
            "Wichtige Abschnitte und Fachbegriffe erhalten, auch wenn der Text neu geschrieben wird",
            "Überschriften logisch gliedern: eine H1 pro Seite, darunter H2 und H3",
            "Bilder mit aussagekräftigen Dateinamen und Alternativtexten übernehmen",
          ],
        },
      ],
    },
    {
      id: "technik",
      title: "Schritt 6: Technische SEO vor dem Livegang prüfen",
      blocks: [
        {
          type: "checklist",
          items: [
            "Canonical-Tags zeigen auf die neue, endgültige URL der jeweiligen Seite",
            "Die XML-Sitemap enthält nur neue, erreichbare URLs ohne Weiterleitung",
            "robots.txt sperrt keine wichtigen Bereiche",
            "Keine noindex-Anweisung aus der Testumgebung auf der Live-Seite",
            "Interne Links zeigen direkt auf die neuen Adressen",
            "Darstellung und Ladezeit auf dem Smartphone geprüft",
            "Strukturierte Daten übernommen oder neu eingerichtet",
            "Formulare und Anruflinks getestet",
          ],
        },
      ],
    },
    {
      id: "livegang",
      title: "Schritt 7: Der Tag des Livegangs",
      blocks: [
        {
          type: "p",
          text: "Google empfiehlt in der [Anleitung zum Websiteumzug](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de), kleine und mittlere Websites auf einmal umzustellen und danach die Sitemap einzureichen. Am Tag der Umstellung gehört dazu:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Neue Website freischalten und Weiterleitungen aktivieren",
            "Stichproben: die 20 wichtigsten alten URLs aufrufen und prüfen, ob sie korrekt weiterleiten",
            "Neue Sitemap in der Search Console einreichen",
            "Die wichtigsten neuen Seiten über das URL-Prüftool prüfen",
            "Kontaktformular einmal live absenden",
          ],
        },
      ],
    },
    {
      id: "monitoring",
      title: "Schritt 8: Monitoring in den ersten Wochen",
      blocks: [
        {
          type: "p",
          text: "Nach dem Livegang beginnt die wichtigste Phase. Laut Google kann es bei mittelgroßen Websites einige Wochen oder länger dauern, bis der Umzug vollständig verarbeitet ist. In dieser Zeit sollten Sie regelmäßig prüfen:",
        },
        {
          type: "timeline",
          items: [
            {
              period: "Woche 1",
              title: "Täglich kurz prüfen",
              text: "Fehlerseiten im Bericht „Seitenindexierung“, Zustellung der Formularanfragen, Stichproben bei Weiterleitungen.",
            },
            {
              period: "Woche 2–4",
              title: "Wöchentlich auswerten",
              text: "Impressionen und Klicks der wichtigsten Seiten mit dem Zeitraum vor dem Relaunch vergleichen. Neue 404-Fehler sofort weiterleiten.",
            },
            {
              period: "Monat 2–3",
              title: "Bilanz ziehen",
              text: "Haben sich die Werte stabilisiert? Welche Seiten haben verloren, welche gewonnen? Wo muss nachgebessert werden?",
            },
          ],
        },
      ],
    },
    {
      id: "rankings-fallen",
      title: "Was tun, wenn die Rankings fallen?",
      blocks: [
        {
          type: "p",
          text: "Ein Rückgang in den ersten Tagen ist kein Grund zur Panik. Google beschreibt vorübergehende Schwankungen nach einem Umzug als normal. Hält der Rückgang aber über mehrere Wochen an, lohnt sich eine systematische Prüfung:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Welche Seiten haben verloren? In der Search Console nach Seiten filtern und mit der Zeit vor dem Relaunch vergleichen.",
            "Leitet die alte URL korrekt und direkt auf die passende neue Seite weiter?",
            "Ist die neue Seite indexiert und nicht versehentlich gesperrt?",
            "Fehlen auf der neuen Seite Inhalte, die vorher vorhanden waren?",
            "Passen Seitentitel und Überschriften noch zu den Suchanfragen?",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Keine Garantie",
          text: "Auch bei sorgfältiger Planung lassen sich Verluste nicht vollständig ausschließen. Google bewertet die neue Website neu, und Wettbewerber verändern sich ebenfalls. Gute Planung senkt das Risiko deutlich, ersetzt aber kein Versprechen.",
        },
      ],
    },
    {
      id: "checkliste",
      title: "Die vollständige Relaunch-Checkliste",
      blocks: [
        { type: "infographic", variant: "relaunch-phasen" },
        {
          type: "checklist",
          title: "Vor dem Umbau",
          items: [
            "Alle bestehenden URLs erfassen",
            "Search-Console-Daten der letzten 12 Monate exportieren",
            "Seiten mit Klicks, Anfragen und externen Verweisen markieren",
            "Für jede URL entscheiden: übernehmen, zusammenführen oder entfernen",
          ],
        },
        {
          type: "checklist",
          title: "Während der Planung und Umsetzung",
          items: [
            "Neue URL-Struktur festlegen, bestehende URLs möglichst behalten",
            "Vollständigen Weiterleitungsplan alt zu neu erstellen",
            "Inhalte und Seitentitel wichtiger Seiten übernehmen",
            "Canonicals, Sitemap, robots.txt und interne Links prüfen",
            "Testumgebung für Suchmaschinen sperren",
          ],
        },
        {
          type: "checklist",
          title: "Livegang und danach",
          items: [
            "Sperre der Testumgebung auf der Live-Seite entfernen",
            "Weiterleitungen stichprobenartig testen",
            "Sitemap einreichen, wichtige Seiten im URL-Prüftool prüfen",
            "Fehlerseiten in den ersten Wochen laufend beheben",
            "Kennzahlen nach 2, 4 und 12 Wochen mit dem Ausgangswert vergleichen",
          ],
        },
      ],
    },
    {
      id: "fazit",
      title: "Fazit: Erst sichern, dann erneuern",
      blocks: [
        {
          type: "p",
          text: "Ein Relaunch ist die beste Gelegenheit, eine Website grundlegend zu verbessern. Google selbst nennt den Umbau einer Website als guten Zeitpunkt, um SEO von Anfang an mitzudenken. Wer vorher weiß, welche Seiten heute Besucher bringen, und diese sauber überführt, startet mit der neuen Website nicht bei null.",
        },
        {
          type: "p",
          text: "Wie ich Relaunches mit SEO-Migration umsetze, steht auf der Seite [Website-Relaunch](/website-relaunch). Für Unternehmen aus der Region gibt es außerdem [Webdesign in Darmstadt](/webdesign/darmstadt) und [SEO für Darmstadt](/seo-darmstadt). Muss nur ein Teil der Website besser werden, reicht oft eine [gezielte Website-Optimierung](/website-optimierung).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wie lange dauert es, bis sich Rankings nach einem Relaunch erholen?",
      answer:
        "Bei sauberer Migration pendeln sich die Werte meist innerhalb einiger Wochen ein. Google nennt für mittelgroße Websites einige Wochen oder länger. Dauert ein deutlicher Rückgang länger als zwei bis drei Monate, sollten Weiterleitungen und Inhalte gezielt geprüft werden.",
    },
    {
      question: "Muss ich meine Domain beim Relaunch behalten?",
      answer:
        "Wenn es keinen zwingenden Grund gibt, ja. Ein Domainwechsel ist ein zusätzlicher Umzug, den Google verarbeiten muss, und erhöht das Risiko vorübergehender Verluste.",
    },
    {
      question: "Wie lange müssen Weiterleitungen bestehen bleiben?",
      answer:
        "Am besten dauerhaft. Externe Links, Lesezeichen und alte Einträge in Verzeichnissen zeigen oft noch Jahre später auf die alten Adressen.",
    },
    {
      question: "Kann ich alte Seiten einfach auf die Startseite weiterleiten?",
      answer:
        "Davon ist abzuraten. Jede alte Seite sollte auf die inhaltlich passende neue Seite zeigen. Pauschale Weiterleitungen auf die Startseite behandelt Google häufig wie fehlende Seiten.",
    },
    {
      question: "Brauche ich für einen Relaunch die Google Search Console?",
      answer:
        "Unbedingt. Ohne Search Console fehlen die Daten, welche Seiten heute gefunden werden, und nach dem Livegang die wichtigste Quelle, um Fehler früh zu erkennen.",
    },
  ],
  sources: [
    {
      label: "Google: Websiteumzug mit URL-Änderungen",
      href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de",
    },
    {
      label: "Google: Weiterleitungen und die Google Suche",
      href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=de",
    },
    {
      label: "Google: Brauchst du einen SEO?",
      href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de",
    },
    {
      label: "Google: Google um erneutes Crawlen deiner URLs bitten",
      href: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=de",
    },
  ],
  relatedServices: [
    {
      label: "Website-Relaunch mit SEO-Migration",
      text: "Neue Website, bestehende Sichtbarkeit: persönlich geplant und umgesetzt.",
      href: "/website-relaunch",
    },
    {
      label: "SEO für Unternehmen in Darmstadt",
      text: "Wenn die neue Website danach gezielt wachsen soll.",
      href: "/seo-darmstadt",
    },
    {
      label: "Website-Optimierung",
      text: "Wenn kein kompletter Neubau nötig ist.",
      href: "/website-optimierung",
    },
    {
      label: "Webdesign in Darmstadt",
      text: "Für Unternehmen, deren Kunden vor allem aus Darmstadt kommen.",
      href: "/webdesign/darmstadt",
    },
  ],
  relatedArticles: ["wie-lange-dauert-seo", "was-braucht-eine-handwerker-website"],
  inArticleCta: {
    afterSectionId: "checkliste",
    text: "Sie möchten Ihre Website modernisieren?",
    buttonLabel: "Relaunch unverbindlich besprechen",
    href: contactLeistungOnly("relaunch", quelle),
  },
  cta: {
    title: "Sie planen einen Relaunch und möchten Ihre Sichtbarkeit behalten?",
    lead: "Schicken Sie mir den Link zu Ihrer aktuellen Website. Ich schaue mir an, welche Seiten heute gefunden werden und worauf wir beim Umbau achten sollten.",
    primaryLabel: "Kostenloses Erstgespräch",
    primaryHref: contactLeistungOnly("relaunch", quelle),
  },
};
