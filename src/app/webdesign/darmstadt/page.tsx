import { WebdesignDarmstadtPage } from "@/components/services/WebdesignDarmstadtPage";
import {
  webdesignDarmstadtFaq,
  webdesignDarmstadtMeta,
} from "@/data/webdesign-darmstadt";
import { breadcrumbJsonLd, faqJsonLd, JsonLd, serviceJsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: webdesignDarmstadtMeta.title,
  description: webdesignDarmstadtMeta.description,
  alternates: {
    canonical: webdesignDarmstadtMeta.canonical,
  },
  openGraph: defaultOpenGraph(
    webdesignDarmstadtMeta.ogTitle,
    webdesignDarmstadtMeta.ogDescription,
    webdesignDarmstadtMeta.canonical,
  ),
};

export default async function WebdesignDarmstadtRoutePage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: "Webdesign Darmstadt", path: "/webdesign/darmstadt" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: "Webdesign Darmstadt",
          description: webdesignDarmstadtMeta.description,
          path: webdesignDarmstadtMeta.canonical,
        })}
      />
      <JsonLd data={faqJsonLd(webdesignDarmstadtFaq)} />
      <WebdesignDarmstadtPage reviews={reviews} />
    </>
  );
}