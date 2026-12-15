import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { Reveal } from "@/components/ui/Reveal";
import {
  formatGermanDate,
  getActiveCategories,
  getArticlePath,
  getCategory,
  getFeaturedArticle,
  getPublishedArticles,
  getReadingTime,
} from "@/data/ratgeber";
import { siteConfig } from "@/data/site";

export function RatgeberOverview() {
  const articles = getPublishedArticles();
  const featured = getFeaturedArticle();
  const categories = getActiveCategories();

  return (
    <SiteShell>
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_0%,_#d6e4f5_0%,_transparent_55%),linear-gradient(180deg,_#ffffff_0%,_#f4f7fb_100%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
            <nav aria-label="Brotkrumen" className="mb-8 text-sm text-ink-subtle">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition-motion hover:text-brand">
                    Start
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-ink-muted">Ratgeber</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <Reveal variant="fade">
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                  Wissen für deinen digitalen Erfolg
                </p>
              </Reveal>
              <Reveal variant="slide" delay={0.05}>
                <h1 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  Webdesign, SEO und digitale Sichtbarkeit verständlich erklärt.
                </h1>
              </Reveal>
              <Reveal variant="slide" delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-ink-muted sm:text-xl">
                  Ehrliche Antworten auf die Fragen, die mir Unternehmen im
                  Erstgespräch stellen: ohne Fachjargon, ohne leere Versprechen
                  und mit Quellen, wo es um Google geht.
                </p>
              </Reveal>
            </div>

            {categories.length > 1 ? (
              <Reveal variant="fade" delay={0.15}>
                <ul className="mt-10 flex flex-wrap gap-2" aria-label="Themen">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <a
                        href={`#thema-${category.slug}`}
                        className="inline-flex rounded-full border border-border bg-bg px-4 py-2 text-sm text-ink-muted transition-motion hover:border-brand hover:text-brand"
                      >
                        {category.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </section>

        {featured ? (
          <section className="border-b border-border bg-bg" aria-labelledby="empfohlen">
            <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
              <p
                id="empfohlen"
                className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle"
              >
                Empfohlener Artikel
              </p>
              <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal variant="slide" className="lg:col-span-7">
                  <p className="text-sm font-medium text-brand">
                    {getCategory(featured.category).label} ·{" "}
                    {getReadingTime(featured)} Minuten Lesezeit
                  </p>
                  <h2 className="mt-3 text-balance font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    <Link
                      href={getArticlePath(featured)}
                      className="transition-motion hover:text-brand"
                    >
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                    {featured.shortAnswer}
                  </p>
                  <Link
                    href={getArticlePath(featured)}
                    className="mt-7 inline-flex items-center gap-2 font-medium text-brand transition-motion hover:text-brand-dark"
                  >
                    Artikel lesen
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </Reveal>
                <Reveal variant="fade" delay={0.1} className="lg:col-span-5">
                  <div className="rounded-2xl border border-border bg-bg-soft p-6 sm:p-8">
                    <p className="font-display text-lg font-medium text-ink">
                      Das Wichtigste in Kürze
                    </p>
                    <ul className="mt-5 space-y-4">
                      {featured.keyTakeaways.slice(0, 3).map((item, index) => (
                        <li key={item} className="flex gap-4 text-base leading-relaxed text-ink-muted">
                          <span className="font-display text-sm tabular-nums text-brand/60">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-b border-border bg-bg-soft" aria-labelledby="alle-artikel">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
            <h2
              id="alle-artikel"
              className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              Alle Artikel
            </h2>
            <div className="mt-12 space-y-14">
              {categories.map((category) => {
                const items = articles.filter((a) => a.category === category.slug);
                return (
                  <div
                    key={category.slug}
                    id={`thema-${category.slug}`}
                    className="grid scroll-mt-28 gap-6 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-4">
                      <h3 className="font-display text-xl font-medium tracking-tight text-ink">
                        {category.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {category.description}
                      </p>
                    </div>
                    <ul className="divide-y divide-border border-y border-border lg:col-span-8">
                      {items.map((article) => (
                        <li key={article.slug}>
                          <Link
                            href={getArticlePath(article)}
                            className="group block py-6"
                          >
                            <p className="text-sm text-ink-subtle">
                              <time dateTime={article.updatedAt ?? article.publishedAt}>
                                {formatGermanDate(article.updatedAt ?? article.publishedAt)}
                              </time>{" "}
                              · {getReadingTime(article)} Minuten Lesezeit
                            </p>
                            <p className="mt-2 font-display text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-brand sm:text-2xl">
                              {article.title}
                            </p>
                            <p className="mt-2 text-base leading-relaxed text-ink-muted">
                              {article.description}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CtaBlock
          title="Du möchtest das Wissen direkt für dein Unternehmen nutzen?"
          lead="Im kostenlosen Erstgespräch schauen wir gemeinsam auf deine Website und klären, welche Schritte für dich sinnvoll sind."
          whatsappHref={siteConfig.whatsappHref}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
