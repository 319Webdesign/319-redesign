"use client";

import { LegalBlocks } from "@/components/legal/LegalBlocks";
import { LegalCookieSettingsButton } from "@/components/legal/LegalCookieSettingsButton";
import { legalSectionId } from "@/components/legal/legal-section-id";
import { ArticleTableOfContents } from "@/components/ratgeber/ArticleTableOfContents";
import type { LegalSection } from "@/data/legal";
import Link from "next/link";

export function LegalDatenschutzBody({
  lead,
  sections,
}: {
  lead: string;
  sections: readonly LegalSection[];
}) {
  const toc = sections.map((section, index) => ({
    id: section.id ?? legalSectionId(section.title, index),
    title: section.title,
  }));

  return (
    <div className="site-container py-12 sm:py-14 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[16rem_minmax(0,1fr)]">
        <LegalStickyToc toc={toc} />

        <div className="min-w-0 lg:max-w-[48.75rem]">
          <ArticleTableOfContents entries={toc} mobileOnly />

          <p className="text-base leading-[1.7] text-ink-muted sm:text-lg">{lead}</p>
          <span className="mt-6 block">
            <LegalCookieSettingsButton />
          </span>

          <div className="mt-12 space-y-12 sm:space-y-14">
            {sections.map((section, index) => {
              const id = section.id ?? legalSectionId(section.title, index);
              return (
                <article
                  key={section.title}
                  id={id}
                  className="scroll-mt-28 border-t border-border pt-10 first:border-t-0 first:pt-0"
                >
                  <h2 className="font-display text-2xl font-medium tracking-tight text-brand-dark sm:text-[1.75rem]">
                    {section.title}
                  </h2>
                  <LegalBlocks blocks={section.blocks} className="mt-5" />
                </article>
              );
            })}
          </div>

          <p className="mt-14 border-t border-border pt-8 text-sm text-ink-muted">
            <Link
              href="/impressum"
              className="font-medium text-brand underline-offset-4 hover:underline"
            >
              Zum Impressum
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function LegalStickyToc({
  toc,
}: {
  toc: { id: string; title: string }[];
}) {
  return (
    <div className="hidden lg:sticky lg:top-28 lg:z-10 lg:block lg:self-start">
      <ArticleTableOfContents entries={toc} />
    </div>
  );
}