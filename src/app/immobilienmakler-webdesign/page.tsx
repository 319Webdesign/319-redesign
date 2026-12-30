import { ImmobilienmaklerPage } from "@/components/services/ImmobilienmaklerPage";
import {
  immobilienmaklerFaq,
  immobilienmaklerMeta,
  immobilienmaklerPath,
  immobilienmaklerTitle,
} from "@/data/immobilienmakler";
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
  title: { absolute: immobilienmaklerMeta.title },
  description: immobilienmaklerMeta.description,
  alternates: { canonical: immobilienmaklerPath },
  openGraph: defaultOpenGraph(
    immobilienmaklerMeta.title,
    immobilienmaklerMeta.description,
    immobilienmaklerPath,
  ),
};

export default async function ImmobilienmaklerWebdesignPage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: immobilienmaklerTitle, path: immobilienmaklerPath },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: immobilienmaklerTitle,
          description: immobilienmaklerMeta.description,
          path: immobilienmaklerPath,
        })}
      />
      <JsonLd data={faqJsonLd(immobilienmaklerFaq)} />
      <ImmobilienmaklerPage reviews={reviews} />
    </>
  );
}