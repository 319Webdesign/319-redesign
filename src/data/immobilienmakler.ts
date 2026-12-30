/**
 * Route & SEO für /immobilienmakler-webdesign
 * Seiteninhalte: @/data/immobilienmakler-page
 */

import {
  immobilienmaklerContact,
  immobilienmaklerFeatures,
  immobilienmaklerPageFaq,
  immobilienmaklerPageHero,
  immobilienmaklerPricingSection,
} from "@/data/immobilienmakler-page";

export const immobilienmaklerPath = "/immobilienmakler-webdesign";

export const immobilienmaklerTitle = "Webdesign für Immobilienmakler";

export const immobilienmaklerMeta = {
  title: "Webdesign für Immobilienmakler",
  description:
    "Websites für Immobilienmakler: Objekte professionell präsentieren, Eigentümer ansprechen, regional auffindbar – transparent ab 890 €. Mit onOffice-Referenz bei HE Immologis.",
} as const;

export { immobilienmaklerFaqTitle } from "@/data/immobilienmakler-page";

export const immobilienmaklerFaq = immobilienmaklerPageFaq.map((item) => ({
  question: item.question,
  answer: item.answer,
  links: item.links?.map((link) => ({ label: link.label, href: link.href })),
}));

export const immobilienmaklerHero = {
  headline: immobilienmaklerPageHero.titleLines.join(" "),
  lead: immobilienmaklerPageHero.lead,
  primaryCta: immobilienmaklerPageHero.primaryCta,
  primaryHref: immobilienmaklerPageHero.primaryHref,
  secondaryCta: immobilienmaklerPageHero.secondaryCta,
  secondaryHref: immobilienmaklerPageHero.secondaryHref,
} as const;

export const immobilienmaklerScope = {
  title: immobilienmaklerFeatures.title,
  lead: "",
  included: { label: "", items: [] as const },
  optional: { label: "", items: [] as const },
} as const;

export const immobilienmaklerCta = {
  title: immobilienmaklerContact.title,
  lead: immobilienmaklerContact.lead,
  primaryLabel: immobilienmaklerContact.primaryLabel,
} as const;

export const immobilienmaklerCosts = {
  title: immobilienmaklerPricingSection.title,
  text: "",
  existingText: "",
  blocks: [] as const,
} as const;