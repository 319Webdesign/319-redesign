import { RelaunchPage } from "@/components/services/RelaunchPage";
import {
  relaunchMeta,
  relaunchPageFaq,
} from "@/data/relaunch-page";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: relaunchMeta.title },
  description: relaunchMeta.description,
  alternates: {
    canonical: relaunchMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    relaunchMeta.ogTitle,
    relaunchMeta.ogDescription,
    relaunchMeta.canonical,
  ),
};

export default async function WebsiteRelaunchPage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: "Website-Relaunch", path: "/website-relaunch" },
        ])}
      />
      <JsonLd data={faqJsonLd(relaunchPageFaq)} />
      <RelaunchPage reviews={reviews} />
    </>
  );
}