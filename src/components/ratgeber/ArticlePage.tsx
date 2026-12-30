import { ArticleAuthorBlock } from "@/components/ratgeber/ArticleAuthorBlock";
import { ArticleBlocks } from "@/components/ratgeber/ArticleBlocks";
import { ArticleCard } from "@/components/ratgeber/ArticleCard";
import { ArticleCover } from "@/components/ratgeber/illustrations/ArticleCover";
import { ArticleInlineContact } from "@/components/ratgeber/ArticleInlineContact";
import { ArticleKeyTakeaways } from "@/components/ratgeber/ArticleKeyTakeaways";
import { ArticleTableOfContents } from "@/components/ratgeber/ArticleTableOfContents";
import { HomeHeroFrame } from "@/components/home/HomeHeroFrame";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import type { ServiceContactContent } from "@/components/service/ServiceContactSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import {
  articleContactHref,
  formatGermanDate,
  getCategory,
  getReadingTime,
  getRelatedArticles,
  ratgeberPath,
  type RatgeberArticle,
  type RatgeberSection,
} from "@/data/ratgeber";
import { lokaleSeoHeroAsideClassName, lokaleSeoHeroCopyClassName, lokaleSeoHeroGridClassName, lokaleSeoHeroSectionClassName } from "@/data/lokale-seo-page";
import { siteConfig } from "@/data/site";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function splitSections(sections: RatgeberSection[]) {
  const fazit = sections.find((s) => s.id === "fazit");
  const body = sections.filter((s) => s.id !== "fazit");
  return { body, fazit };
}

function articleEndContact(article: RatgeberArticle): ServiceContactContent {
  const primaryHref =
    article.cta.primaryHref ??
    articleContactHref(
      article.slug,
      article.category === "seo"
        ? "seo"
        : article.category === "website-relaunch"
          ? "relaunch"
          : "webdesign",
    );

  return {
    title: article.cta.title,
    lead: article.cta.lead,
    primaryLabel: article.cta.primaryLabel,
    primaryHref,
    whatsappLabel: "Per WhatsApp schreiben",
    trust: "Persönlich · Unverbindlich · Aus Trebur für Rhein-Main",
  };
}

