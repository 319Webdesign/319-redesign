"use client";

import { ArticleCard } from "@/components/ratgeber/ArticleCard";
import type { RatgeberOverviewFilterSlug } from "@/data/ratgeber";
import { getRatgeberOverviewFilters, type RatgeberArticle } from "@/data/ratgeber";
import { cn } from "@/lib/cn";
import { useMemo, useState } from "react";

export function RatgeberArticleGrid({ articles }: { articles: RatgeberArticle[] }) {
  const filters = getRatgeberOverviewFilters();
  const [active, setActive] = useState<RatgeberOverviewFilterSlug | "all">("all");

  const visible = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category === active);
  }, [active, articles]);

  return (
  <div id="alle-artikel">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Artikel nach Thema filtern">
        {filters.map((filter) => {
          const isActive = active === filter.slug;
          return (
            <button
              key={filter.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-white text-ink-muted hover:border-brand/40 hover:text-brand",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <li key={article.slug} className="flex">
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
      {visible.length === 0 ? (
        <p className="mt-8 text-base text-ink-muted">
          Zu diesem Thema liegen derzeit keine Artikel vor.
        </p>
      ) : null}
    </div>
  );
}