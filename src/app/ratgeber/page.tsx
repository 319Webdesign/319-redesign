import { RatgeberOverview } from "@/components/ratgeber/RatgeberOverview";
import { ratgeberMeta, ratgeberPath } from "@/data/ratgeber";
import { breadcrumbJsonLd, JsonLd } from "@/lib/json-ld";
import { defaultOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: ratgeberMeta.title,
  description: ratgeberMeta.description,
  alternates: { canonical: ratgeberPath },
  openGraph: defaultOpenGraph(
    ratgeberMeta.title,
    ratgeberMeta.description,
    ratgeberPath,
  ),
};

export default function RatgeberPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Start", path: "/" },
          { name: "Ratgeber", path: ratgeberPath },
        ])}
      />
      <RatgeberOverview />
    </>
  );
}
