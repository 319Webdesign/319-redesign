import { getProjectBySlug } from "@/data/projects";

export const webdesignMeta = {
  title: "Professionelles Webdesign für Unternehmen",
  description:
    "Individuelle Websites für Unternehmen: modernes Webdesign, SEO-Grundlagen, schnelle Ladezeiten und persönliche Betreuung. Jetzt Projekt unverbindlich besprechen.",
  ogTitle: "Professionelles Webdesign für Unternehmen | 319Webdesign",
  ogDescription:
    "Individuelle Websites für Unternehmen: modernes Webdesign, SEO-Grundlagen, schnelle Ladezeiten und persönliche Betreuung.",
  canonical: "/webdesign",
} as const;

export const webdesignHero = {
  eyebrow: "Webdesign",
  headline: "Webdesign für Handwerk und regionale Unternehmen",
  lead: "Ich erstelle neue Websites und überarbeite bestehende Auftritte für Handwerksbetriebe und regionale Unternehmen.",
  primaryCta: "Pakete ansehen",
  primaryHref: "#pakete",
} as const;

export const webdesignPackagesSection = {
  title: "Drei Pakete im Vergleich",
  lead: "Die Tabelle zeigt, was bei welchem Preis enthalten ist. So lassen sich Umfang und Leistungen direkt gegenüberstellen.",
} as const;

export {
  websitePackageComparison as webdesignPackageComparison,
  websitePackageNotes as webdesignPackageNotes,
  type WebsitePackageCell as WebdesignPackageCell,
} from "@/data/offers";

const featuredProjects = [
  {
    slug: "elektrotechnik-betrieb",
    result:
      "Neuer Unternehmensauftritt mit klarer Leistungsstruktur, Karrierebereich und kurzem Weg zur Anfrage.",
  },
  {
    slug: "he-immologis",
    result:
      "Moderner Immobilienauftritt mit direkter onOffice-Anbindung, damit Objekte ohne doppelte Pflege erscheinen.",
  },
] as const;

export function getWebdesignProjects() {
  return featuredProjects
    .map((item) => {
      const project = getProjectBySlug(item.slug);
      if (!project) return null;
      return {
        title: project.shortTitle,
        industry: project.industry,
        result: item.result,
        href: project.href,
        image: project.image,
      };
    })
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
}

export const webdesignProjectsSection = {
  title: "Zwei umgesetzte Projekte",
  lead: "Echte Websites für regionale Betriebe, jeweils mit dem, was für den Auftritt umgesetzt wurde.",
  ctaLabel: "Alle Projekte ansehen",
  ctaHref: "/portfolio",
} as const;

export const webdesignProcess = {
  title: "Ablauf in drei Schritten",
  lead: "Du weißt jederzeit, wo dein Projekt steht.",
  steps: [
    {
      title: "Anfrage",
      description:
        "Du schreibst kurz dein Vorhaben. Bei einem Relaunch reicht zusätzlich der Link zur bestehenden Website.",
    },
    {
      title: "Abstimmung",
      description:
        "Wir klären Umfang, Inhalte und das passende Paket. Danach erhältst du ein klares Angebot.",
    },
    {
      title: "Umsetzung und Veröffentlichung",
      description:
        "Ich gestalte und baue die Website, stimme die Korrekturrunde ab und veröffentliche die fertige Seite.",
    },
  ],
} as const;

export const webdesignFaq = [
  {
    question: "Wie lange dauert die Erstellung einer Website?",
    answer:
      "Die meisten Projekte benötigen zwischen 3 und 8 Wochen. Kleinere Websites sind häufig in 3 bis 5 Wochen fertig, größere je nach Umfang in etwa 5 bis 8 Wochen. Die Dauer hängt auch davon ab, wann Inhalte und Freigaben vorliegen.",
  },
  {
    question: "Welche Inhalte brauche ich für den Start?",
    answer:
      "Du lieferst deine Unternehmensinfos, dein Logo und vorhandene Bilder. Ich übernehme Texte auf Basis deiner Angaben, das Design und die Umsetzung.",
  },
  {
    question: "Kann ich meine Website später selbst bearbeiten?",
    answer:
      "Bei WordPress-Websites können Inhalte auf Wunsch selbst gepflegt werden. Dafür kann eine persönliche Einweisung erfolgen. Ein selbst pflegbarer Projektbereich ist bei der Business-Website nach Vereinbarung möglich.",
  },
  {
    question: "Ist SEO enthalten?",
    answer:
      "Grundlegende technische und OnPage-SEO-Maßnahmen gehören zur Erstellung: saubere Struktur, Überschriften, Meta-Daten, interne Verlinkung und mobile Darstellung. Weiterführende Suchmaschinenoptimierung ist eine separate Leistung.",
    links: [
      {
        label: "Lokale Suchmaschinenoptimierung",
        href: "/lokale-seo",
      },
      {
        label: "Bestehende Leistungsseite überarbeiten",
        href: "/website-optimierung",
      },
    ],
  },
  {
    question: "Kann meine bestehende Website überarbeitet werden?",
    answer:
      "Ja. Die Website-Pakete gelten auch als Einstieg für einen Relaunch. Ich prüfe vorhandene Inhalte, Seitenadressen und Funktionen. Zusätzliche Migration, viele Weiterleitungen oder der Nachbau von Funktionen kalkuliere ich nach Sichtung. Schick in der Anfrage bitte den Link zur bestehenden Seite.",
    links: [
      {
        label: "Website-Relaunch ansehen",
        href: "/website-relaunch",
      },
    ],
  },
  {
    question: "Was ist mit Hosting und Wartung?",
    answer:
      "Hosting und laufende Wartung sind nicht im Paketpreis enthalten und werden separat angeboten. Die Betreuung bleibt optional.",
    links: [
      {
        label: "Mehr über Wartung und Betreuung",
        href: "/betreuung",
      },
    ],
  },
] as const;

export const webdesignRelated = {
  title: "Passende Seiten",
  items: [
    {
      label: "Webdesign für Handwerker",
      href: "/webdesign-handwerker",
    },
    {
      label: "Webdesign für Immobilienmakler",
      href: "/immobilienmakler-webdesign",
    },
    {
      label: "Webdesign in Darmstadt",
      href: "/webdesign/darmstadt",
    },
    {
      label: "Website-Relaunch",
      href: "/website-relaunch",
    },
    {
      label: "Corporate Design",
      href: "/corporate-design",
    },
  ],
} as const;

export const webdesignClosing = {
  title: "Schreib mir zu deinem Website-Projekt",
  lead: "Nenne kurz das gewünschte Paket oder den Umfang. Wenn schon eine Website existiert, schick bitte den Link mit.",
} as const;
