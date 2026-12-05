import { WebsiteOptimierungPage } from "@/components/services/WebsiteOptimierungPage";
import {
  websiteOptimierungFaq,
  websiteOptimierungMeta,
  websiteOptimierungPath,
  websiteOptimierungTitle,
} from "@/data/website-optimierung";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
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

export default function WebsiteOptimierungRoutePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: websiteOptimierungTitle, path: websiteOptimierungPath },
        ])}
      />
      <JsonLd data={faqJsonLd(websiteOptimierungFaq)} />
      <WebsiteOptimierungPage />
    </>
  );
}
