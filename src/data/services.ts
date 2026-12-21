import {
  websiteOptimierungCardLead,
  websiteOptimierungFaq,
  websiteOptimierungPath,
  websiteOptimierungTitle,
} from "@/data/website-optimierung";
import {
  handwerkerCosts,
  handwerkerCta,
  handwerkerFaq,
  handwerkerHero,
  handwerkerMeta,
  handwerkerOffers,
  handwerkerPath,
  handwerkerScope,
  handwerkerTitle,
} from "@/data/handwerker";
import { processSteps } from "@/data/site";
import { projects } from "@/data/projects";

export type ServiceSlug =
  | "webdesign"
  | "lokale-seo"
  | "corporate-design"
  | "digitale-loesungen"
  | "webdesign-darmstadt"
  | "seo-darmstadt"
  | "website-relaunch"
  | "website-optimierung"
  | "homepage-handwerker"
  | "website-wartung"
  | "google-unternehmensprofil"
  | "immobilienmakler-webdesign";

export type ServiceLanding = {
  slug: ServiceSlug;
  title: string;
  /** Öffentlicher Pfad – Standard: `/leistungen/${slug}` */
  path?: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
    hideMedia?: boolean;
  };
  problem: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  solution: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    /** Kurzer Verweis mit Link unter den Absätzen (optional). */
    note?: { text: string; linkLabel: string; href: string };
    /** Weiterer Hinweis, etwa eine Alternative zur Hauptleistung. */
    alternative?: { text: string; linkLabel: string; href: string };
  };
  benefits: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  relatedProjectHrefs: string[];
  processNote?: string;
  /** Ersetzt den allgemeinen Projektablauf durch seitenspezifische Schritte. */
  process?: {
    eyebrow?: string;
    title: string;
    lead: string;
    steps: { title: string; description: string }[];
  };
  /** Blendet den Projektablauf aus, wenn die Seite einen eigenen Zeitplan zeigt. */
  hideProcess?: boolean;
  faq: {
    question: string;
    answer: string;
    links?: { label: string; href: string }[];
  }[];
  /** Thematisch passende Folgeseiten, je Landingpage unterschiedlich. */
  related?: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { label: string; text: string; href: string }[];
  };
  cta: {
    title: string;
    lead: string;
    primaryLabel?: string;
  };
};

