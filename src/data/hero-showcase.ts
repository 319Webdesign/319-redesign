export type HeroShowcaseImage = {
  src: string;
  label: string;
};

/** Tatsächliche Pfade unter public/hero/ (optimierte WebP-Screenshots). */
export const heroShowcaseLeftColumn: readonly HeroShowcaseImage[] = [
  { src: "/hero/hofmann-preview.webp", label: "Baudienstleistungen Hofmann" },
  { src: "/hero/mager-preview.webp", label: "Elektrotechnik Mager" },
  { src: "/hero/da-sound-preview.webp", label: "Da-Sound" },
];

export const heroShowcaseRightColumn: readonly HeroShowcaseImage[] = [
  { src: "/hero/heinerfilm-preview.webp", label: "Heinerfilm" },
  { src: "/hero/he-immologis-preview.webp", label: "HE Immologis" },
  { src: "/hero/tierhotel-preview.webp", label: "Tierhotel Rhein-Main" },
];