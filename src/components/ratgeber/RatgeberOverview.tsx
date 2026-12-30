import { ArticleAuthorBlock } from "@/components/ratgeber/ArticleAuthorBlock";
import { ArticleCover } from "@/components/ratgeber/illustrations/ArticleCover";
import { RatgeberArticleGrid } from "@/components/ratgeber/RatgeberArticleGrid";
import { RatgeberHeroIllustration } from "@/components/ratgeber/illustrations/RatgeberHeroIllustration";
import { HomeHeroFrame } from "@/components/home/HomeHeroFrame";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  formatGermanDate,
  getArticlePath,
  getCategory,
  getFeaturedArticle,
  getPublishedArticles,
  getReadingTime,
  ratgeberContact,
} from "@/data/ratgeber";
import { lokaleSeoHeroAsideClassName, lokaleSeoHeroCopyClassName, lokaleSeoHeroGridClassName, lokaleSeoHeroSectionClassName } from "@/data/lokale-seo-page";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const overviewHeroCopyClassName = `${lokaleSeoHeroCopyClassName} hero-home-copy`;

export function RatgeberOverview() {
  const articles = getPublishedArticles();
  const featured = getFeaturedArticle();

  return (
    <SiteShell>
      <main>
        <HomeHeroFrame
          showProjectShowcase={false}
          copyClassName={overviewHeroCopyClassName}
          asideGridClassName={lokaleSeoHeroGridClassName}
          asideColumnClassName={lokaleSeoHeroAsideClassName}
          sectionClassName={lokaleSeoHeroSectionClassName}
          aside={<RatgeberHeroIllustration />}
        >
          <nav aria-label="Brotkrumen" className="mb-6 text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-motion hover:text-white">
                  Start
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white/85">Ratgeber</li>
            </ol>
          </nav>
          <Reveal variant="fade">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-sm">
              Ratgeber
            </p>
          </Reveal>
          <Reveal variant="slide" delay={0.05}>
            <h1 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Webdesign und SEO
              <span className="text-pretty"> verständlich erklärt.</span>
            </h1>
          </Reveal>
          <Reveal variant="slide" delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Praktische Tipps, verständliche Anleitungen und ehrliche Antworten
              rund um Ihre Website, Google und die digitale Sichtbarkeit Ihres
              Unternehmens.
            </p>
          </Reveal>
          <Reveal variant="fade" delay={0.14}>
            <div className="hero-home-ctas mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="#alle-artikel"
                variant="primary"
                size="md"
                className="hero-home-cta w-full sm:w-auto"
              >
                Artikel entdecken
              </Button>
              <Button
                href={ratgeberContact.primaryHref}
                variant="secondary"
                size="md"
                className="hero-home-cta w-full border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                Kostenloses Erstgespräch
              </Button>
            </div>
          </Reveal>
        </HomeHeroFrame>

        {featured ? (
          <section className="border-b border-border bg-white" aria-labelledby="leseetipp">
            <div className="site-container py-14 sm:py-16 lg:py-20">
              <p
                id="leseetipp"
                className="text-xs font-medium uppercase tracking-[0.14em] text-brand"
              >
                Lesetipp
              </p>
              <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
                <Reveal variant="fade" className="lg:pr-4 xl:pr-6">
                  <div className="origin-center lg:scale-[1.05]">
                    <ArticleCover slug={featured.slug} variant="hero" />
                  </div>
                </Reveal>
                <Reveal variant="slide" delay={0.05}>
                  <p className="text-sm font-medium text-brand">
                    {getCategory(featured.category).label}
                  </p>
                  <p className="mt-2 text-sm text-ink-subtle">
                    {getReadingTime(featured)} Minuten Lesezeit
                  </p>
                  <h2 className="mt-3 text-balance font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    <Link
                      href={getArticlePath(featured)}
                      className="transition-colors hover:text-brand"
                    >
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                    {featured.description}
                  </p>
                  <p className="mt-6 text-sm text-ink-subtle">
                    Maik Schmidt ·{" "}
                    <time dateTime={featured.publishedAt}>
                      {formatGermanDate(featured.publishedAt)}
                    </time>
                  </p>
                  <Button
                    href={getArticlePath(featured)}
                    variant="primary"
                    size="md"
                    className="hero-home-cta group mt-8 rounded-full !shadow-[0_14px_32px_-12px_rgba(250,204,21,0.55)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      Artikel lesen
                      <ArrowRight
                        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </span>
                  </Button>
                </Reveal>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-b border-border bg-[#F6F7F9]" aria-labelledby="alle-ratgeber">
          <div className="site-container py-14 sm:py-16 lg:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
              Wissen für Unternehmen
            </p>
            <h2
              id="alle-ratgeber"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              Alle Ratgeberartikel
            </h2>
            <div className="mt-10">
              <RatgeberArticleGrid articles={articles} />
            </div>
          </div>
        </section>

        <ArticleAuthorBlock variant="section" />

        <ServiceContactSection content={ratgeberContact} />
      </main>
    </SiteShell>
  );
}