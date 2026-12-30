import { WebsiteOptimierungPage } from "@/components/services/WebsiteOptimierungPage";
import {
  websiteOptimierungFaq,
  websiteOptimierungMeta,
  websiteOptimierungPath,
  websiteOptimierungTitle,
} from "@/data/website-optimierung";
import { breadcrumbJsonLd, faqJsonLd, JsonLd, serviceJsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: websiteOptimierungMeta.title },
  description: websiteOptimierungMeta.description,
  alternates: { canonical: websiteOptimierungPath },
  openGraph: defaultOpenGraph(
    websiteOptimierungMeta.title,
    websiteOptimierungMeta.description,
    websiteOptimierungPath,
  ),
};

export default async function WebsiteOptimierungRoutePage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: websiteOptimierungTitle, path: websiteOptimierungPath },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: websiteOptimierungTitle,
          description: websiteOptimierungMeta.description,
          path: websiteOptimierungPath,
        })}
      />
      <JsonLd data={faqJsonLd(websiteOptimierungFaq)} />
      <WebsiteOptimierungPage reviews={reviews} />
    </>
  );
}