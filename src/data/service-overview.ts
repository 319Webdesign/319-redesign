import { corporateDesignPackages } from "@/data/corporate-design-page";
import { contactQuelleOnly } from "@/lib/build-contact-url";
import {
  digitalSolutionPricing,
  googleProfilPackages,
  maintenancePackages,
  seoPackages,
  seoPriceLabel,
  websitePackages,
} from "@/data/offers";

export const leistungenOverviewMeta = {
  title: "Leistungen für Webdesign, SEO und Betreuung",
  description:
    "Leistungen von 319Webdesign: Webdesign, Corporate Design, Digitale Lösungen, SEO, Website-Betreuung, Website Relaunch, gezielte Verbesserung bestehender Websites, Homepage für Handwerker und Google Unternehmensprofil.",
  canonical: "/leistungen",
} as const;

export const leistungenPageHero = {
  eyebrow: "LEISTUNGEN",
  title: "Digitale Lösungen für Ihr Unternehmen.",
  titleLines: ["Digitale Lösungen", "für Ihr Unternehmen."] as const,
  lead: "Von der professionellen Website über lokale Suchmaschinenoptimierung bis zur individuellen Webanwendung – ich unterstütze Sie persönlich bei Ihrem nächsten digitalen Projekt.",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactQuelleOnly("leistungen"),
  secondaryCta: "Leistungen entdecken",
  secondaryHref: "#leistungen",
} as const;

export const leistungenHeroCopyClassName =
  "mx-auto w-full max-w-none text-center lg:mx-0 lg:max-w-[38rem] lg:min-w-0 lg:shrink-0 lg:pr-6 lg:text-left xl:max-w-[40rem] xl:pr-8";

export const leistungenHeroTitleClassName =
  "!text-wrap max-w-none lg:text-[clamp(2rem,2.8vw,3.25rem)] !leading-[1.1]";

export const leistungenHeroLeadClassName =
  "mx-auto max-w-[32rem] lg:mx-0 lg:max-w-[34rem] lg:text-pretty";

export const leistungenHeroSectionClassName = "overflow-visible";

export type ServiceOverviewCategoryId =
  | "webdesign"
  | "sichtbarkeit"
  | "design-betreuung";

export type ServiceOverviewVisual =
  | "webdesign-devices"
  | "landingpage-preview"
  | "relaunch-before-after"
  | "digitale-dashboard"
  | "seo-dashboard"
  | "gbp-profile"
  | "seo-checklist"
  | "corporate-brandboard"
  | "betreuung-report";

export type ServiceOverviewItem = {
  id: string;
  category: ServiceOverviewCategoryId;
  title: string;
  description: string;
  priceLines: readonly string[];
  href: string;
  linkLabel: string;
  visual: ServiceOverviewVisual;
};

const landingpagePkg = websitePackages.find((p) => p.id === "landingpage")!;
const firmenwebsitePkg = websitePackages.find((p) => p.id === "firmenwebsite")!;
const seoStartPkg = seoPackages.find((p) => p.id === "seo-start")!;
const seoBasisPkg = seoPackages.find((p) => p.id === "seo-basis")!;
const logoPkg = corporateDesignPackages.find((p) => p.id === "logo")!;
const corporatePkg = corporateDesignPackages.find(
  (p) => p.id === "corporate-design",
)!;
const digitaleEntry = digitalSolutionPricing[0]!;

function normalizeEuro(label: string) {
  return label.replace(/\u00a0/g, " ");
}

export const serviceOverviewNav = [
  {
    id: "webdesign",
    label: "Webdesign & Entwicklung",
    href: "#leistungen",
  },
  {
    id: "sichtbarkeit",
    label: "Sichtbarkeit & SEO",
    href: "#sichtbarkeit",
  },
  {
    id: "design-betreuung",
    label: "Design & Betreuung",
    href: "#design-betreuung",
  },
] as const;

export const serviceOverviewCategories = [
  {
    id: "webdesign" as const,
    sectionId: "leistungen",
    eyebrow: "01 / WEBDESIGN & ENTWICKLUNG",
    title: "Websites und Anwendungen, die zu Ihnen passen.",
    muted: false,
    gridClassName:
      "grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:gap-7",
    containerClassName: "max-w-7xl",
  },
  {
    id: "sichtbarkeit" as const,
    sectionId: "sichtbarkeit",
    eyebrow: "02 / SICHTBARKEIT & SEO",
    title: "Damit Ihre Kunden Sie finden.",
    muted: true,
    gridClassName:
      "grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-7",
    containerClassName: "max-w-6xl",
  },
  {
    id: "design-betreuung" as const,
    sectionId: "design-betreuung",
    eyebrow: "03 / DESIGN & BETREUUNG",
    title: "Ein starker Auftritt. Langfristig betreut.",
    muted: false,
    gridClassName:
      "grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 xl:gap-8",
    containerClassName: "max-w-6xl",
  },
] as const;

