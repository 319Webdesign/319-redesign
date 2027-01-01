import type { HomeReferenceProjectId } from "@/data/home-references";
import {
  getListedPortfolioProjects,
  type PortfolioProject,
} from "@/data/projects";

export type PortfolioPreviewAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PortfolioOverviewDeliverable = {
  slug: string;
  categoryLabel: string;
  name: string;
  description: string;
  deliverables: readonly [string, string, string];
  detailHref?: string;
  liveUrl?: string;
  desktop: PortfolioPreviewAsset;
  mobile?: PortfolioPreviewAsset;
  reviewProjectId?: HomeReferenceProjectId;
  metric?: {
    value: string;
    label: string;
    note?: string;
  };
};

/** Anzeigereihenfolge – Branchen abwechselnd, visuell starkes Projekt zuerst. */
export const portfolioOverviewOrder = [
  "he-immologis",
  "elektrotechnik-betrieb",
  "tierhotel-rhein-main",
  "baudienstleistungen-hofmann",
  "heinerfilm",
  "da-sound",
] as const;

const portfolioDesktop = (
  file: string,
  alt: string,
  width = 1920,
  height = 1200,
): PortfolioPreviewAsset => ({
  src: `/portfolio/desktop/${file}`,
  alt,
  width,
  height,
});

const portfolioMobile = (
  file: string,
  alt: string,
  width = 780,
  height = 1688,
): PortfolioPreviewAsset => ({
  src: `/portfolio/mobile/${file}`,
  alt,
  width,
  height,
});

const previewBySlug: Record<
  string,
  { desktop: PortfolioPreviewAsset; mobile?: PortfolioPreviewAsset }
> = {
  "he-immologis": {
    desktop: portfolioDesktop(
      "he-immologis.webp",
      "Desktop-Vorschau der Website von HE Immologis",
    ),
    mobile: portfolioMobile(
      "he-immologis.webp",
      "Mobile Vorschau der Website von HE Immologis",
    ),
  },
  "elektrotechnik-betrieb": {
    desktop: portfolioDesktop(
      "mager.webp",
      "Desktop-Vorschau der Website von Elektrotechnik Mager",
    ),
    mobile: portfolioMobile(
      "mager.webp",
      "Mobile Vorschau der Website von Elektrotechnik Mager",
    ),
  },
  "tierhotel-rhein-main": {
    desktop: portfolioDesktop(
      "tierhotel.webp",
      "Desktop-Vorschau der Website von Tierhotel Rhein-Main",
    ),
    mobile: portfolioMobile(
      "tierhotel.webp",
      "Mobile Vorschau der Website von Tierhotel Rhein-Main",
      492,
      871,
    ),
  },
  "baudienstleistungen-hofmann": {
    desktop: portfolioDesktop(
      "hofmann.webp",
      "Desktop-Vorschau der Website von Baudienstleistungen Hofmann",
    ),
    mobile: portfolioMobile(
      "hofmann.webp",
      "Mobile Vorschau der Website von Baudienstleistungen Hofmann",
    ),
  },
  heinerfilm: {
    desktop: portfolioDesktop(
      "heinerfilm.webp",
      "Desktop-Vorschau der Website von Heinerfilm",
    ),
    mobile: portfolioMobile(
      "heinerfilm.webp",
      "Mobile Vorschau der Website von Heinerfilm",
    ),
  },
  "da-sound": {
    desktop: portfolioDesktop(
      "da-sound.webp",
      "Desktop-Vorschau der Website von Da-Sound",
    ),
    mobile: portfolioMobile(
      "da-sound.webp",
      "Mobile Vorschau der Website von Da-Sound",
    ),
  },
};

const copyBySlug: Record<
  string,
  Pick<
    PortfolioOverviewDeliverable,
    "categoryLabel" | "description" | "deliverables" | "metric"
  >
