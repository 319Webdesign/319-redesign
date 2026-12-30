import { HandwerkerPage } from "@/components/services/HandwerkerPage";
import {
  handwerkerFaq,
  handwerkerMeta,
  handwerkerPath,
  handwerkerTitle,
} from "@/data/handwerker";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  JsonLd,
  serviceJsonLd,
} from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: handwerkerMeta.title },
  description: handwerkerMeta.description,
  alternates: { canonical: handwerkerPath },
  openGraph: defaultOpenGraph(
    handwerkerMeta.title,
    handwerkerMeta.description,
    handwerkerPath,
  ),
};

export default async function WebdesignHandwerkerPage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: handwerkerTitle, path: handwerkerPath },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: handwerkerTitle,
          description: handwerkerMeta.description,
          path: handwerkerPath,
        })}
      />
      <JsonLd data={faqJsonLd(handwerkerFaq)} />
      <HandwerkerPage reviews={reviews} />
    </>
  );
}