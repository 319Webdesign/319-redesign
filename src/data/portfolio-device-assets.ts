import type { PortfolioPreviewAsset } from "@/data/portfolio-overview";

const desktop = (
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

const mobile = (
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

const deviceBySlug: Record<
  string,
  { desktop: PortfolioPreviewAsset; mobile?: PortfolioPreviewAsset }
> = {
  "he-immologis": {
    desktop: desktop(
      "he-immologis.webp",
      "Desktop-Vorschau der Website von HE Immologis",
    ),
    mobile: mobile(
      "he-immologis.webp",
      "Mobile Vorschau der Website von HE Immologis",
    ),
  },
  "elektrotechnik-betrieb": {
    desktop: desktop(
      "mager.webp",
      "Desktop-Vorschau der Website von Elektrotechnik Mager",
    ),
    mobile: mobile(
      "mager.webp",
      "Mobile Vorschau der Website von Elektrotechnik Mager",
    ),
  },
  "tierhotel-rhein-main": {
    desktop: desktop(
      "tierhotel.webp",
      "Desktop-Vorschau der Website von Tierhotel Rhein-Main",
    ),
    mobile: mobile(
      "tierhotel.webp",
      "Mobile Vorschau der Website von Tierhotel Rhein-Main",
      492,
      871,
    ),
  },
  "baudienstleistungen-hofmann": {
    desktop: desktop(
      "hofmann.webp",
      "Desktop-Vorschau der Website von Baudienstleistungen Hofmann",
    ),
    mobile: mobile(
      "hofmann.webp",
      "Mobile Vorschau der Website von Baudienstleistungen Hofmann",
    ),
  },
  heinerfilm: {
    desktop: desktop(
      "heinerfilm.webp",
      "Desktop-Vorschau der Website von Heinerfilm",
    ),
    mobile: mobile(
      "heinerfilm.webp",
      "Mobile Vorschau der Website von Heinerfilm",
    ),
  },
  "da-sound": {
    desktop: desktop("da-sound.webp", "Desktop-Vorschau der Website von Da-Sound"),
    mobile: mobile("da-sound.webp", "Mobile Vorschau der Website von Da-Sound"),
  },
};

export function getProjectDevicePreview(slug: string) {
  return deviceBySlug[slug];
}

export function getFeatureDevicePreview(slug: string) {
  const preview = deviceBySlug[slug];
  if (!preview?.mobile) return undefined;
  return {
    desktop: preview.desktop,
    mobile: preview.mobile,
  } as const;
}