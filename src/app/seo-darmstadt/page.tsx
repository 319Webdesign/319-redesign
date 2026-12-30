import { SeoDarmstadtPage } from "@/components/services/SeoDarmstadtPage";
import { seoDarmstadtFaq, seoDarmstadtMeta } from "@/data/seo-darmstadt";
import { breadcrumbJsonLd, faqJsonLd, JsonLd, serviceJsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: seoDarmstadtMeta.title,
  description: seoDarmstadtMeta.description,
  alternates: {
    canonical: seoDarmstadtMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    seoDarmstadtMeta.ogTitle,
    seoDarmstadtMeta.ogDescription,
    seoDarmstadtMeta.canonical,
  ),
};

export default async function SeoDarmstadtRoutePage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: "SEO Darmstadt", path: "/seo-darmstadt" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: "SEO Darmstadt",
          description: seoDarmstadtMeta.description,
          path: seoDarmstadtMeta.canonical,
        })}
      />
      <JsonLd data={faqJsonLd(seoDarmstadtFaq)} />
      <SeoDarmstadtPage reviews={reviews} />
    </>
  );
}