> = {
  "he-immologis": {
    categoryLabel: "IMMOBILIEN · WEINHEIM",
    description:
      "HE Immologis vermittelt Immobilien in der Metropolregion Rhein-Neckar. Die neue Website soll Vertrauen schaffen, Objekte übersichtlich präsentieren und die Pflege über onOffice vereinfachen.",
    deliverables: [
      "Individuelles Webdesign mit klarer Objektpräsentation",
      "Direkte onOffice-Anbindung für aktuelle Immobilien",
      "Responsive Umsetzung mit SEO-Grundlagen",
    ],
    metric: {
      value: "onOffice",
      label: "Immobilien-Anbindung",
      note: "Zentrale Pflege, automatische Darstellung auf der Website",
    },
  },
  "elektrotechnik-betrieb": {
    categoryLabel: "ELEKTROTECHNIK · HANDWERK",
    description:
      "Elektrotechnik Mager aus Groß-Gerau zeigt Starkstrom, Schwachstrom sowie Modernisierung und Wartung auf eigenen Leistungsseiten. Kundenanfragen laufen über ein Kontaktformular, Bewerbungen über einen eigenen Karrierebereich.",
    deliverables: [
      "Eigene Leistungsseiten für Starkstrom, Schwachstrom und Modernisierung",
      "Karrierebereich mit eigenem Bewerbungsweg",
      "Kontaktformular für Kundenanfragen",
    ],
  },
  "tierhotel-rhein-main": {
    categoryLabel: "TIERBETREUUNG · RHEIN-MAIN",
    description:
      "Das Tierhotel Rhein-Main betreut Hunde regionale mit hohem Vertrauensbedarf. Der veraltete Auftritt wurde zu einer klaren, modernen Website mit verständlichen Leistungen und Anfragewegen weiterentwickelt.",
    deliverables: [
      "Kompletter Relaunch mit vertrauenswürdigem Design",
      "Klare Darstellung von Leistungen und Ablauf",
      "Optimierte Kontakt- und Anfragemöglichkeiten",
    ],
  },
  "baudienstleistungen-hofmann": {
    categoryLabel: "BAUDIENSTLEISTUNGEN · RHEIN-MAIN",
    description:
      "Baudienstleistungen Hofmann aus Reinheim hat eigene Seiten für Rohbau und Beton, Umbau, Erdarbeiten, Sonderprojekte und den mobilen Kranservice. Abgeschlossene Bauprojekte sind einzeln dokumentiert.",
    deliverables: [
      "Eigene Seiten je Bauleistung, inklusive Kranservice",
      "Einzelne Projektseiten zu abgeschlossenen Arbeiten",
      "Kurzer Weg zur Projektanfrage",
    ],
  },
  heinerfilm: {
    categoryLabel: "VIDEOPRODUKTION · RHEIN-MAIN",
    description:
      "Heinerfilm produziert professionelle Videos für Unternehmen und Veranstaltungen. Die Website präsentiert Projekte ruhig und hochwertig – passend zur kreativen Arbeit des Betriebs.",
    deliverables: [
      "Individuelles Design für Film- und Videoproduktion",
      "Strukturierte Projekt- und Leistungsdarstellung",
      "Klare Kontaktwege für neue Aufträge",
    ],
  },
  "da-sound": {
    categoryLabel: "EVENTTECHNIK · VERLEIH",
    description:
      "Da-Sound vermietet PA-Technik und unterstützt Veranstalter bei Events. Die Website erklärt das Angebot verständlich und erleichtert Anfragen für Technik und Service.",
    deliverables: [
      "Übersichtliche Darstellung des Verleihangebots",
      "Verständliche Leistungs- und Kontaktwege",
      "Mobile Optimierung für Anfragen unterwegs",
    ],
  },
};

function formatCategory(project: PortfolioProject): string {
  const industry = project.industry.toUpperCase();
  const location = project.location?.toUpperCase();
  return location ? `${industry} · ${location}` : industry;
}

function buildFromProject(project: PortfolioProject): PortfolioOverviewDeliverable | null {
  const preview = previewBySlug[project.slug];
  const copy = copyBySlug[project.slug];
  if (!preview || !copy) return null;

  let reviewProjectId: HomeReferenceProjectId | undefined;
  if (project.slug === "tierhotel-rhein-main") reviewProjectId = "tierhotel";
  if (project.slug === "heinerfilm") reviewProjectId = "heinerfilm";
  if (project.slug === "da-sound") reviewProjectId = "da-sound";

  return {
    slug: project.slug,
    categoryLabel: copy.categoryLabel ?? formatCategory(project),
    name: project.shortTitle,
    description: copy.description,
    deliverables: copy.deliverables,
    detailHref: project.href,
    liveUrl: project.liveUrl,
    desktop: preview.desktop,
    mobile: preview.mobile,
    reviewProjectId,
    metric: copy.metric,
  };
}

export function getPortfolioOverviewItems(): PortfolioOverviewDeliverable[] {
  const projects = getListedPortfolioProjects();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));

  const items: PortfolioOverviewDeliverable[] = [];

  for (const slug of portfolioOverviewOrder) {
    const project = bySlug.get(slug);
    if (!project) continue;
    const item = buildFromProject(project);
    if (!item) continue;
    if (slug === "da-sound") {
      items.push({ ...item, reviewProjectId: "da-sound" });
    } else {
      items.push(item);
    }
  }

  return items;
}

export const portfolioPageContact = {
  title: "Wie könnte Ihre neue Website aussehen?",
  lead: "Lassen Sie uns gemeinsam herausfinden, wie wir Ihr Unternehmen online überzeugend präsentieren.",
  primaryLabel: "Kostenloses Erstgespräch",
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Kostenlos und unverbindlich.",
} as const;