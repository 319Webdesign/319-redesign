/** Markenwerte von 319Webdesign – für CD-Showcases auf der Leistungsseite */
export const brand319 = {
  name: "319Webdesign",
  tagline: "Webdesign · Rhein-Main",
  logo: {
    src: "/319.png",
    alt: "319Webdesign Logo",
    width: 512,
    height: 512,
  },
  colors: [
    { name: "Brand Blau", hex: "#1B4F8C", className: "bg-[#1B4F8C]" },
    { name: "Dunkelblau", hex: "#123A6B", className: "bg-[#123A6B]" },
    { name: "Akzent Gelb", hex: "#F5C400", className: "bg-[#F5C400]" },
    { name: "Hintergrund", hex: "#F4F7FB", className: "bg-[#F4F7FB]" },
  ],
  primaryColors: [
    { name: "Brand Blau", hex: "#1B4F8C", className: "bg-[#1B4F8C]" },
    { name: "Dunkelblau", hex: "#123A6B", className: "bg-[#123A6B]" },
    { name: "Akzent Gelb", hex: "#F5C400", className: "bg-[#F5C400]" },
  ],
  secondaryColors: [
    { name: "Hintergrund", hex: "#F4F7FB", className: "bg-[#F4F7FB]" },
  ],
  typography: {
    family: "Geist Sans",
    weights: ["Regular 400", "Medium 500", "Semibold 600"],
    sample: "Professionelle Websites",
  },
  showcaseLabel: "Designbeispiel · 319Webdesign",
} as const;