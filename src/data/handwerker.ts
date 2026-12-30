/**
 * Route & SEO für /webdesign-handwerker.
 * Seiteninhalte: @/data/handwerker-page
 */

import {
  handwerkerContact,
  handwerkerFeatures,
  handwerkerPageFaq,
  handwerkerPageHero,
  handwerkerPricingSection,
} from "@/data/handwerker-page";

export const handwerkerPath = "/webdesign-handwerker";

export const handwerkerTitle = "Webdesign für Handwerker";

export const handwerkerMeta = {
  title: "Webdesign für Handwerker | Professionelle Handwerker-Websites",
  description:
    "Professionelle Websites für Handwerker und Handwerksbetriebe in Darmstadt und Rhein-Main. Leistungen und Referenzen klar präsentiert, mobil erreichbar – transparent ab 890 €. Persönlich umgesetzt von 319Webdesign.",
} as const;

export { handwerkerFaqTitle } from "@/data/handwerker-page";

/** Mutable Kopie für services.ts */
export const handwerkerFaq = handwerkerPageFaq.map((item) => ({
  question: item.question,
  answer: item.answer,
  links: item.links?.map((link) => ({ label: link.label, href: link.href })),
}));

/** Kurzformen für Leistungsübersicht / services.ts */
export const handwerkerHero = {
  headline: handwerkerTitle,
  lead: handwerkerPageHero.lead,
  primaryCta: handwerkerPageHero.primaryCta,
  primaryHref: handwerkerPageHero.primaryHref,
  secondaryCta: handwerkerPageHero.secondaryCta,
  secondaryHref: handwerkerPageHero.secondaryHref,
} as const;

export const handwerkerOffers = {
  title: "Website für Ihren Handwerksbetrieb",
  items: [] as const,
} as const;

export const handwerkerScope = {
  title: handwerkerFeatures.title,
  lead: "",
  included: { label: "", items: [] as const },
  optional: { label: "", items: [] as const },
} as const;

export const handwerkerCosts = {
  title: handwerkerPricingSection.title,
  text: "",
  existingText: "",
  blocks: [] as const,
} as const;

export const handwerkerCta = {
  title: handwerkerContact.title,
  lead: handwerkerContact.lead,
  primaryLabel: handwerkerContact.primaryLabel,
} as const;