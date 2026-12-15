import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { ArticleBlocks } from "@/components/ratgeber/ArticleBlocks";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import {
  formatGermanDate,
  getArticlePath,
  getCategory,
  getReadingTime,
  getRelatedArticles,
  ratgeberPath,
  type RatgeberArticle,
} from "@/data/ratgeber";
import { siteConfig } from "@/data/site";

export function ArticlePage({ article }: { article: RatgeberArticle }) {
  const category = getCategory(article.category);
  const readingTime = getReadingTime(article);
  const related = getRelatedArticles(article);
  const toc = [
    { id: "kurze-antwort", title: "Die kurze Antwort" },
    ...article.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "haeufige-fragen", title: "Häufige Fragen" },
  ];

  return (
    <SiteShell>
      <main>
        <header className="relative overflow-hidden border-b border-border">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_0%,_#d6e4f5_0%,_transparent_55%),linear-gradient(180deg,_#ffffff_0%,_#f4f7fb_100%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
            <nav aria-label="Brotkrumen" className="mb-8 text-sm text-ink-subtle">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition-motion hover:text-brand">
                    Start
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={ratgeberPath} className="transition-motion hover:text-brand">
                    Ratgeber
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="line-clamp-1 text-ink-muted">{category.label}</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <Link
                href={`${ratgeberPath}#thema-${category.slug}`}
                className="text-sm font-medium uppercase tracking-[0.12em] text-brand transition-motion hover:text-brand-dark"
              >
                {category.label}
              </Link>
              <h1 className="mt-4 text-balance font-display text-[2rem] font-medium leading-[1.15] tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
                {article.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted sm:text-xl">
                {article.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-muted">
                <Link
                  href="/uber-mich"
                  className="flex items-center gap-3 transition-motion hover:text-brand"
                >
                  <Image
                    src="/maik.webp"
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                  <span>
                    <span className="block font-medium text-ink">Maik Schmidt</span>
                    <span className="block text-xs">Webdesigner, {siteConfig.name}</span>
                  </span>
                </Link>
                <span>
                  Veröffentlicht am{" "}
                  <time dateTime={article.publishedAt}>
                    {formatGermanDate(article.publishedAt)}
                  </time>
                </span>
                {article.updatedAt && article.updatedAt !== article.publishedAt ? (
                  <span>
                    Aktualisiert am{" "}
                    <time dateTime={article.updatedAt}>
                      {formatGermanDate(article.updatedAt)}
                    </time>
                  </span>
                ) : null}
                <span>{readingTime} Minuten Lesezeit</span>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-label="Inhaltsverzeichnis" className="sticky top-28">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
                  Inhalt
                </p>
                <ol className="mt-4 space-y-2.5 border-l border-border text-sm">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        className="-ml-px block border-l border-transparent pl-4 leading-snug text-ink-muted transition-motion hover:border-brand hover:text-brand"
                      >
                        {entry.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <article className="min-w-0 lg:col-span-8 lg:col-start-5">
              <details className="group mb-10 rounded-2xl border border-border bg-bg-soft lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-medium text-ink">
                  Inhaltsverzeichnis
                  <ArrowRight className="size-4 text-ink-subtle transition-transform group-open:rotate-90" aria-hidden />
                </summary>
                <ol className="space-y-2 border-t border-border px-5 py-4 text-sm">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`} className="text-ink-muted hover:text-brand">
                        {entry.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>

              <section
                id="kurze-antwort"
                aria-labelledby="kurze-antwort-titel"
                className="scroll-mt-28 rounded-2xl bg-brand p-6 text-white sm:p-8"
              >
                <h2
                  id="kurze-antwort-titel"
                  className="text-xs font-medium uppercase tracking-[0.14em] text-white/70"
                >
                  Die kurze Antwort
                </h2>
                <p className="mt-3 text-lg leading-relaxed sm:text-xl">
                  {article.shortAnswer}
                </p>
              </section>

              <section aria-labelledby="takeaways-titel" className="mt-10">
                <h2
                  id="takeaways-titel"
                  className="font-display text-xl font-medium tracking-tight text-ink"
                >
                  Das Wichtigste in Kürze
                </h2>
                <ul className="mt-5 divide-y divide-border border-y border-border">
                  {article.keyTakeaways.map((item, index) => (
                    <li key={item} className="flex gap-4 py-3.5 text-base leading-relaxed text-ink">
                      <span className="w-6 shrink-0 font-display text-sm tabular-nums text-brand/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-titel`}
                  className="mt-14 scroll-mt-28"
                >
                  <h2
                    id={`${section.id}-titel`}
                    className="mb-6 text-balance font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
                  >
                    {section.title}
                  </h2>
                  <ArticleBlocks blocks={section.blocks} />
                </section>
              ))}

              <section
                id="haeufige-fragen"
                aria-labelledby="haeufige-fragen-titel"
                className="mt-16 scroll-mt-28"
              >
                <h2
                  id="haeufige-fragen-titel"
                  className="mb-4 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
                >
                  Häufige Fragen
                </h2>
                <FaqAccordion items={article.faq} />
              </section>

              <section aria-labelledby="quellen-titel" className="mt-14">
                <h2
                  id="quellen-titel"
                  className="font-display text-lg font-medium text-ink"
                >
                  Quellen
                </h2>
                <ol className="mt-4 space-y-2 text-sm">
                  {article.sources.map((source) => (
                    <li key={source.href}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 text-ink-muted underline-offset-4 transition-motion hover:text-brand hover:underline"
                      >
                        {source.label}
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-ink-subtle">
                  Geschrieben von{" "}
                  <Link href="/uber-mich" className="text-ink-muted underline underline-offset-4 hover:text-brand">
                    Maik Schmidt
                  </Link>
                  , Webdesigner und Inhaber von {siteConfig.name} in Trebur.
                </p>
              </section>
            </article>
          </div>
        </div>

        <RelatedLinks
          eyebrow="Passende Leistungen"
          title="Wenn du das Thema angehen willst"
          items={article.relatedServices}
          className="border-t"
        />

        {related.length > 0 ? (
          <section className="border-b border-border bg-bg-soft">
            <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Weitere Ratgeber
              </h2>
              <ul className="mt-8 grid gap-8 md:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug} className="border-t border-border-strong pt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                      {getCategory(item.category).label}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
                      <Link href={getArticlePath(item)} className="transition-motion hover:text-brand">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <CtaBlock
          title={article.cta.title}
          lead={article.cta.lead}
          primaryLabel={article.cta.primaryLabel}
          whatsappHref={siteConfig.whatsappHref}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
