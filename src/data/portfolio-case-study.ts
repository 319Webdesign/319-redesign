import type { HomeReferenceProjectId } from "@/data/home-references";
import { getFeatureDevicePreview } from "@/data/portfolio-device-assets";
import type { PortfolioProject, ProjectImage } from "@/data/projects";
import type { ServiceFeatureContent } from "@/data/webdesign-page";

export type CaseStudyResultIcon =
  | "sync"
  | "layout"
  | "contact"
  | "mobile"
  | "portfolio"
  | "trust"
  | "products";

export type CaseStudyResultBullet = {
  text: string;
  icon: CaseStudyResultIcon;
};

export type CaseStudyHighlight =
  | {
      eyebrow: string;
      title: string;
      description: string;
      visual: "onoffice-sync";
    }
  | {
      eyebrow: string;
      title: string;
      description: string;
      visual: "career-form";
    }
  | {
      eyebrow: string;
      title: string;
      description: string;
      image: ProjectImage;
    };

export type PortfolioCaseStudy = {
  categoryLabel: string;
  heroLead?: string;
  atAGlance: readonly { label: string; value: string }[];
  taskHeadline: string;
  taskGoals: readonly string[];
  showcaseImage?: ProjectImage;
  featureRows: readonly ServiceFeatureContent[];
  highlight?: CaseStudyHighlight;
  resultTitle: string;
  resultBullets: readonly CaseStudyResultBullet[];
  reviewProjectId?: HomeReferenceProjectId;
};

const device = getFeatureDevicePreview;

const img = (
  src: string,
  alt: string,
  width: number,
  height: number,
): ProjectImage => ({ src, alt, width, height });

