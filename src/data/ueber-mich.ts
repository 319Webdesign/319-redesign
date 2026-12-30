import { getProjectDevicePreview } from "@/data/portfolio-device-assets";
import { contactQuelleOnly } from "@/lib/build-contact-url";
import { getProjectBySlug } from "@/data/projects";

export const ueberMichMeta = {
  title: {
    absolute: "Über 319Webdesign | Persönliches Webdesign mit Maik Schmidt",
  },
  description:
    "Maik Schmidt, Gründer von 319Webdesign in Trebur: persönliches Webdesign für Handwerk und regionale Unternehmen in Darmstadt, Groß-Gerau und Rhein-Main.",
  ogTitle: "Über 319Webdesign | Persönliches Webdesign mit Maik Schmidt",
  ogDescription:
    "Maik Schmidt, Gründer von 319Webdesign in Trebur: persönliches Webdesign für Handwerk und regionale Unternehmen in Darmstadt, Groß-Gerau und Rhein-Main.",
  canonical: "/uber-mich",
} as const;

export const ueberMichHero = {
  eyebrow: "ÜBER MICH",
  titleLine1: "Hallo, ich bin Maik.",
  titleLine2: "Ihr Webdesigner aus Trebur.",
  lead: "Ich unterstütze Handwerksbetriebe und regionale Unternehmen dabei, sich online professionell zu präsentieren. Von der ersten Idee bis zur fertigen Website haben Sie bei mir einen festen Ansprechpartner.",
  primaryCta: "Kostenloses Erstgespräch",
  primaryHref: contactQuelleOnly("ueber-mich"),
  secondaryCta: "Meine Projekte ansehen",
  secondaryHref: "/portfolio",
  portrait: {
    src: "/maik.webp",
    alt: "Porträt von Maik Schmidt, Webdesigner und Gründer von 319Webdesign",
    width: 800,
    height: 1000,
  },
} as const;

export const ueberMichStory = {
  eyebrow: "MEIN WEG",
  title: "Wie aus einem Hobby 319Webdesign wurde.",
  paragraphs: [
    "2022 habe ich angefangen, mir Webdesign selbst beizubringen. Mich hat fasziniert, wie aus einer ersten Idee Schritt für Schritt eine funktionierende Website entsteht.",
    "Aus dem anfänglichen Hobby wurde mit der Zeit der Wunsch, auch anderen Unternehmen bei ihrem Online-Auftritt zu helfen. Im Januar 2026 habe ich deshalb 319Webdesign gegründet.",
    "Parallel dazu absolviere ich eine Ausbildung zum Fachinformatiker für Systemintegration. Dabei vertiefe ich mein technisches Verständnis, das mir auch bei der Entwicklung und Betreuung von Websites zugutekommt.",
  ],
  timeline: [
    {
      year: "2022",
      title: "Die ersten eigenen Websites",
      text: "Webdesign als Hobby entdeckt und eigenständig erlernt.",
    },
    {
      year: "Januar 2026",
      title: "Gründung von 319Webdesign",
      text: "Der Schritt in die Selbstständigkeit.",
    },
    {
      year: "Heute",
      title: "Webdesign und IT",
      text: "Kundenprojekte, persönliche Betreuung und Ausbildung zum Fachinformatiker für Systemintegration.",
    },
  ],
} as const;

export const ueberMichBrand = {
  eyebrow: "DER NAME HINTER DER MARKE",
  title: "Warum eigentlich 319?",
  paragraphs: [
    "Die 319 stammt aus der Postleitzahl 64319 – der Postleitzahl von Pfungstadt. Einer Stadt, mit der ich mich bis heute besonders verbunden fühle.",
    "Als ich einen Namen für mein Unternehmen gesucht habe, wollte ich etwas wählen, das einen persönlichen Bezug zu mir hat. So entstand 319Webdesign.",
    "Heute arbeite ich von Trebur aus für Unternehmen in Darmstadt, Groß-Gerau und der gesamten Rhein-Main-Region.",
  ],
  plzSuffix: "Pfungstadt · Hessen",
  regionHeadline: "In Trebur zu Hause. In Rhein-Main für Sie da.",
  regionText:
    "Von Trebur aus unterstütze ich Unternehmen in Darmstadt, Groß-Gerau, Pfungstadt und der gesamten Rhein-Main-Region bei ihrem digitalen Auftritt.",
  regionLinks: [
    { label: "Webdesign Darmstadt", href: "/webdesign/darmstadt" },
    { label: "SEO Darmstadt", href: "/seo-darmstadt" },
    { label: "Webdesign für Handwerker", href: "/webdesign-handwerker" },
    { label: "Lokale SEO", href: "/lokale-seo" },
  ],
} as const;

