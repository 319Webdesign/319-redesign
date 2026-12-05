import { KontaktPage } from "@/components/kontakt/KontaktPage";
import { isKontaktTopicId, kontaktFaq, kontaktMeta } from "@/data/kontakt";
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
  searchParams: Promise<{ thema?: string | string[] }>;
}) {
  const params = await searchParams;
  const thema = firstParam(params.thema);
  const initialTopic = isKontaktTopicId(thema) ? thema : "";
  const fromWebsiteOptimierung = initialTopic === "website-optimierung";

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ])}
      />
      <JsonLd data={faqJsonLd(kontaktFaq)} />
      <KontaktPage
        initialTopic={initialTopic}
        initialHasWebsite={fromWebsiteOptimierung ? "ja" : ""}
        formHeadline={
          fromWebsiteOptimierung
            ? "Website und Anliegen schicken."
            : undefined
        }
        formLead={
          fromWebsiteOptimierung
            ? "Schicken Sie mir den Link zu Ihrer Website und schreiben Sie in ein bis zwei Sätzen, was Sie verbessern möchten."
            : undefined
        }
        messagePlaceholder={
          fromWebsiteOptimierung
            ? "In ein bis zwei Sätzen: Was soll auf Ihrer Website einfacher werden?"
            : undefined
        }
        websiteLabel={
          fromWebsiteOptimierung ? "Link zu Ihrer Website" : undefined
        }
      />
    </>
  );
}
