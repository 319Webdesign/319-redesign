import { GoogleUnternehmensprofilPage } from "@/components/services/GoogleUnternehmensprofilPage";
import {
  googleProfilFaq,
  googleProfilMeta,
} from "@/data/google-unternehmensprofil";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: googleProfilMeta.title,
  description: googleProfilMeta.description,
  alternates: {
    canonical: googleProfilMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    googleProfilMeta.ogTitle,
    googleProfilMeta.ogDescription,
    googleProfilMeta.canonical,
  ),
};

export default async function GoogleUnternehmensprofilRoutePage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          {
            name: "Google Unternehmensprofil",
            path: "/leistungen/google-unternehmensprofil",
          },
        ])}
      />
      <JsonLd data={faqJsonLd(googleProfilFaq)} />
      <GoogleUnternehmensprofilPage reviews={reviews} />
    </>
  );
}