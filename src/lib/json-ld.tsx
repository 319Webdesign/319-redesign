import { legalContact } from "@/data/legal";
import { siteConfig } from "@/data/site";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function breadcrumbJsonLd(
  items: readonly { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  items: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

const postalAddress = {
  "@type": "PostalAddress" as const,
  streetAddress: legalContact.street,
  addressLocality: "Trebur",
  postalCode: "65468",
  addressRegion: "Hessen",
  addressCountry: "DE",
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: SITE_URL,
    email: legalContact.email,
    telephone: siteConfig.phone,
    address: postalAddress,
    founder: {
      "@type": "Person",
      name: legalContact.owner,
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
  };
}

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/uber-mich#maik-schmidt`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const areaServed = [
  { "@type": "City", name: "Darmstadt" },
  { "@type": "City", name: "Trebur" },
  { "@type": "City", name: "Pfungstadt" },
  { "@type": "AdministrativeArea", name: "Kreis Groß-Gerau" },
  { "@type": "AdministrativeArea", name: "Südhessen" },
  { "@type": "AdministrativeArea", name: "Rhein-Main-Gebiet" },
];

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    url: SITE_URL,
    email: legalContact.email,
    telephone: siteConfig.phone,
    address: postalAddress,
    areaServed,
    founder: { "@id": PERSON_ID },
    logo: absoluteUrl("/319.png"),
    image: absoluteUrl("/hero.png"),
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: legalContact.owner,
    jobTitle: legalContact.profession,
    url: absoluteUrl("/uber-mich"),
    image: absoluteUrl("/maik.webp"),
    worksFor: { "@id": BUSINESS_ID },
    email: legalContact.email,
    telephone: siteConfig.phone,
    address: postalAddress,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: SITE_URL,
    inLanguage: "de-DE",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function serviceJsonLd(service: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: absoluteUrl(service.path),
    provider: { "@id": BUSINESS_ID },
    areaServed,
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.path),
    mainEntityOfPage: absoluteUrl(article.path),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: "de-DE",
    author: { "@id": PERSON_ID },
    publisher: { "@id": BUSINESS_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(article.image ? { image: absoluteUrl(article.image) } : {}),
  };
}