export const serviceLandings: ServiceLanding[] = [
  {
    slug: "webdesign",
    title: "Webdesign",
    path: "/webdesign",
    metaTitle: "Professionelles Webdesign für Unternehmen",
    metaDescription:
      "Individuelle Websites für Unternehmen: modernes Webdesign, SEO-Grundlagen, schnelle Ladezeiten und persönliche Betreuung. Jetzt Projekt unverbindlich besprechen.",
    hero: {
      eyebrow: "Professionelles Webdesign",
      headline: "Websites, die Vertrauen schaffen und Kunden gewinnen.",
      lead: "Individuelle Unternehmenswebsites, die professionell wirken, Vertrauen schaffen, bei Google gefunden werden können und Besucher zur Kontaktaufnahme führen.",
      primaryCta: "Kostenloses Erstgespräch vereinbaren",
      secondaryCta: "Webdesign-Projekte ansehen",
      secondaryHref: "/portfolio",
    },
    problem: {
      eyebrow: "Der erste Eindruck zählt",
      title: "Ihre Website arbeitet für Ihr Unternehmen – rund um die Uhr.",
      lead: "Potenzielle Kunden informieren sich häufig online, bevor sie Kontakt aufnehmen.",
      items: [
        {
          title: "Vertrauen schaffen",
          text: "Ein professioneller Auftritt vermittelt Qualität und schafft Vertrauen.",
        },
        {
          title: "Gefunden werden",
          text: "Saubere Struktur und Technik schaffen die Grundlage für Sichtbarkeit bei Google.",
        },
        {
          title: "Anfragen erleichtern",
          text: "Klare Inhalte und Kontaktwege führen Besucher zum nächsten Schritt.",
        },
      ],
    },
    solution: {
      eyebrow: "Webdesign von 319Webdesign",
      title: "Nicht einfach eine schöne Website.",
      lead: "Gestaltung, Nutzerführung, Technik und Sichtbarkeit greifen ineinander.",
      paragraphs: [
        "Jede Website wird individuell auf Unternehmen, Zielgruppe und Leistungen abgestimmt.",
        "SEO-Grundlagen, mobile Optimierung und klare Kontaktwege sind von Anfang an mitgedacht.",
      ],
    },
    benefits: {
      eyebrow: "Leistungsumfang",
      title: "Alles, was Ihre neue Website braucht.",
      lead: "Professionelles Webdesign aus Kundensicht.",
      items: [
        {
          title: "Individuelles Design",
          text: "Keine Baukästen – Gestaltung passend zu Ihrem Unternehmen.",
        },
        {
          title: "SEO-Grundlagen inklusive",
          text: "Struktur, Meta-Daten und technische Basis bereits bei der Erstellung.",
        },
        {
          title: "Mobile optimiert",
          text: "Gute Darstellung auf Smartphone, Tablet und Desktop.",
        },
        {
          title: "Persönliche Betreuung",
          text: "Direkter Ansprechpartner – auch nach dem Livegang optional möglich.",
        },
      ],
    },
    relatedProjectHrefs: [
      "/portfolio/he-immologis",
      "/portfolio/elektrotechnik-betrieb",
      "/portfolio/heinerfilm",
    ],
    faq: [
      {
        question: "Was kostet eine professionelle Website?",
        answer:
          "Eine Landingpage startet ab 890 €, eine Firmenwebsite mit bis zu fünf Inhaltsseiten ab 1.340 €. Mehr Seiten oder zusätzliche Funktionen kalkuliere ich als Business-Website auf Anfrage.",
      },
      {
        question: "Wie lange dauert die Erstellung einer Website?",
        answer:
          "Die meisten Projekte benötigen zwischen 3 und 8 Wochen – abhängig vom Umfang und der Bereitstellung der Inhalte.",
      },
      {
        question: "Ist SEO enthalten?",
        answer:
          "Grundlegende SEO-Maßnahmen sind enthalten. Weiterführende Suchmaschinenoptimierung ist separat buchbar.",
      },
      {
        question: "Für wen ist das Angebot gedacht?",
        answer:
          "Für Handwerksbetriebe, regionale Unternehmen und Dienstleister, die professionell auftreten und Anfragen gewinnen möchten.",
      },
    ],
    cta: {
      title: "Zeit für eine Website, die zu Ihrem Unternehmen passt?",
      lead: "In einem unverbindlichen Erstgespräch schauen wir gemeinsam, wie Ihre neue Website aufgebaut sein sollte.",
    },
  },
  {
    slug: "lokale-seo",
    title: "Lokale SEO",
    path: "/lokale-seo",
    metaTitle: "Lokale SEO für Unternehmen",
    metaDescription:
      "Mit lokaler SEO bei Google besser gefunden werden: Website, Google Unternehmensprofil, lokale Inhalte und technische Optimierung aus einer Hand.",
    hero: {
      eyebrow: "Lokale Suchmaschinenoptimierung",
      headline:
        "Lokale SEO für Unternehmen, die bei Google gefunden werden wollen.",
      lead: "Individuelle lokale SEO für Handwerksbetriebe und regionale Unternehmen – verständlich, transparent und ohne Ranking-Garantien.",
      primaryCta: "SEO-Potenzial besprechen",
      secondaryCta: "SEO Darmstadt",
      secondaryHref: "/seo-darmstadt",
    },
    problem: {
      eyebrow: "Sichtbarkeit",
      title: "Eine gute Website bringt wenig, wenn sie niemand findet.",
      lead: "Viele Unternehmen besitzen bereits eine Website, werden bei relevanten regionalen Suchanfragen aber kaum gefunden.",
      items: [
        {
          title: "Kunden suchen bereits",
          text: "Nach Leistungen in Ihrer Region – bei Google.",
        },
        {
          title: "Website allein reicht nicht",
          text: "Ohne lokale Optimierung bleibt Sichtbarkeit oft aus.",
        },
        {
          title: "Mehrere Signale zählen",
          text: "Website, Unternehmensprofil und Inhalte greifen ineinander.",
        },
      ],
    },
    solution: {
      eyebrow: "Local SEO",
      title: "Was bedeutet lokale Suchmaschinenoptimierung?",
      lead: "Maßnahmen, mit denen Unternehmen bei Suchanfragen mit regionalem Bezug besser gefunden werden können.",
      paragraphs: [
        "Von der Keyword-Analyse über OnPage-SEO bis zum Google Unternehmensprofil.",
        "Weiterführende lokale SEO ist separat von den SEO-Grundlagen neuer Websites.",
      ],
    },
    benefits: {
      eyebrow: "Leistungen",
      title: "Was wir für Ihre lokale Sichtbarkeit tun.",
      lead: "Konkrete Maßnahmen statt Buzzwords.",
      items: [
        {
          title: "Keyword- & Suchintentionanalyse",
          text: "Wonach suchen Kunden in Ihrer Region wirklich?",
        },
        {
          title: "Website & OnPage",
          text: "Struktur, Inhalte und technische Grundlagen.",
        },
        {
          title: "Google Unternehmensprofil",
          text: "Abstimmung von Profil und Website.",
        },
        {
          title: "Weiterentwicklung",
          text: "Beobachtung und gezielte Verbesserungen über die Zeit.",
        },
      ],
    },
    relatedProjectHrefs: ["/portfolio/he-immologis"],
    faq: [
      {
        question: "Kann 319Webdesign Platz 1 bei Google garantieren?",
        answer:
          "Nein. Seriöse Suchmaschinenoptimierung kann keine bestimmte Position garantieren.",
      },
      {
        question: "Ist SEO bei einer neuen Website bereits enthalten?",
        answer:
          "SEO-Grundlagen ja – weiterführende lokale SEO wird separat angeboten.",
      },
    ],
    cta: {
      title: "Werden Sie dort sichtbar, wo Ihre Kunden suchen.",
      lead: "Lassen Sie uns prüfen, welche Maßnahmen für mehr lokale Sichtbarkeit sinnvoll sind.",
    },
  },
  {
    slug: "corporate-design",
    title: "Corporate Design",
    path: "/corporate-design",
    metaTitle: "Corporate Design für Unternehmen",
    metaDescription:
      "Einheitlicher Unternehmensauftritt mit Logo, Farben, Typografie, E-Mail-Signaturen und weiteren Gestaltungselementen. Corporate Design individuell von 319Webdesign.",
    hero: {
      eyebrow: "Corporate Design",
      headline: "Ein Auftritt, der überall nach Ihrem Unternehmen aussieht.",
      lead: "Professionelles Corporate Design für einen einheitlichen Unternehmensauftritt – von Logo und Farben bis zu E-Mail-Signatur und Geschäftsausstattung.",
      primaryCta: "Unternehmensauftritt besprechen",
      secondaryCta: "Mehr erfahren",
      secondaryHref: "/corporate-design",
    },
    problem: {
      eyebrow: "Der erste Eindruck",
      title: "Professionalität entsteht nicht erst auf Ihrer Website.",
      lead: "Wenn Website, E-Mail und Geschäftsmaterialien unterschiedlich aussehen, entsteht schnell ein uneinheitlicher Eindruck.",
      items: [
        {
          title: "Uneinheitlicher Auftritt",
          text: "Verschiedene Kontaktpunkte wirken wie von unterschiedlichen Unternehmen.",
        },
        {
          title: "Veraltetes Logo",
          text: "Das Logo passt nicht mehr – oder fehlt in digitalen Anwendungen.",
        },
        {
          title: "Keine klare Linie",
          text: "Farben und Schriften sind nicht definiert und werden beliebig eingesetzt.",
        },
      ],
    },
    solution: {
      eyebrow: "Corporate Design",
      title: "Ein konsistentes visuelles Erscheinungsbild.",
      lead: "Farben, Schriften, Logo und weitere Elemente werden so aufeinander abgestimmt, dass Ihr Unternehmen überall wiedererkennbar bleibt.",
      paragraphs: [
        "Der Umfang wird individuell auf Ihr Unternehmen abgestimmt.",
        "Bestehende Logos können häufig beibehalten und in ein Gestaltungssystem integriert werden.",
      ],
    },
    benefits: {
      eyebrow: "Leistungsumfang",
      title: "Was zum Unternehmensauftritt gehören kann.",
      lead: "Nicht alles ist automatisch Bestandteil – der Umfang wird gemeinsam festgelegt.",
      items: [
        {
          title: "Logo & Farbwelt",
          text: "Visueller Ausgangspunkt und klare Farbdefinition.",
        },
        {
          title: "Typografie & System",
          text: "Schriften und Gestaltungsregeln für einen einheitlichen Auftritt.",
        },
        {
          title: "E-Mail & Ausstattung",
          text: "HTML-Signaturen, Visitenkarten und digitale Vorlagen nach Bedarf.",
        },
        {
          title: "Website-Abstimmung",
          text: "Corporate Design und Webdesign greifen ineinander.",
        },
      ],
    },
    relatedProjectHrefs: [
      "/portfolio/he-immologis",
      "/portfolio/elektrotechnik-betrieb",
    ],
    faq: [
      {
        question: "Brauche ich ein komplett neues Logo?",
        answer:
          "Nein. Wenn ein bestehendes Logo weiterhin zum Unternehmen passt, kann es häufig beibehalten und in ein neues Gestaltungssystem integriert werden.",
      },
      {
        question: "Kann ich auch nur einzelne Elemente beauftragen?",
        answer:
          "Ja. Je nach Bedarf können auch einzelne Bestandteile wie eine E-Mail-Signatur umgesetzt werden.",
      },
    ],
    cta: {
      title: "Zeit für einen Auftritt, der wirklich zusammenpasst?",
      lead: "Lassen Sie uns gemeinsam schauen, welche Gestaltungselemente Ihr Unternehmen benötigt.",
    },
  },
  {
    slug: "digitale-loesungen",
    title: "Digitale Lösungen",
    path: "/digitale-loesungen",
    metaTitle: "Digitale Lösungen für Unternehmen",
    metaDescription:
      "Formulare, Terminbuchung, CRM-Anbindungen, Schnittstellen und praktische Automatisierungen für Unternehmen – individuell umgesetzt von 319Webdesign.",
    hero: {
      eyebrow: "Digitale Lösungen",
      headline:
        "Digitale Lösungen, die Ihren Unternehmensalltag einfacher machen.",
      lead: "Von Formularen über Terminbuchungen bis hin zu Schnittstellen und Automatisierungen – praktische Funktionen, die Prozesse vereinfachen.",
      primaryCta: "Digitale Lösung besprechen",
      secondaryCta: "Mehr erfahren",
      secondaryHref: "/digitale-loesungen",
    },
    problem: {
      eyebrow: "Wenn digital noch umständlich ist",
      title: "Viele kleine Prozesse kosten jeden Tag unnötig Zeit.",
      lead: "Oft reichen gezielte Funktionen, um wiederkehrende Abläufe deutlich einfacher zu machen.",
      items: [
        {
          title: "Unstrukturierte Anfragen",
          text: "Anfragen kommen unübersichtlich per E-Mail oder Telefon.",
        },
        {
          title: "Manuelle Abstimmung",
          text: "Termine und Daten müssen ständig manuell organisiert werden.",
        },
        {
          title: "Medienbrüche",
          text: "Informationen werden mehrfach eingetragen und gehen verloren.",
        },
      ],
    },
    solution: {
      eyebrow: "Praktisch statt kompliziert",
      title: "Digitale Lösungen müssen nicht kompliziert sein.",
      lead: "Gemeint sind praktische Funktionen, die Webauftritt und Abläufe sinnvoll ergänzen.",
      paragraphs: [
        "Ziel ist nicht mehr Technik, sondern weniger Aufwand.",
        "Der Umfang wird individuell geprüft – auch einzelne Funktionen sind möglich.",
      ],
    },
    benefits: {
      eyebrow: "Möglichkeiten",
      title: "Funktionen, die den Alltag vereinfachen.",
      lead: "Je nach Bedarf und technischen Voraussetzungen.",
      items: [
        {
          title: "Formulare & Anfragen",
          text: "Kontakt-, Anfrage- und Bewerbungsformulare mit klarer Weiterleitung.",
        },
        {
          title: "Terminbuchung",
          text: "Integration geeigneter Buchungs- oder Kalendersysteme.",
        },
        {
          title: "Schnittstellen",
          text: "Anbindung bestehender Systeme, wenn technisch möglich – z. B. onOffice.",
        },
        {
          title: "Einfache Automatisierungen",
          text: "Wiederkehrende Schritte sinnvoll automatisieren – ohne IT-Großprojekt.",
        },
      ],
    },
    relatedProjectHrefs: ["/portfolio/he-immologis"],
    faq: [
      {
        question: "Kann ich auch nur ein Formular erstellen lassen?",
        answer:
          "Ja. Auch einzelne digitale Funktionen können umgesetzt werden, sofern dies technisch sinnvoll ist.",
      },
      {
        question: "Können bestehende Systeme angebunden werden?",
        answer:
          "Ja, sofern das jeweilige System eine nutzbare Schnittstelle bereitstellt. Der Umfang wird vorab individuell geprüft.",
      },
    ],
    cta: {
      title: "Welcher Ablauf könnte in Ihrem Unternehmen einfacher sein?",
      lead: "Erzählen Sie mir, was heute unnötig Zeit kostet – wir prüfen gemeinsam die sinnvolle Lösung.",
    },
  },
  {
    slug: "webdesign-darmstadt",
    title: "Webdesign Darmstadt",
    path: "/webdesign/darmstadt",
    metaTitle: "Webdesign Darmstadt | Websites für Unternehmen",
    metaDescription:
      "Webdesign in Darmstadt für Unternehmen und Handwerk: individuelle Websites, klare Kontaktwege und persönliche Betreuung aus der Region. Unverbindlich sprechen.",
    hero: {
      eyebrow: "Webdesign Darmstadt",
      headline: "Websites, die lokal Vertrauen aufbauen und Anfragen bringen",
      lead: "Individuelle Websites für Handwerksbetriebe und regionale Unternehmen im Raum Darmstadt — persönlich betreut, ohne Baukasten.",
      primaryCta: "Per E-Mail anfragen",
      secondaryCta: "Referenzen ansehen",
      secondaryHref: "/portfolio",
      hideMedia: true,
    },
    problem: {
      eyebrow: "Das Problem",
      title: "Eine Website ohne Wirkung kostet dich Aufträge",
      lead: "Viele Betriebe haben „eine Homepage“ — aber keine Seite, die überzeugt, gefunden wird und zum Anruf führt.",
      items: [
        {
          title: "Austauschbares Design",
          text: "Baukasten-Look signalisiert Durchschnitt. Genau das Vertrauen, das Auftraggeber brauchen, fehlt.",
        },
        {
          title: "Keine lokale Klarheit",
          text: "Wer du bist, wo du arbeitest und warum man dich wählen soll, steht nirgends greifbar.",
        },
        {
          title: "Schwache Conversion",
          text: "Besucher scrollen — und gehen. Ohne klare nächste Schritte bleiben Anfragen aus.",
        },
      ],
    },
    solution: {
      eyebrow: "Die Lösung",
      title: "Individuelles Webdesign mit einem Ziel: qualifizierte Anfragen",
      lead: "Ich baue keine Visitenkarte online — sondern eine Website, die deinen Betrieb premium und greifbar macht.",
      paragraphs: [
        "Von der Struktur über Texte und Design bis zur technischen Umsetzung: alles aus einer Hand, direkt mit mir.",
        "SEO, Ladezeiten und mobile Nutzung sind von Anfang an Teil des Konzepts — nicht ein Nachgedanke.",
      ],
      note: {
        text: "Den Ablauf ohne Ortsbezug beschreibe ich auf der Seite zum",
        linkLabel: "Webdesign für Unternehmen",
        href: "/webdesign",
      },
      alternative: {
        text: "Wenn die Website in Darmstadt auch gefunden werden soll, gehört die regionale Sichtbarkeit dazu:",
        linkLabel: "Suchmaschinenoptimierung in Darmstadt",
        href: "/seo-darmstadt",
      },
    },
    benefits: {
      eyebrow: "Vorteile",
      title: "Was du konkret bekommst",
      lead: "Ergebnisorientiert — nicht Feature-Listen.",
      items: [
        {
          title: "Design, das zu deinem Betrieb passt",
          text: "Keine Templates. Eine klare visuelle Sprache, die Handwerk und Regionalität ernst nimmt.",
        },
        {
          title: "Struktur für Google und Menschen",
          text: "Seitenaufbau, Headings und Inhalte so, dass Besucher und Suchmaschinen dich verstehen.",
        },
        {
          title: "Schnelle, moderne Technik",
          text: "Kurze Ladezeiten, saubere Umsetzung, ohne Page-Builder-Ballast.",
        },
        {
          title: "Persönliche Betreuung",
          text: "Kurze Wege, ehrliches Feedback, Entscheidungen ohne Agentur-Umwege.",
        },
      ],
    },
    relatedProjectHrefs: [
      "/portfolio/elektrotechnik-betrieb",
      "/portfolio/he-immologis",
    ],
    faq: [
      {
        question: "Was kostet Webdesign in Darmstadt bei dir?",
        answer:
          "Dieselben Pakete wie auf der Webdesign-Seite: Landingpage ab 890 €, Firmenwebsite ab 1.340 €, Business-Website auf Anfrage. Der Basispreis gilt für den beschriebenen Umfang.",
      },
      {
        question: "Wie lange dauert ein neues Webdesign-Projekt?",
        answer:
          "Typisch wenige Wochen bis etwa zwei Monate — abhängig von Feedback und Content-Lieferung.",
      },
      {
        question: "Erstelle ich auch die Texte?",
        answer:
          "Ja, auf Wunsch. Wir können Inhalte gemeinsam erarbeiten oder vorhandene Texte professionell schärfen.",
      },
      {
        question: "Für wen ist das Angebot gedacht?",
        answer:
          "Für Handwerksbetriebe und regionale Unternehmen im Raum Darmstadt / Rhein-Main, die Anfragen wollen — nicht nur Online-Präsenz.",
      },
    ],
    related: {
      eyebrow: "Weiterlesen",
      title: "Passende Leistungen für dein Unternehmen",
      lead: "Webdesign in Darmstadt steht neben dem allgemeinen Angebot und den Seiten für bestimmte Betriebe.",
      items: [
        {
          label: "Webdesign für Handwerker",
          text: "Leistungsseiten, Einsatzgebiet und ein kurzer Weg zur Anfrage für Handwerksbetriebe.",
          href: "/webdesign-handwerker",
        },
        {
          label: "Website neu aufbauen",
          text: "Wenn die bestehende Homepage veraltet ist, startet ein Relaunch bei Struktur, Technik und Anfragen.",
          href: "/website-relaunch",
        },
        {
          label: "Projekte aus der Praxis",
          text: "Echte Auftritte, darunter Betriebe aus Darmstadt und dem Rhein-Main-Gebiet.",
          href: "/portfolio",
        },
      ],
    },
    cta: {
      title: "Bereit für Webdesign, das wirkt?",
      lead: "Schreib mir kurz dein Vorhaben. Wenn schon eine Website existiert, reicht zusätzlich der Link.",
    },
  },
  {
    slug: "seo-darmstadt",
    title: "SEO Darmstadt",
    path: "/seo-darmstadt",
    metaTitle: "SEO Darmstadt | Suchmaschinenoptimierung",
    metaDescription:
      "Suchmaschinenoptimierung in Darmstadt für regionale Unternehmen: Struktur, Inhalte und Google-Unternehmensprofil. Persönlich und ohne Ranking-Garantien.",
    hero: {
      eyebrow: "SEO Darmstadt",
      headline: "Bestehende Leistungsseite für Darmstadt überarbeiten",
      lead: "Ich prüfe eine bestehende Leistungsseite und überarbeite Titel, Texte und interne Links so, dass Leistung und Region klarer werden. Ohne Ranking-Versprechen.",
      primaryCta: "Per E-Mail anfragen",
      secondaryCta: "Leistungen ansehen",
      secondaryHref: "/leistungen",
    },
    problem: {
      eyebrow: "Das Problem",
      title: "Ohne lokale SEO bleibst du unsichtbar",
      lead: "Die beste Website hilft wenig, wenn niemand dich bei Google findet — genau dann, wenn der Bedarf da ist.",
      items: [
        {
          title: "Falsche Keywords",
          text: "Seiten ranken für Begriffe, die keine Aufträge bringen — oder gar nicht.",
        },
        {
          title: "Schwache Seitenstruktur",
          text: "Wichtige Leistungen und Orte sind versteckt oder fehlen komplett.",
        },
        {
          title: "Technik bremst Ranking",
          text: "Langsame Ladezeiten, unklare Headings und fehlende Basis-SEO kosten Positionen.",
        },
      ],
    },
    solution: {
      eyebrow: "Die Lösung",
      title: "Lokales SEO, das zu deinem Betrieb passt",
      lead: "Ich optimiere nicht „irgendwas“ — sondern die Themen und Orte, mit denen deine Kunden wirklich suchen.",
      paragraphs: [
        "Analyse, Keyword-Strategie, On-Page-Optimierung und technische Grundlage gehören zusammen.",
        "Wenn nötig, bauen wir fehlende Leistungs- und Ortsseiten so, dass sie Conversion und SEO gleichzeitig bedienen.",
      ],
      note: {
        text: "Die Leistung ohne Festlegung auf eine Stadt erkläre ich unter",
        linkLabel: "lokale Suchmaschinenoptimierung",
        href: "/lokale-seo",
      },
      alternative: {
        text: "Wenn in Darmstadt zuerst die Website entstehen oder erneuert werden soll:",
        linkLabel: "Website erstellen lassen in Darmstadt",
        href: "/webdesign/darmstadt",
      },
    },
    benefits: {
      eyebrow: "Vorteile",
      title: "Was SEO bei 319Webdesign bedeutet",
      lead: "Nachhaltig und nachvollziehbar — kein Versprechen von Platz 1 über Nacht.",
      items: [
        {
          title: "Lokaler Fokus",
          text: "Darmstadt, Umgebung und deine echten Einsatzgebiete — nicht generische Rankings.",
        },
        {
          title: "Inhalte mit Kaufintention",
          text: "Seiten und Texte, die Suchende zu Anfragen führen.",
        },
        {
          title: "Technische Basis",
          text: "Schnelle Seiten, saubere Struktur, sinnvolle interne Verlinkung.",
        },
        {
          title: "Messbar und ehrlich",
          text: "Klare Prioritäten und realistische Erwartungen statt SEO-Märchen.",
        },
      ],
    },
    relatedProjectHrefs: ["/portfolio/he-immologis"],
    hideProcess: true,
    faq: [
      {
        question: "Wie lange dauert SEO in Darmstadt?",
        answer:
          "Erste Veränderungen zeigen sich oft nach einigen Wochen, belastbare Entwicklungen meist erst nach mehreren Monaten. Der Standort ändert daran wenig, entscheidend sind Ausgangslage, Wettbewerb in deiner Branche und Umfang der Maßnahmen. Google empfiehlt selbst, nach Änderungen einige Wochen abzuwarten, bevor man ihre Wirkung beurteilt.",
        links: [
          { label: "Ratgeber: Wie lange dauert SEO?", href: "/ratgeber/wie-lange-dauert-seo" },
        ],
      },
      {
        question: "Was kostet SEO in Darmstadt?",
        answer:
          "Die SEO-Optimierung einer bestehenden Leistungsseite startet ab 329 €. Ich prüfe die Seite und überarbeite je nach Befund Titel, Beschreibung, Überschriften, Inhalte und interne Links. Eine umfangreichere Betreuung kalkuliere ich nach Sichtung. Rankings oder KI-Empfehlungen kann ich nicht zusagen.",
      },
      {
        question: "Woran erkenne ich eine seriöse SEO-Agentur?",
        answer:
          "Daran, dass sie erklärt, was sie tut, realistische Zeiträume nennt und keine Platzierungen garantiert. Gute Anbieter zeigen nachvollziehbare Referenzen, messen Erfolg an Klicks und Anfragen statt nur an Rankings und lassen dich jederzeit Zugriff auf deine eigenen Daten behalten.",
      },
      {
        question: "Kann eine SEO-Agentur Platz 1 bei Google garantieren?",
        answer:
          "Nein. Google entscheidet selbst über die Reihenfolge der Suchergebnisse. Google rät ausdrücklich zur Vorsicht bei Anbietern, die eine Platzierung auf Position 1 garantieren.",
      },
      {
        question: "Welche Maßnahmen gehören zu einer SEO-Betreuung?",
        answer:
          "Typisch sind eine Analyse der Ausgangslage, die Planung von Themen und Suchbegriffen, die Überarbeitung von Seitentiteln, Texten und Struktur, technische Korrekturen, interne Verlinkung, das Google Unternehmensprofil und eine regelmäßige Auswertung. Welche Bausteine sinnvoll sind, hängt von deiner Website ab.",
        links: [
          { label: "Google Unternehmensprofil", href: "/leistungen/google-unternehmensprofil" },
        ],
      },
      {
        question: "Wie wird SEO-Erfolg gemessen?",
        answer:
          "Mit den Daten der Google Search Console und deinen eigenen Anfragen. Impressionen, Klicks, Klickrate und durchschnittliche Position zeigen die Sichtbarkeit. Ob SEO sich lohnt, zeigt sich aber erst daran, ob über die Leistungsseiten mehr passende Anfragen kommen.",
      },
      {
        question: "Brauche ich SEO, wenn ich Google Ads nutze?",
        answer:
          "Beides ergänzt sich. Anzeigen bringen sofort Sichtbarkeit, aber nur, solange du dafür bezahlst. Organische Rankings brauchen länger, wirken dafür ohne Kosten pro Klick. Viele Unternehmen nutzen Anzeigen für den Start und bauen parallel die organische Sichtbarkeit auf.",
      },
      {
        question: "Funktioniert SEO auch für kleine Unternehmen?",
        answer:
          "Ja, gerade bei regionalen Suchanfragen. Wer in Darmstadt oder im Umland nach einem Betrieb sucht, sieht meist nur wenige lokale Anbieter. Mit gut strukturierten Leistungsseiten und einem gepflegten Unternehmensprofil können auch kleine Betriebe dort sichtbar werden.",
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
        question: "Arbeitest du mit Black-Hat-Methoden?",
        answer:
          "Nein. Gekaufte Links, versteckte Texte oder automatisch erzeugte Massenseiten verstoßen gegen die Richtlinien von Google und können Sichtbarkeit kosten. Ich arbeite ausschließlich mit nachvollziehbaren Maßnahmen.",
      },
    ],
    related: {
      eyebrow: "Ergänzende Leistungen",
      title: "Mehr Möglichkeiten für deinen Online-Auftritt",
      lead: "SEO Darmstadt greift dort, wo Profil, Website und konkrete Seiten zusammenpassen.",
      items: [
        {
          label: "Wie lange dauert SEO? Der ausführliche Ratgeber",
          text: "Crawling, Indexierung, Rankings und Anfragen: was wann realistisch ist.",
          href: "/ratgeber/wie-lange-dauert-seo",
        },
        {
          label: "Google Unternehmensprofil",
          text: "Profil, Kategorien, Fotos und Bewertungen so aufstellen, dass sie zur Website passen.",
          href: "/leistungen/google-unternehmensprofil",
        },
        {
          label: "Bestehende Website verbessern",
          text: "Wenn die Seite bleiben soll und nur Kontaktweg oder eine Leistungsseite klarer werden muss.",
          href: "/website-optimierung",
        },
        {
          label: "Website-Relaunch mit SEO-Migration",
          text: "Wenn die Technik eine Optimierung nicht mehr trägt und die Seite neu entstehen soll.",
          href: "/website-relaunch",
        },
      ],
    },
    cta: {
      title: "Welche Leistungsseite soll ich mir ansehen?",
      lead: "Schick mir den Link zu deiner Website und schreib kurz, welche Seite ich überarbeiten soll.",
    },
  },
  {
    slug: "website-relaunch",
    title: "Website Relaunch",
    path: "/website-relaunch",
    metaTitle: "Website-Relaunch mit SEO-Migration",
    metaDescription:
      "Website-Relaunch im Raum Darmstadt: neues Design, moderne Technik und eine geplante SEO-Migration mit Weiterleitungen. Persönlich betreut aus Trebur.",
    hero: {
      eyebrow: "Website Relaunch",
      headline: "Deine alte Website verdient einen echten Neustart",
      lead: "Relaunch heißt: Design, Technik und Conversion neu denken — nicht nur Farben tauschen.",
      primaryCta: "Per E-Mail anfragen",
      secondaryCta: "Vorher/Nachher-Idee",
      secondaryHref: "/#vorher-nachher",
    },
    problem: {
      eyebrow: "Das Problem",
      title: "Ein Redesign allein rettet selten Anfragen",
      lead: "Viele „Relaunches“ ändern nur die Optik. Struktur, Inhalte und Technik bleiben das eigentliche Problem.",
      items: [
        {
          title: "Veraltete Technik",
          text: "Langsam, unsicher, schwer erweiterbar — und schlecht für Google.",
        },
        {
          title: "Unklare Botschaft",
          text: "Besucher verstehen in Sekunden nicht, warum sie dich wählen sollen.",
        },
        {
          title: "SEO geht verloren",
          text: "Schlechte Migration vernichtet Rankings, die jahrelang aufgebaut wurden.",
        },
      ],
    },
    solution: {
      eyebrow: "Die Lösung",
      title: "Relaunch mit Plan: Design, SEO und Conversion",
      lead: "Wir erhalten, was funktioniert — und ersetzen, was Anfragen verhindert.",
      paragraphs: [
        "Konzept vor Pixeln: Zielgruppe, Leistungen, lokale Signale und klare Call-to-Actions.",
        "Technischer Neustart ohne Baukasten-Limitierungen, inkl. sauberer Weiterleitungen wo nötig.",
      ],
      note: {
        text: "Du führst einen Handwerksbetrieb? Dann findest du auf dieser Seite, wie ich neue und bestehende Handwerker-Websites angehe:",
        linkLabel: "Webdesign für Handwerker",
        href: "/webdesign-handwerker",
      },
      alternative: {
        text: "Soll deine Website grundsätzlich bleiben und nur eine konkrete Stelle besser werden? Dann passt oft eine gezielte Überarbeitung statt eines kompletten Neubaus:",
        linkLabel: "Bestehende Website gezielt verbessern lassen",
        href: "/website-optimierung",
      },
    },
    benefits: {
      eyebrow: "Vorteile",
      title: "Warum ein Relaunch bei mir anders läuft",
      lead: "Transformation statt Facelift.",
      items: [
        {
          title: "Modern und premium",
          text: "Zeitgemäßes Design mit Weißraum und Klarheit — kein Agentur-Klischee 2018.",
        },
        {
          title: "SEO-bewusste Migration",
          text: "URLs, Weiterleitungen und Struktur werden vorab geplant, damit bestehende Sichtbarkeit nicht unnötig verloren geht.",
        },
        {
          title: "Mehr Anfragen im Fokus",
          text: "Jeder Bereich hat eine Aufgabe — bis zum Erstgespräch.",
        },
        {
          title: "Persönlicher Prozess",
          text: "Du arbeitest direkt mit mir, nicht mit drei Zwischenstellen.",
        },
      ],
    },
    relatedProjectHrefs: ["/portfolio/elektrotechnik-betrieb"],
    process: {
      eyebrow: "Der Relaunch-Prozess",
      title: "Von deiner bestehenden Website zum modernen Unternehmensauftritt.",
      lead: "Sieben Phasen, in denen du jeweils weißt, was passiert und was du freigibst. Deine bisherige Website bleibt online, bis die neue fertig geprüft ist.",
      steps: [
        {
          title: "Bestandsaufnahme",
          description:
            "Ich sehe mir deine Website, ihre Inhalte und – mit deinem Zugang – die Daten der Google Search Console an. Danach weißt du, welche Seiten heute gefunden werden und welche nicht.",
        },
        {
          title: "Strategie und Konzeption",
          description:
            "Seitenstruktur, Inhalte und Kontaktwege werden neu geplant, einschließlich der Zuordnung alter zu neuen URLs. Du siehst die Struktur, bevor gestaltet wird.",
        },
        {
          title: "Design und Nutzerführung",
          description:
            "Ein individueller Entwurf für Smartphone und Desktop. Du gibst ihn frei, bevor die Entwicklung beginnt.",
        },
        {
          title: "Technische Entwicklung",
          description:
            "Die neue Website entsteht in einer separaten Testumgebung. Besucher und Google sehen in dieser Zeit weiter deine bisherige Seite.",
        },
        {
          title: "SEO-Migration",
          description:
            "Weiterleitungen, Seitentitel, Beschreibungen, Canonical-Tags und Sitemap werden vorbereitet und vor dem Livegang geprüft.",
        },
        {
          title: "Qualitätskontrolle und Veröffentlichung",
          description:
            "Formulare, Anruflinks, Weiterleitungen und Darstellung werden getestet. Erst dann wird die neue Website freigeschaltet.",
        },
        {
          title: "Monitoring und Betreuung",
          description:
            "In den Wochen nach dem Livegang behalte ich Fehlerseiten, Indexierung und Search Console im Blick. Danach ist eine laufende Betreuung optional möglich.",
        },
      ],
    },
    faq: [
      {
        question: "Welche Agentur eignet sich für einen Website-Relaunch in Darmstadt?",
        answer:
          "Eine, die Design, Technik und SEO-Migration gemeinsam plant und dir einen festen Ansprechpartner gibt. Frag vor der Beauftragung nach Referenzen, nach dem Umgang mit bestehenden URLs und Weiterleitungen und danach, was nach dem Livegang passiert. 319Webdesign sitzt in Trebur, betreut Unternehmen im Raum Darmstadt persönlich und zeigt umgesetzte Relaunches im Portfolio.",
        links: [
          { label: "Projekte ansehen", href: "/portfolio" },
          { label: "Webdesign in Darmstadt", href: "/webdesign/darmstadt" },
        ],
      },
      {
        question: "Wie lässt sich ein Website-Relaunch möglichst SEO-sicher durchführen?",
        answer:
          "Mit einer Bestandsaufnahme vor dem Umbau und einer vollständigen Weiterleitungsplanung. Dazu gehören die Auswertung der Search Console, eine Liste aller wichtigen URLs, 301-Weiterleitungen für geänderte Adressen, übernommene Seitentitel und Inhalte sowie eine Kontrolle in den Wochen nach dem Livegang.",
        links: [
          {
            label: "Checkliste für einen SEO-bewussten Relaunch",
            href: "/ratgeber/website-relaunch-ohne-seo-verluste",
          },
        ],
      },
      {
        question: "Bleiben meine bisherigen Google-Rankings nach einem Relaunch erhalten?",
        answer:
          "Garantieren lässt sich das nicht, aber das Risiko lässt sich deutlich senken. Google weist selbst darauf hin, dass Rankings nach größeren Umbauten vorübergehend schwanken können, während die Seiten neu erfasst werden. Mit sauberen Weiterleitungen und erhaltenen Inhalten pendelt sich die Sichtbarkeit in der Regel wieder ein.",
      },
      {
        question: "Was passiert mit meinen bisherigen URLs?",
        answer:
          "Wichtige URLs bleiben nach Möglichkeit unverändert. Adressen, die sich ändern, bekommen eine dauerhafte 301-Weiterleitung auf die inhaltlich passende neue Seite. Die Domain behalten wir in der Regel bei.",
      },
      {
        question: "Wie lange dauert ein Website-Relaunch?",
        answer:
          "Meist einige Wochen bis etwa zwei Monate. Entscheidend sind die Zahl der Seiten, vorhandene Texte und Bilder, der Aufwand für die Weiterleitungen und wie schnell Freigaben kommen.",
      },
      {
        question: "Was kostet der Relaunch einer Firmenwebsite?",
        answer:
          "Bei vergleichbarem Umfang startet die Firmenwebsite ab 1.340 €. Es gibt keinen separaten pauschalen Aufpreis für den Relaunch. Zusätzliche Migration, viele Weiterleitungen oder der Nachbau von Funktionen kalkuliere ich nach Sichtung. Schick in der Anfrage bitte den Link zur bestehenden Seite.",
      },
      {
        question: "Wann lohnt sich ein Website-Relaunch?",
        answer:
          "Wenn Technik, Struktur oder Auftritt nicht mehr zu deinem Unternehmen passen und kleine Korrekturen das nicht lösen. Typische Anlässe sind ein veraltetes System, eine schlechte Darstellung auf dem Smartphone oder Leistungen, die auf der Website kaum zu finden sind. Muss nur eine Stelle besser werden, reicht oft eine gezielte Überarbeitung.",
        links: [
          {
            label: "Bestehende Website gezielt verbessern",
            href: "/website-optimierung",
          },
        ],
      },
      {
        question: "Kann meine bestehende Website während der Entwicklung online bleiben?",
        answer:
          "Ja. Die neue Website entsteht separat und ersetzt die alte erst am Tag der Veröffentlichung. Bis dahin bleibt deine bisherige Seite für Besucher und Google unverändert erreichbar.",
      },
      {
        question: "Was passiert nach der Veröffentlichung meiner neuen Website?",
        answer:
          "Ich prüfe in den ersten Wochen Weiterleitungen, Fehlerseiten und die Berichte der Search Console. Wenn du möchtest, übernehme ich danach Updates, Backups und kleine Änderungen über das optionale Wartungspaket.",
        links: [{ label: "Website-Betreuung", href: "/betreuung" }],
      },
      {
        question: "Was ist der Unterschied zwischen Redesign und Relaunch?",
        answer:
          "Ein Redesign ändert vor allem die Optik. Ein Relaunch überarbeitet zusätzlich Struktur, Technik und Kontaktwege, oft einschließlich eines Systemwechsels.",
      },
    ],
    related: {
      eyebrow: "Weiterlesen",
      title: "Passende Leistungen für dein Unternehmen",
      lead: "Vom ausführlichen Ratgeber bis zur Sichtbarkeit nach dem Relaunch.",
      items: [
        {
          label: "Checkliste für einen SEO-bewussten Website-Relaunch",
          text: "Der ausführliche Ratgeber mit allen Schritten vor, während und nach dem Livegang.",
          href: "/ratgeber/website-relaunch-ohne-seo-verluste",
        },
        {
          label: "Lokale Sichtbarkeit bei Google",
          text: "Wenn der neue Auftritt auch bei regionalen Suchanfragen verständlich sein soll.",
          href: "/lokale-seo",
        },
        {
          label: "Websites für Handwerksbetriebe",
          text: "Wie ich neue und bestehende Handwerker-Websites angehe.",
          href: "/webdesign-handwerker",
        },
      ],
    },
    cta: {
      title: "Deine Website ist nicht mehr auf dem aktuellen Stand?",
      lead: "Schick mir den Link zu deiner aktuellen Seite und kurz dein Vorhaben. Ich prüfe Inhalte, Adressen und Funktionen und sage dir, welcher Umfang passt.",
      primaryLabel: "Per E-Mail anfragen",
    },
  },
  {
    slug: "website-optimierung",
    title: websiteOptimierungTitle,
    path: websiteOptimierungPath,
    metaTitle: "Bestehende Website verbessern lassen | 319Webdesign",
    metaDescription:
      "Deine Website steht bereits? Ich prüfe eine bestehende Leistungsseite und überarbeite Titel, Inhalt und interne Links. SEO-Optimierung ab 329 €.",
    hero: {
      eyebrow: websiteOptimierungTitle,
      headline: "Bestehende Website verbessern lassen",
      lead: websiteOptimierungCardLead,
      primaryCta: "Website und Anliegen schicken",
      secondaryCta: "Beispiel ansehen",
      secondaryHref: "/website-optimierung#praxisbeispiel",
      hideMedia: true,
    },
    problem: {
      eyebrow: "",
      title: "Was möchten Sie auf Ihrer Website verbessern?",
      lead: "",
      items: [],
    },
    solution: {
      eyebrow: "",
      title: "Anfrageweg auf einer Leistungsseite verbessern",
      lead: "SEO-Optimierung ab 329 € für eine bestehende Leistungsseite.",
      paragraphs: [],
    },
    benefits: {
      eyebrow: "",
      title: "So läuft die Optimierung ab",
      lead: "",
      items: [],
    },
    relatedProjectHrefs: ["/portfolio/elektrotechnik-betrieb"],
    faq: websiteOptimierungFaq.map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
    cta: {
      title: "Was soll auf Ihrer Website einfacher werden?",
      lead: "Schicken Sie mir den Link zu Ihrer Website und schreiben Sie in ein bis zwei Sätzen, was Sie verbessern möchten.",
    },
  },
  {
    slug: "homepage-handwerker",
    // Diese Route rendert `HandwerkerPage` (Inhalte in `@/data/handwerker`).
    // Der Eintrag speist Leistungsübersicht und Sitemap; Titel, Beschreibung
    // und Hero-Text stammen aus derselben Quelle wie die Seite selbst.
    title: handwerkerTitle,
    path: handwerkerPath,
    metaTitle: handwerkerMeta.title,
    metaDescription: handwerkerMeta.description,
    hero: {
      eyebrow: handwerkerTitle,
      headline: handwerkerHero.headline,
      lead: handwerkerHero.lead,
      primaryCta: handwerkerHero.primaryCta,
      secondaryCta: handwerkerHero.secondaryCta,
      secondaryHref: handwerkerHero.secondaryHref,
    },
    problem: {
      eyebrow: "",
      title: handwerkerOffers.title,
      lead: "",
      items: [],
    },
    solution: {
      eyebrow: "",
      title: handwerkerScope.title,
      lead: handwerkerScope.lead,
      paragraphs: [],
    },
    benefits: {
      eyebrow: "",
      title: handwerkerCosts.title,
      lead: "",
      items: [],
    },
    relatedProjectHrefs: [
      "/portfolio/elektrotechnik-betrieb",
      "/portfolio/baudienstleistungen-hofmann",
    ],
    faq: handwerkerFaq,
    cta: {
      title: handwerkerCta.title,
      lead: handwerkerCta.lead,
    },
  },
  {
    slug: "website-wartung",
    title: "Website-Betreuung",
    path: "/betreuung",
    metaTitle: "Website Wartung & Betreuung für Unternehmen",
    metaDescription:
      "Website-Wartung für 79 € monatlich: Updates, Backups, Support und bis zu 2 Arbeitsstunden für kleinere Änderungen. Persönliche Betreuung durch 319Webdesign.",
    hero: {
      eyebrow: "Website-Betreuung & Wartung",
      headline: "Ihre Website läuft. Wir kümmern uns um den Rest.",
      lead: "Mit der Website-Betreuung von 319Webdesign haben Sie auch nach dem Livegang einen festen Ansprechpartner für Wartung, Updates, Backups und kleinere Änderungen.",
      primaryCta: "Betreuung anfragen",
      secondaryCta: "Wartungspaket ansehen",
      secondaryHref: "/betreuung#wartungspaket",
    },
    problem: {
      eyebrow: "Nach dem Livegang",
      title: "Eine Website ist nach dem Livegang nicht einfach erledigt.",
      lead: "Inhalte ändern sich, Systeme werden aktualisiert und manchmal müssen kurzfristig kleinere Anpassungen vorgenommen werden.",
      items: [
        {
          title: "Regelmäßige Pflege",
          text: "Updates und technische Pflege gehören zum laufenden Betrieb.",
        },
        {
          title: "Kleine Änderungen",
          text: "Texte, Bilder oder Öffnungszeiten müssen oft kurzfristig angepasst werden.",
        },
        {
          title: "Fester Ansprechpartner",
          text: "Bei Fragen oder Problemen sollte klar sein, wer hilft.",
        },
      ],
    },
    solution: {
      eyebrow: "Persönliche Betreuung",
      title: "Ein Ansprechpartner für alles rund um Ihre Website.",
      lead: "Wartung, Aktualisierungen, Backups und kleinere Änderungen – optional und transparent.",
      paragraphs: [
        "Das Wartungspaket kostet 79 € pro Monat und enthält bis zu zwei Arbeitsstunden für kleinere Anpassungen.",
        "Die Betreuung ist nicht verpflichtend – sinnvoll, wenn Sie die technische Pflege nicht selbst übernehmen möchten.",
      ],
    },
    benefits: {
      eyebrow: "Im Paket",
      title: "Was für 79 € im Monat enthalten ist.",
      lead: "Klar und verständlich – ohne komplizierte Paketstufen.",
      items: [
        {
          title: "Wartung & Updates",
          text: "Regelmäßige technische Pflege und notwendige Aktualisierungen.",
        },
        {
          title: "Backups",
          text: "Regelmäßige Sicherungen als zusätzliche Absicherung.",
        },
        {
          title: "2 Arbeitsstunden",
          text: "Kleinere Änderungen ohne jedes Mal eine neue Rechnung.",
        },
        {
          title: "Persönlicher Support",
          text: "Direkter Ansprechpartner – kein anonymes Ticketsystem.",
        },
      ],
    },
    relatedProjectHrefs: [
      "/portfolio/elektrotechnik-betrieb",
      "/portfolio/he-immologis",
    ],
    processNote:
      "Auch bestehende Websites können nach technischer Prüfung in die Betreuung übernommen werden.",
    faq: [
      {
        question: "Ist das Wartungspaket verpflichtend?",
        answer:
          "Nein. Die laufende Betreuung ist optional. Kunden können ihre Website selbstverständlich auch selbst verwalten.",
      },
      {
        question: "Was kostet die Website-Betreuung?",
        answer:
          "Das Wartungspaket kostet 79 € pro Monat und beinhaltet Wartung, Aktualisierungen, Backups sowie bis zu zwei Arbeitsstunden für kleinere Änderungen.",
      },
      {
        question: "Kann auch eine bestehende Website betreut werden?",
        answer:
          "Grundsätzlich ja, sofern die Website nach einer technischen Prüfung für eine Übernahme geeignet ist.",
      },
    ],
    cta: {
      title: "Sie kümmern sich um Ihr Unternehmen. Ich kümmere mich um Ihre Website.",
      lead: "Lassen Sie uns unverbindlich prüfen, ob die laufende Betreuung zu Ihnen passt.",
    },
  },
  {
    slug: "google-unternehmensprofil",
    title: "Google Unternehmensprofil",
    metaTitle: "Google Unternehmensprofil optimieren",
    metaDescription:
      "Google Unternehmensprofil einrichten und pflegen: Kategorien, Fotos, Leistungen und Bewertungen passend zur Website. Für regionale Betriebe, ohne Platz-Garantie.",
    hero: {
      eyebrow: "Google Unternehmensprofil",
      headline: "Mehr Anfragen über Google Maps & die lokale Suche",
      lead: "Dein Unternehmensprofil ist oft der erste Eindruck — wir machen ihn vollständig, glaubwürdig und anfragebereit.",
      primaryCta: "Kostenloses Erstgespräch",
      secondaryCta: "Lokale SEO",
      secondaryHref: "/lokale-seo",
    },
    problem: {
      eyebrow: "Das Problem",
      title: "Ein halb leeres Profil kostet lokale Aufträge",
      lead: "Falsche Kategorien, schwache Fotos, unklare Öffnungszeiten — und Wettbewerber wirken professioneller.",
      items: [
        {
          title: "Unvollständige Daten",
          text: "Leistungen, Gebiete und Kontakte sind lückenhaft oder veraltet.",
        },
        {
          title: "Schwache Bilder",
          text: "Stock-Look oder gar keine Fotos — Vertrauen entsteht nicht.",
        },
        {
          title: "Bewertungen ungenutzt",
          text: "Keine Strategie für Reviews und Antworten — Potenzial liegt brach.",
        },
      ],
    },
    solution: {
      eyebrow: "Die Lösung",
      title: "Profil-Setup und Optimierung mit lokalem Fokus",
      lead: "Ich richte dein Google Unternehmensprofil so ein, dass es zu Website und Betrieb passt.",
      paragraphs: [
        "Kategorien, Beschreibung, Leistungen, Fotos und Call-to-Actions werden sauber aufgestellt.",
        "Optional verknüpfen wir das mit Local-SEO auf der Website — für ein stimmiges Gesamtbild.",
      ],
      note: {
        text: "Das Profil ist ein Bestandteil der",
        linkLabel: "lokalen Suchmaschinenoptimierung",
        href: "/lokale-seo",
      },
      alternative: {
        text: "Für Betriebe, die in Darmstadt gefunden werden wollen, gibt es dazu eine eigene Seite:",
        linkLabel: "SEO-Betreuung in Darmstadt",
        href: "/seo-darmstadt",
      },
    },
    benefits: {
      eyebrow: "Vorteile",
      title: "Was du davon hast",
      lead: "Besserer erster Eindruck. Mehr Klicks. Mehr Anrufe.",
      items: [
        {
          title: "Vollständiges Profil",
          text: "Alle relevanten Felder klar und konsistent ausgefüllt.",
        },
        {
          title: "Stärkere lokale Präsenz",
          text: "Bessere Chancen in Maps und der lokalen Pack.",
        },
        {
          title: "Bewertungs-Impulse",
          text: "Einfache Prozesse, damit zufriedene Kunden bewerten.",
        },
        {
          title: "Passend zur Website",
          text: "NAP, Leistungen und Botschaft stimmen überein.",
        },
      ],
    },
    relatedProjectHrefs: ["/portfolio/he-immologis"],
    process: {
      title: "In vier Schritten zum vollständigen Profil.",
      lead: "Das Grundsetup ist meist nach wenigen Tagen erledigt. Fotos, Beiträge und Bewertungen bleiben danach ein laufender Prozess.",
      steps: [
        {
          title: "Zugang klären",
          description:
            "Wir prüfen, wer das Profil verwaltet, ob es Dubletten gibt und ob die Inhaberschaft bestätigt ist.",
        },
        {
          title: "Ist-Analyse",
          description:
            "Kategorien, Daten, Fotos und Bewertungen werden mit deiner Website und deinen Wettbewerbern verglichen.",
        },
        {
          title: "Optimierung",
          description:
            "Alle Angaben werden vollständig, korrekt und passend zur Website ausgefüllt.",
        },
        {
          title: "Foto- und Bewertungsplan",
          description:
            "Du bekommst einen einfachen Ablauf, wie neue Fotos und Bewertungen regelmäßig dazukommen.",
        },
      ],
    },
    faq: [
      {
        question: "Was bringt ein optimiertes Google Unternehmensprofil?",
        answer:
          "Es zeigt dein Unternehmen in Google Maps und der lokalen Suche vollständig und vertrauenswürdig. Interessenten sehen auf einen Blick Leistungen, Öffnungszeiten, Fotos und Bewertungen und können direkt anrufen oder die Website öffnen. Google nennt vollständige und korrekte Angaben ausdrücklich als Faktor für die lokale Sichtbarkeit.",
      },
      {
        question: "Wie verbessere ich meine Sichtbarkeit bei Google Maps?",
        answer:
          "Indem du die drei Faktoren stärkst, die Google für lokale Ergebnisse nennt: Relevanz, Entfernung und Bekanntheit. Praktisch heißt das: passende Kategorien, vollständige Daten, regelmäßige Fotos, Antworten auf Rezensionen und eine Website, die dieselben Leistungen und Kontaktdaten zeigt.",
        links: [{ label: "Lokale SEO", href: "/lokale-seo" }],
      },
      {
        question: "Welche Kategorien sollte ich auswählen?",
        answer:
          "Eine Hauptkategorie, die dein Kerngeschäft möglichst genau beschreibt, und wenige Zusatzkategorien für weitere echte Leistungen. Zu viele oder unpassende Kategorien verwässern das Profil.",
      },
      {
        question: "Wie wichtig sind Bewertungen?",
        answer:
          "Sehr wichtig für das Vertrauen von Interessenten und laut Google ein Teil der Bekanntheit eines Unternehmens. Entscheidend sind echte Bewertungen und sachliche Antworten darauf, auch auf kritische. Gekaufte oder selbst geschriebene Bewertungen verstoßen gegen die Richtlinien.",
      },
      {
        question: "Brauche ich dafür eine neue Website?",
        answer:
          "Nicht zwingend. Ein gepflegtes Profil hilft schon allein. Zusammen mit einer Website, die Leistungen und Einsatzgebiet klar zeigt, wirkt es deutlich stärker.",
        links: [
          { label: "Website-Optimierung", href: "/website-optimierung" },
        ],
      },
      {
        question: "Kannst du bestehende Einträge übernehmen?",
        answer:
          "Ja. Wir prüfen Inhaberschaft, Dubletten und Datenqualität und räumen auf.",
      },
      {
        question: "Wie lange dauert die Optimierung?",
        answer:
          "Das Grundsetup ist meist innerhalb weniger Tage erledigt. Fotos, Beiträge und Bewertungen sind danach ein laufender Prozess.",
      },
      {
        question: "Kannst du ein besseres Ranking in Google Maps garantieren?",
        answer:
          "Nein. Google stellt klar, dass sich ein besseres lokales Ranking weder anfordern noch kaufen lässt. Ein vollständiges, gepflegtes Profil verbessert aber die Voraussetzungen.",
      },
      {
        question: "Betreust du auch Unternehmen außerhalb von Darmstadt?",
        answer:
          "Ja. Die Optimierung läuft größtenteils online. Ich betreue Unternehmen in Darmstadt, im Kreis Groß-Gerau und im Rhein-Main-Gebiet von Trebur aus.",
        links: [{ label: "SEO Darmstadt", href: "/seo-darmstadt" }],
      },
    ],
    related: {
      eyebrow: "Zusammenhang",
      title: "Das könnte dich ebenfalls interessieren",
      lead: "Ein gepflegtes Profil wirkt stärker, wenn Website und regionale Inhalte dazu passen.",
      items: [
        {
          label: "Webdesign für Unternehmen",
          text: "Die Website, auf die das Profil verweist – mit klaren Leistungen und Kontaktwegen.",
          href: "/webdesign",
        },
        {
          label: "Websites für Handwerksbetriebe",
          text: "Wenn Anrufe, Einsatzgebiet und Projektfotos im Mittelpunkt stehen.",
          href: "/webdesign-handwerker",
        },
        {
          label: "Bestehende Website verbessern",
          text: "Wenn das Profil Besucher auf eine Website schickt, die nicht überzeugt.",
          href: "/website-optimierung",
        },
      ],
    },
    cta: {
      title: "Google-Profil auf ein neues Level?",
      lead: "Kurz checken, was fehlt — und gezielt nachziehen.",
    },
  },
  {
    slug: "immobilienmakler-webdesign",
    title: "Webdesign für Immobilienmakler",
    path: "/immobilienmakler-webdesign",
    metaTitle: "Webdesign für Immobilienmakler",
    metaDescription:
      "Websites für Immobilienmakler: Objekte direkt aus der Maklersoftware, eigene Seiten für Eigentümer, mobil und regional auffindbar. Mit onOffice-Referenz.",
    hero: {
      eyebrow: "Webdesign für Immobilienmakler",
      headline: "Eine Makler-Website, die Objekte zeigt und Eigentümer überzeugt.",
      lead: "Für Maklerbüros, die Immobilien ohne doppelte Pflege präsentieren und gleichzeitig neue Verkaufsaufträge über die Website gewinnen wollen.",
      primaryCta: "Per E-Mail anfragen",
      secondaryCta: "Referenz ansehen",
      secondaryHref: "#referenz-immobilien",
    },
    problem: {
      eyebrow: "Das Problem",
      title: "Viele Makler-Websites zeigen Objekte, aber gewinnen keine Aufträge",
      lead: "Die Objektliste ist da. Was fehlt, ist der Grund, warum ein Eigentümer genau dich beauftragen sollte.",
      items: [
        {
          title: "Doppelte Pflege",
          text: "Objekte werden in der Maklersoftware und auf der Website getrennt gepflegt und sind schnell nicht mehr aktuell.",
        },
        {
          title: "Nur Käufer im Blick",
          text: "Für Eigentümer, die verkaufen wollen, gibt es keine eigene Seite und keinen klaren nächsten Schritt.",
        },
        {
          title: "Schwach auf dem Smartphone",
          text: "Exposés und Bilder lassen sich mobil kaum bedienen, obwohl dort die meisten Interessenten suchen.",
        },
      ],
    },
    solution: {
      eyebrow: "Die Lösung",
      title: "Eine Website für Kaufinteressenten und Eigentümer",
      lead: "Objekte kommen automatisch aus deinem System, die Inhalte sprechen gezielt die Menschen an, die verkaufen wollen.",
      paragraphs: [
        "Struktur, Texte und Kontaktwege werden für zwei Zielgruppen geplant: Interessenten, die ein Objekt suchen, und Eigentümer, die einen Makler suchen.",
        "Wo die Maklersoftware eine passende Schnittstelle bietet, erscheinen Objekte ohne zweite Pflege auf der Website. Bei onOffice habe ich das bereits umgesetzt.",
      ],
      note: {
        text: "Du hast schon eine Makler-Website, die aber nicht mehr passt?",
        linkLabel: "Website-Relaunch mit SEO-Migration",
        href: "/website-relaunch",
      },
      alternative: {
        text: "Soll nur eine Stelle besser werden, etwa die Eigentümerseite oder das Kontaktformular?",
        linkLabel: "Bestehende Website gezielt verbessern",
        href: "/website-optimierung",
      },
    },
    benefits: {
      eyebrow: "Vorteile",
      title: "Was eine gute Makler-Website leistet",
      lead: "Weniger Pflegeaufwand, mehr Vertrauen bei Eigentümern.",
      items: [
        {
          title: "Objekte immer aktuell",
          text: "Mit Anbindung an die Maklersoftware erscheinen neue und geänderte Objekte automatisch.",
        },
        {
          title: "Eigentümer gezielt ansprechen",
          text: "Eigene Seiten für Verkauf, Bewertung und Ablauf statt nur einer Objektliste.",
        },
        {
          title: "Regional auffindbar",
          text: "Struktur und Inhalte, die zu Suchen nach Makler und Ort passen.",
        },
        {
          title: "Persönlich betreut",
          text: "Ein Ansprechpartner von der Planung bis zur Anbindung.",
        },
      ],
    },
    relatedProjectHrefs: [],
    faq: [
      {
        question: "Was braucht eine gute Website für Immobilienmakler?",
        answer:
          "Eine aktuelle Objektübersicht mit klaren Detailseiten, eigene Seiten für Eigentümer und Verkäufer, eine Vorstellung von Büro und Team, einfache Kontaktwege und eine gute Darstellung auf dem Smartphone. Dazu kommen regionale Inhalte, damit das Büro bei Suchen nach Makler und Ort gefunden wird.",
      },
      {
        question: "Können Immobilien automatisch aus meiner Maklersoftware übernommen werden?",
        answer:
          "Oft ja. Das hängt davon ab, welche Schnittstelle deine Software anbietet. Für onOffice habe ich eine solche Anbindung bereits umgesetzt, andere Systeme prüfe ich vor dem Angebot technisch.",
      },
      {
        question: "Ist eine Anbindung an onOffice möglich?",
        answer:
          "Ja. Bei der Website von HE Immologis werden Immobilien zentral in onOffice gepflegt und automatisch auf der Website dargestellt, ohne doppelte Eingabe.",
        links: [
          { label: "Projekt HE Immologis", href: "/portfolio/he-immologis" },
        ],
      },
      {
        question: "Wie gewinne ich über meine Website Eigentümer?",
        answer:
          "Mit Inhalten, die Eigentümern die Entscheidung erleichtern: eine eigene Seite für den Immobilienverkauf, ein nachvollziehbarer Ablauf, eine einfache Anfrage zur Wertermittlung, verkaufte Referenzobjekte und eine persönliche Vorstellung des Büros.",
      },
      {
        question: "Brauche ich ein Formular für Immobilienbewertungen?",
        answer:
          "Ein einfaches Anfrageformular für eine Wertermittlung ist sinnvoll, weil es Eigentümern einen klaren ersten Schritt gibt. Ein automatischer Online-Rechner ist optional und wird je nach Anbieter technisch und datenschutzrechtlich geprüft.",
      },
      {
        question: "Wie wichtig ist lokale SEO für Immobilienmakler?",
        answer:
          "Sehr wichtig. Eigentümer suchen meist nach einem Makler in ihrer Stadt oder ihrem Stadtteil. Seiten mit klarem Ortsbezug und ein gepflegtes Google Unternehmensprofil entscheiden mit, ob dein Büro dabei auftaucht.",
        links: [
          { label: "Lokale SEO", href: "/lokale-seo" },
          {
            label: "Google Unternehmensprofil",
            href: "/leistungen/google-unternehmensprofil",
          },
        ],
      },
      {
        question: "Kann meine bestehende Maklerwebsite modernisiert werden?",
        answer:
          "Ja. Je nach Zustand reicht eine gezielte Überarbeitung, oder ein Relaunch ist sinnvoller. Bei einem Relaunch werden bestehende URLs mit Weiterleitungen übernommen, damit vorhandene Sichtbarkeit möglichst erhalten bleibt.",
        links: [
          { label: "Website-Relaunch", href: "/website-relaunch" },
          { label: "Website-Optimierung", href: "/website-optimierung" },
        ],
      },
    ],
    related: {
      eyebrow: "Passende Leistungen",
      title: "Mehr für deinen Maklerauftritt",
      lead: "Von der neuen Website bis zur regionalen Sichtbarkeit.",
      items: [
        {
          label: "Webdesign für Unternehmen",
          text: "Der allgemeine Ablauf von Konzept, Design und Technik.",
          href: "/webdesign",
        },
        {
          label: "Website-Relaunch",
          text: "Wenn eine bestehende Makler-Website neu aufgebaut werden soll.",
          href: "/website-relaunch",
        },
        {
          label: "Lokale SEO",
          text: "Damit Eigentümer dein Büro bei Suchen nach Makler und Ort finden.",
          href: "/lokale-seo",
        },
        {
          label: "Website-Optimierung",
          text: "Wenn nur einzelne Seiten oder Kontaktwege besser werden müssen.",
          href: "/website-optimierung",
        },
      ],
    },
    cta: {
      title: "Deine Makler-Website soll mehr leisten?",
      lead: "Erzähl mir, mit welcher Maklersoftware du arbeitest und was die Website können soll. Ich prüfe, was technisch möglich ist.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceLanding | undefined {
  return serviceLandings.find((s) => s.slug === slug);
}

export function getServicePath(service: ServiceLanding | string): string {
  const resolved =
    typeof service === "string" ? getServiceBySlug(service) : service;
  if (!resolved) return "/leistungen";
  return resolved.path ?? `/leistungen/${resolved.slug}`;
}

export function getRelatedProjects(hrefs: string[]) {
  return projects.filter((p) => hrefs.includes(p.href));
}

export const serviceProcessSteps = processSteps;
