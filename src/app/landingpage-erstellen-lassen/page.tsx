import { LandingpagePage } from "@/components/services/LandingpagePage";
import {
  landingpageMeta,
  landingpagePageFaq,
} from "@/data/landingpage-page";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: landingpageMeta.title },
  description: landingpageMeta.description,
  alternates: {
    canonical: landingpageMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    landingpageMeta.ogTitle,
    landingpageMeta.ogDescription,
    landingpageMeta.canonical,
  ),
};

export default async function LandingpageRoutePage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          {
            name: "Landingpage erstellen lassen",
            path: "/landingpage-erstellen-lassen",
          },
        ])}
      />
      <JsonLd data={faqJsonLd(landingpagePageFaq)} />
      <LandingpagePage reviews={reviews} />
    </>
  );
}