export const serviceOverviewItems: readonly ServiceOverviewItem[] = [
  {
    id: "webdesign",
    category: "webdesign",
    title: "Website erstellen lassen",
    description:
      "Individuelle Websites für Unternehmen, die ihre Leistungen professionell präsentieren und neue Kunden erreichen möchten.",
    priceLines: [
      `Landingpage ${normalizeEuro(landingpagePkg.priceLabel)}`,
      `Firmenwebsite ${normalizeEuro(firmenwebsitePkg.priceLabel)}`,
    ],
    href: "/webdesign",
    linkLabel: "Webdesign entdecken",
    visual: "webdesign-devices",
  },
  {
    id: "landingpage",
    category: "webdesign",
    title: "Landingpage",
    description:
      "Eine kompakte Website für einzelne Angebote, Dienstleistungen oder den Start in die Selbstständigkeit.",
    priceLines: [normalizeEuro(landingpagePkg.priceLabel)],
    href: "/landingpage-erstellen-lassen",
    linkLabel: "Landingpage entdecken",
    visual: "landingpage-preview",
  },
  {
    id: "website-relaunch",
    category: "webdesign",
    title: "Website-Relaunch",
    description:
      "Modernisieren Sie Ihre bestehende Website mit einem zeitgemäßen Design und einer verbesserten technischen Grundlage.",
    priceLines: [`Firmenwebsite ${normalizeEuro(firmenwebsitePkg.priceLabel)}`],
    href: "/website-relaunch",
    linkLabel: "Website modernisieren",
    visual: "relaunch-before-after",
  },
  {
    id: "digitale-loesungen",
    category: "webdesign",
    title: "Digitale Lösungen",
    description:
      "Individuelle Formulare, Automatisierungen und Webanwendungen für effizientere Arbeitsabläufe.",
    priceLines: [normalizeEuro(digitaleEntry.priceLabel)],
    href: "/digitale-loesungen",
    linkLabel: "Digitale Lösungen entdecken",
    visual: "digitale-dashboard",
  },
  {
    id: "lokale-seo",
    category: "sichtbarkeit",
    title: "Lokale SEO",
    description:
      "Verbessern Sie die regionale Auffindbarkeit Ihrer Website und erreichen Sie Menschen, die nach Ihren Leistungen suchen.",
    priceLines: [
      `Einmalige Optimierung ${normalizeEuro(seoStartPkg.priceLabel)}`,
      `Laufende Betreuung ab ${normalizeEuro(seoBasisPkg.priceLabel).replace(" / Monat", "/Monat")}`,
    ],
    href: "/lokale-seo",
    linkLabel: "Lokale SEO entdecken",
    visual: "seo-dashboard",
  },
  {
    id: "google-unternehmensprofil",
    category: "sichtbarkeit",
    title: "Google Unternehmensprofil",
    description:
      "Präsentieren Sie Ihren Betrieb professionell in der Google-Suche und auf Google Maps.",
    priceLines: [
      `Einrichtung ${googleProfilPackages.setup.priceLabel}`,
      `Laufende Pflege ${googleProfilPackages.care.priceLabel}/Monat`,
    ],
    href: "/leistungen/google-unternehmensprofil",
    linkLabel: "Google-Profil optimieren",
    visual: "gbp-profile",
  },
  {
    id: "website-optimierung",
    category: "sichtbarkeit",
    title: "Website-Optimierung",
    description:
      "Verbessern Sie gezielt eine bestehende Leistungsseite, ihre Inhalte und die Nutzerführung.",
    priceLines: [`${normalizeEuro(seoPriceLabel)} einmalig`],
    href: "/website-optimierung",
    linkLabel: "Website optimieren",
    visual: "seo-checklist",
  },
  {
    id: "corporate-design",
    category: "design-betreuung",
    title: "Corporate Design",
    description:
      "Vom individuellen Logo bis zum vollständigen Erscheinungsbild für Ihr Unternehmen.",
    priceLines: [
      `Logoentwicklung ${logoPkg.priceLabel}`,
      `Corporate Design ${corporatePkg.priceLabel}`,
    ],
    href: "/corporate-design",
    linkLabel: "Corporate Design entdecken",
    visual: "corporate-brandboard",
  },
  {
    id: "website-betreuung",
    category: "design-betreuung",
    title: "Website-Betreuung & Wartung",
    description:
      "Persönliche Unterstützung, regelmäßige technische Kontrollen und unkomplizierte Inhaltsänderungen.",
    priceLines: [
      `ab ${normalizeEuro(maintenancePackages.business.priceLabel).replace(" / Monat", "")}/Monat`,
    ],
    href: "/betreuung",
    linkLabel: "Betreuungspakete ansehen",
    visual: "betreuung-report",
  },
] as const;

export const leistungenBranchRegion = {
  title: "Passend zu Ihrer Branche und Ihrer Region.",
  columns: [
    {
      title: "Webdesign für Ihre Branche",
      links: [
        { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
        {
          label: "Webdesign für Immobilienmakler",
          href: "/immobilienmakler-webdesign",
        },
      ],
    },
    {
      title: "Persönlich in Ihrer Region",
      links: [
        { label: "Webdesign Darmstadt", href: "/webdesign/darmstadt" },
        { label: "SEO Darmstadt", href: "/seo-darmstadt" },
      ],
    },
  ],
} as const;

export const leistungenAdvisory = {
  eyebrow: "PERSÖNLICHE BERATUNG",
  title: "Welche Lösung passt zu Ihrem Vorhaben?",
  lead: "Sie müssen noch nicht genau wissen, welche Leistung Sie benötigen. Erzählen Sie mir von Ihrem Vorhaben und wir finden gemeinsam eine passende Lösung.",
  benefits: [
    "Kostenloses Erstgespräch",
    "Persönlicher Ansprechpartner",
    "Transparentes Angebot",
  ] as const,
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactQuelleOnly("leistungen"),
  image: {
    src: "/maik.webp",
    alt: "Maik Schmidt, Gründer von 319Webdesign",
  },
} as const;

export function itemsForCategory(category: ServiceOverviewCategoryId) {
  return serviceOverviewItems.filter((item) => item.category === category);
}