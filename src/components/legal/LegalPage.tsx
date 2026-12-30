import { HomeHeroFrame } from "@/components/home/HomeHeroFrame";
import { LegalBlocks, LegalDefinitionGrid } from "@/components/legal/LegalBlocks";
import { LegalDatenschutzBody } from "@/components/legal/LegalDatenschutzBody";
import { legalSectionId } from "@/components/legal/legal-section-id";
import { SiteShell } from "@/components/layout/SiteShell";
import type { LegalPageContent } from "@/data/legal";
import { lokaleSeoHeroCopyClassName, lokaleSeoHeroSectionClassName } from "@/data/lokale-seo-page";
import Link from "next/link";

export function LegalPage({ content }: { content: LegalPageContent }) {
  const isDatenschutz = content.path === "/datenschutz";

  return (
    <SiteShell>
      <main id="inhalt">
        <HomeHeroFrame
          showProjectShowcase={false}
          copyClassName={`${lokaleSeoHeroCopyClassName} hero-home-copy !max-w-3xl`}
          sectionClassName={`${lokaleSeoHeroSectionClassName} border-b border-border`}
          containerClassName="!items-start !py-10 sm:!py-12 lg:!min-h-0 lg:!py-14 xl:!py-16"
        >
          <nav aria-label="Brotkrumen" className="mb-5 text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-motion hover:text-white">
                  Start
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white/85">{content.breadcrumbLabel}</li>
            </ol>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-sm">
            {content.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-balance font-display text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {content.lead}
          </p>
        </HomeHeroFrame>

        <section className="bg-white">
          {isDatenschutz ? (
            <LegalDatenschutzBody lead={content.datenschutzIntro ?? content.lead} sections={content.sections} />
          ) : (
            <ImpressumBody content={content} />
          )}
        </section>
      </main>
    </SiteShell>
  );
}

function ImpressumBody({ content }: { content: LegalPageContent }) {
  return (
    <div className="site-container py-12 sm:py-14 lg:py-16">
      <ImpressumHeaderGrid content={content} />

      <ImpressumSections content={content} />

      <p className="mt-14 border-t border-border pt-8 text-sm text-ink-muted">
        <Link
          href="/datenschutz"
          className="font-medium text-brand underline-offset-4 hover:underline"
        >
          Zur Datenschutzerklärung
        </Link>
      </p>
    </div>
  );
}

function ImpressumHeaderGrid({ content }: { content: LegalPageContent }) {
  const grid = content.impressumGrid;
  if (!grid) return null;
  return (
    <LegalDefinitionGrid
      leftTitle={grid.companyTitle}
      leftRows={grid.companyRows}
      rightTitle={grid.contactTitle}
      rightRows={grid.contactRows}
    />
  );
}

function ImpressumSections({ content }: { content: LegalPageContent }) {
  return <ImpressumSectionsList sections={content.sections} />;
}

function ImpressumSectionsList({
  sections,
}: {
  sections: LegalPageContent["sections"];
}) {
  return (
    <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
      {sections.map((section, index) => {
        const id = section.id ?? legalSectionId(section.title, index);
        return (
          <article
            key={section.title}
            id={id}
            className="border-t border-border pt-10 first:border-t-0 first:pt-0"
          >
            <h2 className="font-display text-2xl font-medium tracking-tight text-brand-dark sm:text-[1.75rem]">
              {section.title}
            </h2>
            <LegalBlocks blocks={section.blocks} className="mt-5" />
          </article>
        );
      })}
    </div>
  );
}