const caseBySlug: Record<string, PortfolioCaseStudy> = {
  "he-immologis": {
    categoryLabel: "IMMOBILIEN · WEINHEIM",
    heroLead:
      "Eine moderne Immobilienwebsite mit automatischer Objektübernahme über onOffice und einer übersichtlichen Präsentation der Immobilienangebote.",
    atAGlance: [
      { label: "Branche", value: "Immobilien" },
      { label: "Standort", value: "Weinheim" },
      { label: "Leistungsumfang", value: "Webdesign & Entwicklung" },
      { label: "Besonderheit", value: "onOffice-Anbindung" },
    ],
    taskHeadline:
      "Immobilien einfacher verwalten und professioneller präsentieren.",
    taskGoals: [
      "Objekte zentral in onOffice pflegen und auf der Website aktuell halten",
      "Vertrauen schaffen und Angebote übersichtlich darstellen",
      "Mobile Nutzung für Suchende und Eigentümer ermöglichen",
    ],
    showcaseImage: img(
      "/case-he.png",
      "Startseite der Immobilienwebsite von HE Immologis",
      1898,
      861,
    ),
    featureRows: [
      {
        id: "onoffice-sync",
        title: "Automatische Immobilienübernahme über onOffice.",
        description:
          "Neue und geänderte Objekte werden aus dem Maklersystem übernommen – ohne doppelte Pflege auf der Website.",
        bullets: [
          "Zentrale Datenpflege in onOffice",
          "Aktuelle Objekte auf der Website",
          "Weniger manueller Aufwand",
        ],
        variant: "immobilien-onoffice-flow",
      },
      {
        id: "listings",
        title: "Übersichtliche Immobilienpräsentation.",
        description:
          "Kauf-, Miet- und Eigentümerwege sind klar getrennt. Interessenten finden passende Objekte schneller.",
        bullets: [
          "Gefilterte Objektlisten",
          "Verständliche Navigation",
          "Schneller Überblick",
        ],
        image: {
          ...img(
            "/case-he.png",
            "Immobilienübersicht auf der Website von HE Immologis",
            1898,
            861,
          ),
          tall: true,
          objectPosition: "50% 88%",
        },
      },
      {
        id: "detail",
        title: "Klare Immobilien-Detailseiten.",
        description:
          "Jedes Objekt erhält eine strukturierte Darstellung mit den Informationen, die für die nächste Anfrage relevant sind.",
        bullets: [
          "Wichtige Eckdaten auf einen Blick",
          "Übersichtliche Inhalte",
          "Deutlicher Kontaktweg",
        ],
        variant: "immobilien-detail",
      },
      {
        id: "mobile-search",
        title: "Mobile Immobiliensuche.",
        description:
          "Die Website bleibt auf dem Smartphone übersichtlich – wichtig, wenn die Suche unterwegs startet.",
        bullets: ["Responsive Darstellung", "Lesbare Inhalte", "Schnelle Ladezeiten"],
        variant: "phones",
        devicePreview: device("he-immologis"),
      },
    ],
    highlight: {
      eyebrow: "Schnittstelle",
      title: "Immobilien einmal pflegen. Automatisch online präsentieren.",
      description:
        "Objektdaten werden aus onOffice übernommen und auf der Website dargestellt – der Pflegeaufwand bleibt im Maklersystem.",
      visual: "onoffice-sync",
    },
    resultTitle: "Professionell präsentiert, zentral gepflegt.",
    resultBullets: [
      { text: "Automatische Objektübernahme über onOffice", icon: "sync" },
      { text: "Übersichtliche Immobilienpräsentation", icon: "layout" },
      { text: "Vereinfachte Kontaktaufnahme", icon: "contact" },
    ],
  },
  "elektrotechnik-betrieb": {
    categoryLabel: "ELEKTROTECHNIK · HANDWERK",
    atAGlance: [
      { label: "Branche", value: "Elektrotechnik" },
      { label: "Standort", value: "Groß-Gerau" },
      { label: "Leistungsumfang", value: "Website-Relaunch" },
      { label: "Besonderheit", value: "Leistungs- und Karrierestruktur" },
    ],
    taskHeadline:
      "Kompetenz zeigen und Anfragen sowie Bewerbungen online erleichtern.",
    taskGoals: [
      "Leistungen für Industrie und Gewerbe verständlich strukturieren",
      "Seriösen, modernen ersten Eindruck schaffen",
      "Karriere- und Kontaktwege klar trennen",
    ],
    showcaseImage: img(
      "/case-etm.png",
      "Startseite der Unternehmenswebsite von Elektrotechnik Mager",
      1897,
      867,
    ),
    featureRows: [
      {
        id: "services",
        title: "Strukturierte Leistungsübersicht.",
        description:
          "Gewerbekunden erkennen auf einen Blick, welche Elektroleistungen Mager anbietet – ohne langes Suchen.",
        bullets: [
          "Eigene Leistungsseiten",
          "Klare Gliederung",
          "Technisch seriöser Auftritt",
        ],
        image: img(
          "/portfolio/desktop/mager.webp",
          "Leistungsbereich auf der Website von Elektrotechnik Mager",
          1920,
          1200,
        ),
      },
      {
        id: "career",
        title: "Karrierebereich und eigener Bewerbungsweg.",
        description:
          "Bewerbungen haben einen festen Platz auf der eigenen Karriereseite – getrennt von Kundenanfragen.",
        bullets: [
          "Eigener Karrierebereich",
          "Bewerbungsweg getrennt von Kundenanfragen",
          "Klare Ansprechpartner",
        ],
        image: {
          ...img(
            "/case-etm.png",
            "Karriere- und Unternehmensbereich Elektrotechnik Mager",
            1897,
            867,
          ),
          tall: true,
          objectPosition: "50% 78%",
        },
      },
      {
        id: "contact",
        title: "Mobile Kontaktaufnahme.",
        description:
          "Telefon, Formular und Kontaktseiten sind auch auf dem Smartphone gut erreichbar.",
        bullets: [
          "Klickbare Kontaktdaten",
          "Übersichtliche Formulare",
          "Responsive Darstellung",
        ],
        variant: "phones",
        devicePreview: device("elektrotechnik-betrieb"),
      },
    ],
    highlight: {
      eyebrow: "Karriere",
      title: "Auch die Mitarbeitersuche beginnt online.",
      description:
        "Bewerber finden den Karrierebereich ohne Umwege – parallel zu den Leistungsseiten und dem Kontaktformular für Kunden.",
      visual: "career-form",
    },
    resultTitle: "Leistungen, Anfragen und Bewerbungen getrennt.",
    resultBullets: [
      { text: "Eigene Seiten für Starkstrom, Schwachstrom und Modernisierung", icon: "layout" },
      { text: "Karrierebereich mit eigenem Bewerbungsweg", icon: "portfolio" },
      { text: "Kontaktformular für Kundenanfragen", icon: "contact" },
    ],
  },
  "tierhotel-rhein-main": {
    categoryLabel: "TIERBETREUUNG · RHEIN-MAIN",
    atAGlance: [
      { label: "Branche", value: "Tierbetreuung" },
      { label: "Standort", value: "Rhein-Main" },
      { label: "Leistungsumfang", value: "Website-Relaunch" },
      { label: "Besonderheit", value: "Vorher/Nachher-Relaunch" },
    ],
    taskHeadline:
      "Vom veralteten Auftritt zu einem vertrauenswürdigen Tierhotel online.",
    taskGoals: [
      "Leistungen und Ablauf verständlich erklären",
      "Vertrauen für die Betreuung von Hunden schaffen",
      "Anfragen und Reservierung erleichtern",
    ],
    showcaseImage: img(
      "/tierhotel-header.png",
      "Neue Startseite des Tierhotels Rhein-Main",
      1897,
      866,
    ),
    featureRows: [
      {
        id: "services",
        title: "Übersichtliche Darstellung der Tierunterkünfte.",
        description:
          "Besucher verstehen Angebot, Ablauf und Rahmenbedingungen, bevor sie anfragen.",
        bullets: [
          "Leistungen im Überblick",
          "Verständliche Texte",
          "Ruhige Gestaltung",
        ],
        image: img(
          "/case-tierhotel.png",
          "Zimmer- und Leistungsbereich auf der Website von Tierhotel Rhein-Main",
          1440,
          900,
        ),
      },
      {
        id: "structure",
        title: "Modernisierung des bestehenden Auftritts.",
        description:
          "Design, Struktur und Inhalte wurden neu aufgebaut – der Unterschied zum vorherigen Auftritt ist im Vergleich sichtbar.",
        bullets: [
          "Zeitgemäßes Erscheinungsbild",
          "Klarere Seitenstruktur",
          "Vertrauenswürdige Typografie",
        ],
        image: {
          ...img(
            "/referenzen/tierhotel-referenz-lang.webp",
            "Langformat-Ansicht der Website von Tierhotel Rhein-Main",
            1440,
            2912,
          ),
          tall: true,
          objectPosition: "50% 22%",
        },
      },
      {
        id: "booking",
        title: "Online-Reservierung und Anfragen.",
        description:
          "Der Weg zur Buchungsanfrage ist kürzer und nachvollziehbar als im vorherigen Auftritt.",
        bullets: [
          "Klare Handlungsaufforderungen",
          "Kontaktwege im Blick",
          "Mobile Nutzung",
        ],
        variant: "handwerker-form",
      },
    ],
    resultTitle: "Vertrauen schaffen, Anfragen erleichtern.",
    resultBullets: [
      { text: "Modernisierter, vertrauenswürdiger Auftritt", icon: "trust" },
      { text: "Übersichtliche Darstellung der Leistungen", icon: "layout" },
      { text: "Kürzere Wege zur Reservierungsanfrage", icon: "contact" },
    ],
    reviewProjectId: "tierhotel",
  },
  "baudienstleistungen-hofmann": {
    categoryLabel: "BAUDIENSTLEISTUNGEN · RHEIN-MAIN",
    atAGlance: [
      { label: "Branche", value: "Baudienstleistungen" },
      { label: "Standort", value: "Rhein-Main" },
      { label: "Leistungsumfang", value: "Webdesign & Entwicklung" },
      { label: "Besonderheit", value: "Leistungs- und Referenzstruktur" },
    ],
    taskHeadline:
      "Regionale Bauleistungen verständlich präsentieren und Anfragen erleichtern.",
    taskGoals: [
      "Leistungsangebot für private und gewerbliche Auftraggeber ordnen",
      "Abgeschlossene Projekte sichtbar machen",
      "Kontakt zu Aktuellem und Kranservice vereinfachen",
    ],
    showcaseImage: img(
      "/portfolio/desktop/hofmann.webp",
      "Startseite der Website von Baudienstleistungen Hofmann",
      1920,
      1200,
    ),
    featureRows: [
      {
        id: "services",
        title: "Eigene Seiten je Bauleistung.",
        description:
          "Rohbau und Beton, Umbau, Erdarbeiten, Sonderprojekte und der mobile Kranservice haben jeweils eine eigene Seite.",
        bullets: [
          "Eigene Leistungsseiten",
          "Verständliche Texte",
          "Regionale Ausrichtung",
        ],
        image: {
          ...img(
            "/case-hofmann.png",
            "Leistungsübersicht auf der Website von Baudienstleistungen Hofmann",
            1440,
            900,
          ),
          tall: true,
          objectPosition: "50% 22%",
        },
      },
      {
        id: "references",
        title: "Abgeschlossene Bauprojekte einzeln dokumentiert.",
        description:
          "Jedes vorgestellte Bauprojekt hat eine eigene Seite, damit Auftraggeber die umgesetzte Arbeit nachvollziehen können.",
        bullets: [
          "Eigene Projektseiten",
          "Seriöses Erscheinungsbild",
          "Klare Bildsprache",
        ],
        image: {
          ...img(
            "/case-hofmann.png",
            "Referenzdarstellung auf der Website von Baudienstleistungen Hofmann",
            1440,
            900,
          ),
          tall: true,
          objectPosition: "50% 72%",
        },
      },
      {
        id: "contact",
        title: "Aktuelles und Kranservice.",
        description:
          "Besucher finden Hinweise zu laufenden Themen und erreichen das Team direkt für Anfragen.",
        bullets: [
          "Deutliche Kontaktwege",
          "Mobile Optimierung",
          "Kurze Wege zur Anfrage",
        ],
        variant: "phones",
        devicePreview: device("baudienstleistungen-hofmann"),
      },
    ],
    resultTitle: "Leistungen und Projekte einzeln auffindbar.",
    resultBullets: [
      { text: "Eigene Seiten je Bauleistung, inklusive Kranservice", icon: "layout" },
      { text: "Einzelne Seiten zu abgeschlossenen Bauprojekten", icon: "portfolio" },
      { text: "Kurzer Weg zur Projektanfrage", icon: "contact" },
    ],
  },
  heinerfilm: {
    categoryLabel: "VIDEOPRODUKTION · RHEIN-MAIN",
    atAGlance: [
      { label: "Branche", value: "Videoproduktion" },
      { label: "Standort", value: "Darmstadt" },
      { label: "Leistungsumfang", value: "Webdesign & Entwicklung" },
      { label: "Besonderheit", value: "Filmisches Projektportfolio" },
    ],
    taskHeadline:
      "Filmprojekte professionell zeigen und Anfragen ohne Umwege ermöglichen.",
    taskGoals: [
      "Referenzen und Leistungen klar strukturieren",
      "Zum ruhigen, hochwertigen Erscheinungsbild passen",
      "Kontakt für neue Videoprojekte vereinfachen",
    ],
    showcaseImage: img(
      "/case-heinerfilm.png",
      "Startseite der Website von Heinerfilm",
      1440,
      900,
    ),
    featureRows: [
      {
        id: "showreel",
        title: "Visuelle Präsentation der Filmproduktionen.",
        description:
          "Bilder und Projekte stehen im Mittelpunkt – passend zur kreativen Arbeit von Heinerfilm.",
        bullets: [
          "Großzügige Bildflächen",
          "Ruhige Typografie",
          "Hochwertiger Gesamteindruck",
        ],
        image: img(
          "/portfolio/desktop/heinerfilm.webp",
          "Projektpräsentation auf der Website von Heinerfilm",
          1920,
          1200,
        ),
      },
      {
        id: "portfolio",
        title: "Projektportfolio.",
        description:
          "Ausgewählte Arbeiten machen Qualität und Bandbreite der Videoproduktion direkt erfahrbar.",
        bullets: [
          "Übersichtliche Referenzen",
          "Klare Kategorien",
          "Schneller Überblick",
        ],
        image: {
          ...img(
            "/referenzen/heinerfilm-referenz-lang.webp",
            "Portfolio-Bereich auf der Website von Heinerfilm",
            1440,
            2912,
          ),
          tall: true,
          objectPosition: "50% 38%",
        },
      },
      {
        id: "contact",
        title: "Kontaktmöglichkeiten.",
        description:
          "Interessenten für Videoprojekte erreichen Heinerfilm ohne lange Umwege.",
        bullets: [
          "Deutliche CTAs",
          "Formular und Direktkontakt",
          "Mobile Nutzung",
        ],
        variant: "phones",
        devicePreview: device("heinerfilm"),
      },
    ],
    resultTitle: "Filmarbeit sichtbar, Anfragen einfacher.",
    resultBullets: [
      { text: "Starke visuelle Projektpräsentation", icon: "portfolio" },
      { text: "Übersichtliches Portfolio", icon: "layout" },
      { text: "Klare Kontaktwege", icon: "contact" },
    ],
    reviewProjectId: "heinerfilm",
  },
  "da-sound": {
    categoryLabel: "EVENTTECHNIK · VERLEIH",
    atAGlance: [
      { label: "Branche", value: "Eventtechnik" },
      { label: "Leistungsumfang", value: "Webdesign & Entwicklung" },
      { label: "Besonderheit", value: "Verleih & Anfrage" },
    ],
    taskHeadline:
      "Veranstaltungstechnik verständlich erklären und Anfragen erleichtern.",
    taskGoals: [
      "Verleihangebot und Leistungen übersichtlich darstellen",
      "Anfragen für Events strukturieren",
      "Mobile Nutzung für kurzfristige Rückfragen",
    ],
    showcaseImage: img(
      "/portfolio/desktop/da-sound.webp",
      "Startseite der Website von Da-Sound",
      1920,
      1200,
    ),
    featureRows: [
      {
        id: "products",
        title: "Produktdarstellung.",
        description:
          "PA-Technik und Zubehör sind so aufbereitet, dass Veranstalter das passende Equipment finden.",
        bullets: [
          "Übersichtliche Kategorien",
          "Verständliche Beschreibungen",
          "Klare Struktur",
        ],
        image: {
          ...img(
            "/referenzen/da-sound-referenz-lang.webp",
            "Produktübersicht auf der Website von Da-Sound",
            1440,
            2912,
          ),
          tall: true,
          objectPosition: "50% 14%",
        },
      },
      {
        id: "rental",
        title: "Veranstaltungstechnik und Vermietung.",
        description:
          "Leistungen rund um Aufbau, Betreuung und Verleih werden auf den Punkt gebracht.",
        bullets: [
          "Leistungsseiten",
          "Regionale Ausrichtung",
          "Seriöser Auftritt",
        ],
        image: {
          ...img(
            "/referenzen/da-sound-referenz-lang.webp",
            "Leistungsbereich auf der Website von Da-Sound",
            1440,
            2912,
          ),
          tall: true,
          objectPosition: "50% 42%",
        },
      },
      {
        id: "inquiry",
        title: "Bestehende Anfrage- und Shopfunktionen.",
        description:
          "Bewährte Wege für Anfragen und Bestellungen bleiben erreichbar – technisch eingebunden in den neuen Auftritt.",
        bullets: [
          "Anfrageformulare",
          "Shop-Bereich beibehalten",
          "Mobile Bedienung",
        ],
        image: img(
          "/portfolio/da-sound-kontakt.png",
          "Kontaktbereich auf der Website von Da-Sound",
          1440,
          900,
        ),
      },
    ],
    resultTitle: "Verleihangebot verständlich erklärt.",
    resultBullets: [
      { text: "Übersichtliche Produktdarstellung", icon: "products" },
      { text: "Klare Leistungs- und Kontaktwege", icon: "contact" },
      { text: "Mobile Optimierung", icon: "mobile" },
    ],
    reviewProjectId: "da-sound",
  },
};

