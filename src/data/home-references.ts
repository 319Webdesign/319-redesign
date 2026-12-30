import type { GoogleReview } from "@/lib/google-reviews";

export type HomeReferenceProjectId = "tierhotel" | "heinerfilm" | "da-sound";

export type HomeReferenceProjectConfig = {
  id: HomeReferenceProjectId;
  order: number;
  name: string;
  backgroundColor: string;
  logoSrc?: string;
  websiteUrl: string;
  portfolioHref?: string;
  screenshot: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  /** Eindeutige Zuordnung zur Places-Bewertung – nicht nach API-Reihenfolge. */
  reviewMatch: {
    authorName: string;
    textIncludes?: string;
  };
};

export const homeReferenceProjects: readonly HomeReferenceProjectConfig[] = [
  {
    id: "tierhotel",
    order: 1,
    name: "Tierhotel Rhein-Main",
    backgroundColor: "#780D2D",
    logoSrc: "/kunden-logo/tierhotel.png",
    websiteUrl: "https://tierhotel-rhein-main.de",
    portfolioHref: "/portfolio/tierhotel-rhein-main",
    screenshot: {
      src: "/referenzen/tierhotel-referenz-lang.webp",
      width: 1440,
      height: 3073,
      alt: "Website-Vorschau Tierhotel Rhein-Main",
    },
    reviewMatch: {
      authorName: "Barbara Mosch-Schloesser",
      textIncludes: "Tierhotel Rhein-Main",
    },
  },
  {
    id: "heinerfilm",
    order: 2,
    name: "Heinerfilm",
    backgroundColor: "#171717",
    logoSrc: "/kunden-logo/heinerfilm.png",
    websiteUrl: "https://www.heinerfilm.de",
    portfolioHref: "/portfolio/heinerfilm",
    screenshot: {
      src: "/referenzen/heinerfilm-referenz-lang.webp",
      width: 1440,
      height: 2772,
      alt: "Website-Vorschau Heinerfilm",
    },
    reviewMatch: {
      authorName: "Tim Pfeifer",
    },
  },
  {
    id: "da-sound",
    order: 3,
    name: "Da-Sound",
    backgroundColor: "#102D4C",
    logoSrc: "/kunden-logo/da-sound.svg",
    websiteUrl: "https://www.da-sound.de",
    portfolioHref: "/portfolio/da-sound",
    screenshot: {
      src: "/referenzen/da-sound-referenz-lang.webp",
      width: 1440,
      height: 2912,
      alt: "Website-Vorschau Da-Sound",
    },
    reviewMatch: {
      authorName: "da-sound PA-Verleih",
    },
  },
] as const;

export type HomeReferenceSlide = HomeReferenceProjectConfig & {
  review: GoogleReview;
};

export function resolveHomeReferenceSlides(
  reviews: GoogleReview[],
): { slides: HomeReferenceSlide[]; missing: HomeReferenceProjectId[] } {
  const slides: HomeReferenceSlide[] = [];
  const missing: HomeReferenceProjectId[] = [];

  for (const project of [...homeReferenceProjects].sort((a, b) => a.order - b.order)) {
    const review = reviews.find((entry) => {
      if (entry.author_name !== project.reviewMatch.authorName) return false;
      if (project.reviewMatch.textIncludes) {
        return entry.text?.includes(project.reviewMatch.textIncludes);
      }
      return Boolean(entry.text?.trim());
    });

    if (!review?.text?.trim()) {
      missing.push(project.id);
      continue;
    }

    slides.push({ ...project, review });
  }

  return { slides, missing };
}