import { ArticleCoverFrame } from "@/components/ratgeber/illustrations/ArticleCoverFrame";
import { SeoVisibilityChart } from "@/components/ratgeber/illustrations/SeoVisibilityChart";

export function ArticleCoverSeo({
  variant = "card",
  className,
}: {
  variant?: "card" | "hero";
  className?: string;
}) {
  const chartId = variant === "hero" ? "ratgeberSeoHeroChart" : "ratgeberSeoCardChart";

  return (
    <ArticleCoverFrame
      label="Schematische SEO-Entwicklung mit Zeitachse"
      variant={variant}
      className={className}
    >
      <div className="flex min-h-0 flex-1 flex-col justify-center pt-1">
        <SeoVisibilityChart density="cover" chartId={chartId} className="border-0 p-0 shadow-none ring-0" />
      </div>
    </ArticleCoverFrame>
  );
}