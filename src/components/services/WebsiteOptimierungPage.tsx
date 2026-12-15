import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  CtaBlock,
  FaqAccordion,
  RelatedLinks,
  Reveal,
  SectionHeader,
} from "@/components/ui";
import {
  websiteOptimierungCases,
  websiteOptimierungClosing,
  websiteOptimierungExample,
  websiteOptimierungExampleId,
  websiteOptimierungFaq,
  websiteOptimierungFaqTitle,
  websiteOptimierungHero,
  websiteOptimierungOffer,
  websiteOptimierungOfferId,
  websiteOptimierungProcess,
  websiteOptimierungRelated,
  websiteOptimierungReference,
  websiteOptimierungTitle,
} from "@/data/website-optimierung";
import { getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import Image from "next/image";
import Link from "next/link";

const frameShadow =
  "shadow-[0_20px_50px_rgba(15,23,42,0.12),0_8px_20px_rgba(15,23,42,0.08)]";

export function WebsiteOptimierungPage() {
  const mager = getProjectBySlug(websiteOptimierungReference.projectSlug);

  return (
    <SiteShell>
      <main>
        <HeroSection
          headline={websiteOptimierungHero.headline}
          lead={websiteOptimierungHero.lead}
          primaryCta={websiteOptimierungHero.primaryCta}
          primaryHref={websiteOptimierungHero.primaryHref}
          secondaryCta={websiteOptimierungHero.secondaryCta}
          secondaryHref={websiteOptimierungHero.secondaryHref}
          showTrust={false}
          breadcrumbs={[
            { label: "Start", href: "/" },
            { label: "Leistungen", href: "/leistungen" },
            { label: websiteOptimierungTitle },
          ]}
        />

        <section className="border-b border-border bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <Reveal variant="slide">
              <SectionHeader
                title={websiteOptimierungCases.title}
                lead={websiteOptimierungCases.lead}
              />
            </Reveal>
            <div className="mt-14">
              {websiteOptimierungCases.items.map((item, index) => (
                <Reveal key={item.title} variant="slide" delay={index * 0.05}>
                  <article className="border-t border-border py-10 last:border-b lg:py-12">
                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-4">
                        <p className="font-display text-sm tabular-nums text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-3 max-w-xs font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>
                      <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                        <div>
                          <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                            Ausgangslage
                          </p>
                          <p className="mt-2 text-base leading-relaxed text-ink-muted">
                            {item.problem}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                            Änderung
                          </p>
                          <p className="mt-2 text-base leading-relaxed text-ink-muted">
                            {item.change}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                            Nutzen
                          </p>
                          <p className="mt-2 text-base leading-relaxed text-ink-muted">
                            {item.benefit}
                          </p>
                        </div>
                        {"example" in item && item.example ? (
                          <p className="text-base leading-relaxed text-ink-subtle sm:col-span-3">
                            {item.example}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal variant="fade" delay={0.08}>
              <div className="mt-12 max-w-3xl space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                <p>{websiteOptimierungCases.feasibility}</p>
                <p>{websiteOptimierungCases.region}</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id={websiteOptimierungOfferId}
          tabIndex={-1}
          className="scroll-mt-24 border-b border-border bg-bg-soft outline-none"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal variant="slide">
                  <SectionHeader title={websiteOptimierungOffer.title} />
                </Reveal>
                <Reveal variant="slide" delay={0.06}>
                  <p className="mt-6 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    {websiteOptimierungOffer.price}
                  </p>
                  <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                    {websiteOptimierungOffer.note}
                  </p>
                  <div className="mt-8">
                    <Button
                      href={websiteOptimierungOffer.ctaHref}
                      variant="secondary"
                      size="md"
                      className="w-full sm:w-auto"
                    >
                      {websiteOptimierungOffer.cta}
                    </Button>
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <Reveal variant="slide" delay={0.08}>
                  <div className="rounded-lg border border-border bg-bg p-6 sm:p-8">
                    <h3 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
                      {websiteOptimierungOffer.includesLabel}
                    </h3>
                    <ul className="mt-5 space-y-4">
                      {websiteOptimierungOffer.includes.map((item) => (
                        <li
                          key={item}
                          className="border-t border-border pt-4 text-base leading-relaxed text-ink-muted first:border-t-0 first:pt-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section
          id={websiteOptimierungExampleId}
          tabIndex={-1}
          className="scroll-mt-24 border-b border-border bg-bg-soft outline-none"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <Reveal variant="slide">
              <SectionHeader title={websiteOptimierungExample.title} />
            </Reveal>
            <Reveal variant="fade" delay={0.04}>
              <p className="mt-6 text-sm font-medium uppercase tracking-[0.12em] text-brand">
                {websiteOptimierungExample.badge}
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-subtle sm:text-lg">
                {websiteOptimierungExample.note}
              </p>
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
              {websiteOptimierungExample.parts.map((part, index) => (
                <Reveal key={part.title} variant="slide" delay={index * 0.05}>
                  <div className="border-t border-border-strong pt-6">
                    <h3 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
                      {part.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
                      {part.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {mager ? (
              <Reveal variant="slide" delay={0.06}>
                <div className="mt-16 grid items-center gap-8 border-t border-border-strong pt-12 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-5">
                    <div
                      className={cn(
                        "overflow-hidden rounded-lg border border-border-strong bg-bg",
                        frameShadow,
                      )}
                    >
                      <Image
                        src={mager.image.src}
                        alt={mager.image.alt}
                        width={mager.image.width}
                        height={mager.image.height}
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="h-auto w-full"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                      {websiteOptimierungReference.title}
                    </h3>
                    <p className="mt-3 text-sm text-ink-subtle">
                      Projektart: {mager.projectType}
                    </p>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                      {websiteOptimierungReference.text}
                    </p>
                    <div className="mt-6">
                      <Button
                        href={mager.href}
                        variant="secondary"
                        size="md"
                        className="w-full sm:w-auto"
                      >
                        {websiteOptimierungReference.linkLabel}
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>

        <ProcessSection
          eyebrow={false}
          title={websiteOptimierungProcess.title}
          lead={websiteOptimierungProcess.lead}
          steps={websiteOptimierungProcess.steps.map((step) => ({
            title: step.title,
            description: step.text,
          }))}
          showCta={false}
          footer={
            <p className="max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
              {websiteOptimierungProcess.relaunchBefore}{" "}
              <Link
                href={websiteOptimierungProcess.relaunchLink.href}
                className="font-medium text-white underline underline-offset-4 transition-motion hover:text-cta"
              >
                {websiteOptimierungProcess.relaunchLink.label}
              </Link>
            </p>
          }
        />

        <RelatedLinks
          eyebrow={websiteOptimierungRelated.eyebrow}
          title={websiteOptimierungRelated.title}
          lead={websiteOptimierungRelated.lead}
          items={websiteOptimierungRelated.items}
        />

        <section className="border-b border-border bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <Reveal variant="slide">
              <SectionHeader title={websiteOptimierungFaqTitle} />
            </Reveal>
            <Reveal variant="slide" delay={0.08}>
              <div className="mt-12">
                <FaqAccordion items={websiteOptimierungFaq} />
              </div>
            </Reveal>
          </div>
        </section>

        <CtaBlock
          title={websiteOptimierungClosing.title}
          lead={websiteOptimierungClosing.lead}
          primaryLabel={websiteOptimierungClosing.cta}
          primaryHref={websiteOptimierungClosing.ctaHref}
          whatsappHref={siteConfig.whatsappHref}
          phoneHref={siteConfig.phoneHref}
          phoneLabel={siteConfig.phone}
        />
      </main>
    </SiteShell>
  );
}
