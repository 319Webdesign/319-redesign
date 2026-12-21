import { WebdesignQuoteConversion } from "@/components/analytics/WebdesignQuoteConversion";
import { HeroSection } from "@/components/home/HeroSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { InquiryActions } from "@/components/offers/InquiryActions";
import { WebsitePackagesSection } from "@/components/offers/WebsitePackagesSection";
import { FaqAccordion } from "@/components/ui";
import { inquiries } from "@/data/offers";
import {
  getWebdesignProjects,
  webdesignClosing,
  webdesignFaq,
  webdesignHero,
  webdesignProcess,
  webdesignProjectsSection,
  webdesignRelated,
} from "@/data/webdesign";
import Image from "next/image";
import Link from "next/link";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-motion hover:text-brand-dark";

export function WebdesignPage() {
  const projects = getWebdesignProjects();

  return (
    <SiteShell>
      <WebdesignQuoteConversion />
      <main>
        <HeroSection
          eyebrow={webdesignHero.eyebrow}
          headline={webdesignHero.headline}
          lead={webdesignHero.lead}
          primaryCta={webdesignHero.primaryCta}
          primaryHref={webdesignHero.primaryHref}
          secondaryCta="Referenzen ansehen"
          secondaryHref="/portfolio"
          showTrust={false}
          breadcrumbs={[
            { label: "Start", href: "/" },
            { label: "Leistungen", href: "/leistungen" },
            { label: "Webdesign" },
          ]}
        />

        <WebsitePackagesSection>
          <p>
            Für zwei Branchen gibt es eigene Seiten:{" "}
            <Link href="/webdesign-handwerker" className={textLink}>
              Webdesign für Handwerker
            </Link>{" "}
            und{" "}
            <Link href="/immobilienmakler-webdesign" className={textLink}>
              Webdesign für Immobilienmakler
            </Link>
            .
          </p>
        </WebsitePackagesSection>

        <section className="border-b border-border bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {webdesignProjectsSection.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              {webdesignProjectsSection.lead}
            </p>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {projects.map((project) => (
                <article key={project.href}>
                  <Link
                    href={project.href}
                    className="block overflow-hidden rounded-lg border border-border bg-bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="h-auto w-full"
                    />
                  </Link>
                  <p className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-brand">
                    {project.industry}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
                    <Link
                      href={project.href}
                      className="transition-motion hover:text-brand"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {project.result}
                  </p>
                  <p className="mt-3">
                    <Link href={project.href} className={textLink}>
                      Projekt ansehen
                    </Link>
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-8">
              <Link href={webdesignProjectsSection.ctaHref} className={textLink}>
                {webdesignProjectsSection.ctaLabel}
              </Link>
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-brand-soft">
          <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {webdesignProcess.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              {webdesignProcess.lead}
            </p>
            <ol className="mt-8 grid gap-6 lg:grid-cols-3">
              {webdesignProcess.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-lg border border-brand/15 bg-bg px-5 py-5"
                >
                  <p className="font-display text-sm tabular-nums text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Häufige Fragen
            </h2>
            <div className="mt-6">
              <FaqAccordion items={[...webdesignFaq]} />
            </div>
          </div>
        </section>

        <section className="bg-brand px-6 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-balance font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {webdesignClosing.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
              {webdesignClosing.lead}
            </p>
            <div className="mt-8 flex justify-center">
              <InquiryActions
                inquiry={inquiries.webdesign}
                tone="dark"
                className="w-full justify-center sm:w-auto"
              />
            </div>

            <div className="mt-12 border-t border-white/15 pt-8">
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] text-white/55">
                {webdesignRelated.title}
              </h3>
              <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {webdesignRelated.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white transition-motion hover:border-white hover:bg-white/15"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
