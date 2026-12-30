import { UeberMichPage } from "@/components/about/UeberMichPage";
import { ueberMichFaq, ueberMichMeta } from "@/data/ueber-mich";
import { getGoogleReviews } from "@/lib/google-reviews";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  JsonLd,
  personJsonLd,
} from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: ueberMichMeta.title,
  description: ueberMichMeta.description,
  alternates: {
    canonical: ueberMichMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    ueberMichMeta.ogTitle,
    ueberMichMeta.ogDescription,
    ueberMichMeta.canonical,
  ),
};

export default async function UeberMichRoutePage() {
  const reviewsData = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Über mich", path: "/uber-mich" },
        ])}
      />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={faqJsonLd(ueberMichFaq)} />
      <UeberMichPage reviewsData={reviewsData} />
    </>
  );
}
