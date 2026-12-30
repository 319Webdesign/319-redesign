import { KontaktPage } from "@/components/kontakt/KontaktPage";
import { kontaktFaq, kontaktMeta, resolveKontaktFormPrefill } from "@/data/kontakt";
import { getGoogleReviews } from "@/lib/google-reviews";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: kontaktMeta.title,
  description: kontaktMeta.description,
  alternates: {
    canonical: kontaktMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    kontaktMeta.ogTitle,
    kontaktMeta.ogDescription,
    kontaktMeta.canonical,
  ),
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function KontaktRoutePage({
  searchParams,
}: {
  searchParams: Promise<{
    thema?: string | string[];
    leistung?: string | string[];
    paket?: string | string[];
    quelle?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const formPrefill = resolveKontaktFormPrefill({
    leistung: firstParam(params.leistung),
    thema: firstParam(params.thema),
    paket: firstParam(params.paket),
    quelle: firstParam(params.quelle),
  });
  const reviewsData = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ])}
      />
      <JsonLd data={faqJsonLd(kontaktFaq)} />
      <KontaktPage reviewsData={reviewsData} formPrefill={formPrefill} />
    </>
  );
}