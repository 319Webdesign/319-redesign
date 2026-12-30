import { ArticleInfographicHandwerker } from "@/components/ratgeber/infographics/ArticleInfographicHandwerker";
import { ArticleInfographicRelaunch } from "@/components/ratgeber/infographics/ArticleInfographicRelaunch";
import { ArticleInfographicSeoPhases } from "@/components/ratgeber/infographics/ArticleInfographicSeoPhases";
import type { RatgeberInfographicVariant } from "@/data/ratgeber/types";

export function ArticleInfographic({
  variant,
}: {
  variant: RatgeberInfographicVariant;
}) {
  switch (variant) {
    case "seo-zeitplan":
      return <ArticleInfographicSeoPhases />;
    case "handwerker-website":
      return <ArticleInfographicHandwerker />;
    case "relaunch-phasen":
      return <ArticleInfographicRelaunch />;
  }
}