export const ueberMichWorkStyle = {
  eyebrow: "ZUSAMMENARBEIT",
  title: "Was Sie von mir erwarten können.",
  columns: [
    {
      number: "01",
      title: "Persönlicher Kontakt",
      text: "Sie sprechen direkt mit der Person, die Ihre Website plant, gestaltet und entwickelt.",
    },
    {
      number: "02",
      title: "Verständliche Beratung",
      text: "Ich erkläre Ihnen, welche Lösungen für Ihr Unternehmen sinnvoll sind und welche Kosten damit verbunden sind.",
    },
    {
      number: "03",
      title: "Langfristige Betreuung",
      text: "Auch nach der Veröffentlichung unterstütze ich Sie auf Wunsch bei Änderungen, Erweiterungen und der laufenden Betreuung Ihrer Website.",
    },
  ],
} as const;

export const ueberMichProjectsSection = {
  eyebrow: "AUSGEWÄHLTE PROJEKTE",
  title: "Einblicke in meine Arbeit.",
  ctaLabel: "Alle Referenzen ansehen",
  ctaHref: "/portfolio",
} as const;

const projectSlugs = [
  "elektrotechnik-betrieb",
  "tierhotel-rhein-main",
  "he-immologis",
] as const;

const projectSummaries: Record<(typeof projectSlugs)[number], string> = {
  "elektrotechnik-betrieb":
    "Strukturierter Unternehmensauftritt mit klarer Leistungsdarstellung und Karriereweg.",
  "tierhotel-rhein-main":
    "Relaunch mit vertrauenswürdigem Auftritt und übersichtlicher Darstellung des Angebots.",
  "he-immologis":
    "Moderne Immobilienwebsite mit übersichtlicher Präsentation und onOffice-Anbindung.",
};

export function getUeberMichProjectCards() {
  return projectSlugs
    .map((slug) => {
      const project = getProjectBySlug(slug);
      if (!project) return null;
      const preview = getProjectDevicePreview(slug);
      const imageSrc = preview?.desktop.src ?? project.image.src;
      return {
        slug,
        industry: project.industry,
        title: project.shortTitle,
        description: projectSummaries[slug],
        href: project.href,
        image: {
          src: imageSrc,
          alt: `Website-Projekt ${project.shortTitle}`,
          width: preview?.desktop.width ?? project.image.width,
          height: preview?.desktop.height ?? project.image.height,
        },
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
}

export const ueberMichTestimonialsSection = {
  eyebrow: "KUNDENSTIMMEN",
  title: "Was meine Kunden über die Zusammenarbeit sagen.",
  googleLinkLabel: "Alle Bewertungen auf Google ansehen",
} as const;

export const ueberMichContact = {
  title: "Lernen wir uns kennen.",
  lead: "Erzählen Sie mir von Ihrem Unternehmen und Ihren Ideen. In einem kostenlosen Erstgespräch finden wir gemeinsam heraus, wie ich Sie unterstützen kann.",
  primaryLabel: "Kostenloses Erstgespräch",
  primaryHref: contactQuelleOnly("ueber-mich"),
  whatsappLabel: "Per WhatsApp schreiben",
  trust: "Unverbindlich · Persönlich · Transparente Festpreise",
} as const;

export const ueberMichFaq = [
  {
    question: "Arbeite ich direkt mit Ihnen zusammen?",
    answer:
      "Ja. Sie sprechen während des gesamten Projekts direkt mit mir – von der ersten Abstimmung bis zum Livegang.",
  },
  {
    question: "Führen Sie 319Webdesign allein?",
    answer:
      "Ja. 319Webdesign ist mein Einzelunternehmen. Je nach Projekt können spezialisierte Partner sinnvoll sein – die zentrale Ansprechperson und Betreuung bleiben bei mir.",
  },
  {
    question: "Mit welchen Unternehmen arbeiten Sie?",
    answer:
      "Mein Schwerpunkt liegt auf Handwerksbetrieben, Selbstständigen und regionalen Unternehmen in Darmstadt, Groß-Gerau und der Rhein-Main-Region.",
  },
  {
    question: "Unterstützen Sie mich auch nach dem Livegang?",
    answer:
      "Ja. Auf Wunsch begleite ich Sie nach der Veröffentlichung bei Änderungen, Erweiterungen und der laufenden Betreuung Ihrer Website.",
  },
] as const;