export function getPortfolioCaseStudy(
  project: PortfolioProject,
): PortfolioCaseStudy {
  const custom = caseBySlug[project.slug];
  if (custom) return custom;

  return {
    categoryLabel: project.location
      ? `${project.industry.toUpperCase()} · ${project.location.toUpperCase()}`
      : project.industry.toUpperCase(),
    atAGlance: [
      { label: "Branche", value: project.industry },
      project.location
        ? { label: "Standort", value: project.location }
        : null,
      {
        label: "Leistungsumfang",
        value: project.serviceLabel ?? project.service,
      },
      project.specialty
        ? { label: "Besonderheit", value: project.specialty }
        : null,
    ].filter((x): x is { label: string; value: string } => Boolean(x)),
    taskHeadline:
      project.situationHeadline ?? "Was sollte sich verändern?",
    taskGoals: project.steps?.slice(0, 3).map((s) => s.text) ?? [project.goal],
    showcaseImage: project.image,
    featureRows: project.features.slice(0, 4).map((f, i) => ({
      id: `feature-${i}`,
      title: f.title,
      description: f.text,
      bullets: [] as const,
      image: project.image,
    })),
    resultTitle: project.resultSectionHeadline ?? "Das Projekt im Überblick.",
    resultBullets: [project.result, project.teaserResult]
      .filter(Boolean)
      .slice(0, 3)
      .map((text, i) => ({
        text,
        icon: (["layout", "contact", "trust"] as const)[i] ?? "layout",
      })),
  };
}