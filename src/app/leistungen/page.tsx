import { LeistungenOverviewPage } from "@/components/leistungen/LeistungenOverviewPage";
import { leistungenOverviewMeta, serviceOverviewItems } from "@/data/service-overview";
import { breadcrumbJsonLd, JsonLd } from "@/lib/json-ld";
import { getGoogleReviews } from "@/lib/google-reviews";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: leistungenOverviewMeta.title,
  description: leistungenOverviewMeta.description,
  alternates: { canonical: leistungenOverviewMeta.canonical },
  openGraph: defaultOpenGraph(
    leistungenOverviewMeta.title,
    leistungenOverviewMeta.description,
    leistungenOverviewMeta.canonical,
  ),
};

function leistungenItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Leistungen von 319Webdesign",
    itemListElement: serviceOverviewItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: `https://www.319webdesign.de${item.href}`,
    })),
  };
}

export default async function LeistungenPage() {
  const reviews = await getGoogleReviews();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
        ])}
      />
      <JsonLd data={leistungenItemListJsonLd()} />
      <LeistungenOverviewPage reviews={reviews} />
    </>
  );
}