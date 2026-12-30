/** Fiktiver Handwerksbetrieb – Referenzfotos nur als illustrative Beispielabbildungen. */
export const GBP_DEMO = {
  businessName: "Musterwerkstatt Rhein-Main",
  category: "Baudienstleistungen · Handwerk",
  city: "Beispielstadt",
  address: "Musterstraße 8 · 65432 Beispielstadt",
  websiteLabel: "Website",
  phoneLabel: "Anrufen",
  routeLabel: "Route",
  statusOpen: "Geöffnet",
  statusCloses: "Schließt um 17:00",
  hoursDetail: "Mo–Fr 7:30–17:00 · Sa nach Vereinbarung",
  description:
    "Regionaler Fachbetrieb für Maurer-, Beton- und Ausbauarbeiten. Klare Leistungen, feste Ansprechpartner und planbare Termine im Rhein-Main-Gebiet.",
  services: ["Maurerarbeiten", "Betonarbeiten", "Altbausanierung"] as const,
} as const;

/** Vorhandene Projektbilder (Handwerk) – keine Zuordnung zu echten GBP-Einträgen. */
export const GBP_DEMO_IMAGES = {
  cover: "/case-hofmann.png",
  coverAlt:
    "Beispielabbildung: Handwerksprojekt auf einer Kundenwebsite (Referenzfoto)",
  gallery: [
    {
      src: "/hero/hofmann-preview.webp",
      alt: "Beispiel: Handwerksbetrieb – Website-Vorschau",
    },
    {
      src: "/hero/mager-preview.webp",
      alt: "Beispiel: Elektrotechnik – Website-Vorschau",
    },
    {
      src: "/case-etm.png",
      alt: "Beispiel: Gewerbeprojekt – Referenzscreenshot",
    },
  ],
  post: {
    src: "/portfolio/desktop/hofmann.webp",
    alt: "Beispielbild zu einem Google-Beitrag – Bauprojekt",
  },
} as const;