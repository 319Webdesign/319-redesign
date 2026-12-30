import { ArticleCover } from "@/components/ratgeber/illustrations/ArticleCover";
import {
  formatGermanDate,
  getArticlePath,
  getCategory,
  getReadingTime,
  type RatgeberArticle,
} from "@/data/ratgeber";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ArticleCard({ article }: { article: RatgeberArticle }) {
  const category = getCategory(article.category);
  const readingTime = getReadingTime(article);
  const dateIso = article.updatedAt ?? article.publishedAt;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_16px_40px_-28px_rgba(15,23,42,0.28)] transition-shadow duration-200 hover:shadow-[0_22px_48px_-24px_rgba(15,23,42,0.32)]">
      <Link
        href={getArticlePath(article)}
        className="block overflow-hidden rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <ArticleCover slug={article.slug} variant="card" className="rounded-none border-0 shadow-none" />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
          {category.label}
        </p>
        <p className="mt-2 text-sm text-ink-subtle">
          <time dateTime={dateIso}>{formatGermanDate(dateIso)}</time>
          <span aria-hidden> · </span>
          {readingTime} Min. Lesezeit
        </p>
        <h3 className="mt-3 text-balance font-display text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-brand">
          <Link href={getArticlePath(article)}>{article.title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-base leading-relaxed text-ink-muted">
          {article.description}
        </p>
        <Link
          href={getArticlePath(article)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Artikel lesen
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}