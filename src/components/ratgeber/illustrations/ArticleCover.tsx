import { ArticleCoverHandwerker } from "@/components/ratgeber/illustrations/ArticleCoverHandwerker";
import { ArticleCoverRelaunch } from "@/components/ratgeber/illustrations/ArticleCoverRelaunch";
import { ArticleCoverSeo } from "@/components/ratgeber/illustrations/ArticleCoverSeo";
import { cn } from "@/lib/cn";

export type ArticleCoverSlug =
  | "was-braucht-eine-handwerker-website"
  | "wie-lange-dauert-seo"
  | "website-relaunch-ohne-seo-verluste";

export function ArticleCover({
  slug,
  variant = "card",
  className,
}: {
  slug: string;
  variant?: "card" | "hero";
  className?: string;
}) {
  const props = { variant, className: cn(className) };
  switch (slug as ArticleCoverSlug) {
    case "was-braucht-eine-handwerker-website":
      return <ArticleCoverHandwerker {...props} />;
    case "wie-lange-dauert-seo":
      return <ArticleCoverSeo {...props} />;
    case "website-relaunch-ohne-seo-verluste":
      return <ArticleCoverRelaunch {...props} />;
    default:
      return (
        <div
          className={cn(
            "aspect-video rounded-2xl border border-border bg-bg-soft",
            className,
          )}
          aria-hidden
        />
      );
  }
}