export function ArticlePage({ article }: { article: RatgeberArticle }) {
  const category = getCategory(article.category);
  const readingTime = getReadingTime(article);
  const related = getRelatedArticles(article);
  const { body, fazit } = splitSections(article.sections);
  const inlineCta = article.inArticleCta;

  const toc = [
    { id: "das-wichtigste", title: "Das Wichtigste in Kürze" },
    ...body.map((s) => ({ id: s.id, title: s.title })),
    ...(fazit ? [{ id: fazit.id, title: fazit.title }] : []),
    { id: "haeufige-fragen", title: "Häufige Fragen" },
    { id: "quellen", title: "Quellen und weiterführende Informationen" },
  ];

  return (
    <SiteShell>
      <main>
        <header>
          <HomeHeroFrame
            showProjectShowcase={false}
            copyClassName={`${lokaleSeoHeroCopyClassName} hero-home-copy`}
            asideGridClassName={lokaleSeoHeroGridClassName}
            asideColumnClassName={lokaleSeoHeroAsideClassName}
            sectionClassName={lokaleSeoHeroSectionClassName}
            aside={<ArticleCover slug={article.slug} variant="hero" />}
          >
            <nav aria-label="Brotkrumen" className="mb-6 text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition-motion hover:text-white">
                    Start
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={ratgeberPath} className="transition-motion hover:text-white">
                    Ratgeber
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="line-clamp-1 text-white/85">{category.label}</li>
              </ol>
            </nav>

            <Link
              href={ratgeberPath}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70 transition-motion hover:text-white"
            >
              {category.label}
            </Link>
            <h1 className="mt-4 text-balance font-display text-[2rem] font-medium leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {article.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {article.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-white/75">
              <Link
                href="/uber-mich"
                className="flex items-center gap-3 transition-motion hover:text-white"
              >
                <Image
                  src="/maik.webp"
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover ring-2 ring-white/20"
                />
                <span>
                  <span className="block font-medium text-white">Maik Schmidt</span>
                  <span className="block text-xs text-white/65">{siteConfig.name}</span>
                </span>
              </Link>
              <span>
                <time dateTime={article.publishedAt}>
                  {formatGermanDate(article.publishedAt)}
                </time>
              </span>
              {article.updatedAt && article.updatedAt !== article.publishedAt ? (
                <span>
                  Aktualisiert{" "}
                  <time dateTime={article.updatedAt}>
                    {formatGermanDate(article.updatedAt)}
                  </time>
                </span>
              ) : null}
              <span>{readingTime} Min. Lesezeit</span>
            </div>
          </HomeHeroFrame>
        </header>

        <div className="border-b border-border bg-white">
          <div className="site-container py-12 sm:py-14 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[16.25rem_minmax(0,1fr)]">
              <div className="hidden lg:sticky lg:top-28 lg:z-10 lg:self-start lg:block">
                <ArticleTableOfContents entries={toc} />
              </div>

              <div className="min-w-0 lg:max-w-[48.75rem]">
                <ArticleTableOfContents entries={toc} mobileOnly />

                <section id="das-wichtigste" className="scroll-mt-28">
                  <ArticleKeyTakeaways items={article.keyTakeaways} />
                </section>

                {body.map((section) => (
                  <div key={section.id}>
                    <section
                      id={section.id}
                      aria-labelledby={`${section.id}-titel`}
                      className="mt-12 scroll-mt-28 sm:mt-14"
                    >
                      <h2
                        id={`${section.id}-titel`}
                        className="text-balance font-display text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]"
                      >
                        {section.title}
                      </h2>
                      <div className="mt-6">
                        <ArticleBlocks blocks={section.blocks} />
                      </div>
                    </section>
                    {inlineCta?.afterSectionId === section.id ? (
                      <div className="mt-8">
                        <ArticleInlineContact
                          text={inlineCta.text}
                          buttonLabel={inlineCta.buttonLabel}
                          href={inlineCta.href}
                        />
                      </div>
                    ) : null}
                  </div>
                ))}

                {fazit ? (
                  <section
                    id={fazit.id}
                    aria-labelledby={`${fazit.id}-titel`}
                    className="mt-14 scroll-mt-28"
                  >
                    <h2
                      id={`${fazit.id}-titel`}
                      className="text-balance font-display text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]"
                    >
                      {fazit.title}
                    </h2>
                    <div className="mt-6">
                      <ArticleBlocks blocks={fazit.blocks} />
                    </div>
                  </section>
                ) : null}

                <section
                  id="haeufige-fragen"
                  aria-labelledby="haeufige-fragen-titel"
                  className="mt-16 scroll-mt-28"
                >
                  <h2
                    id="haeufige-fragen-titel"
                    className="font-display text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]"
                  >
                    Häufige Fragen
                  </h2>
                  <div className="mt-6">
                    <FaqAccordion items={article.faq} />
                  </div>
                </section>

                <section id="quellen" aria-labelledby="quellen-titel" className="mt-14 scroll-mt-28">
                  <h2
                    id="quellen-titel"
                    className="font-display text-xl font-medium text-ink sm:text-2xl"
                  >
                    Quellen und weiterführende Informationen
                  </h2>
                  <ol className="mt-5 space-y-2.5 text-sm sm:text-base">
                    {article.sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1.5 font-medium text-brand underline-offset-4 hover:underline"
                        >
                          {source.label}
                          <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>

                <ArticleAuthorBlock variant="compact" />
              </div>
            </div>
          </div>
        </div>

        <RelatedLinks
          eyebrow="Passende Leistungen"
          title="Wenn Sie das Thema angehen möchten"
          items={article.relatedServices}
          className="border-t"
        />

        {related.length > 0 ? (
          <section className="border-b border-border bg-[#F6F7F9]">
            <div className="site-container py-14 sm:py-16">
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Weitere Ratgeberartikel
              </h2>
              <ul className="mt-8 grid gap-8 sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <ArticleCard article={item} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <ServiceContactSection content={articleEndContact(article)} />
      </main>
    </SiteShell>
  );
}