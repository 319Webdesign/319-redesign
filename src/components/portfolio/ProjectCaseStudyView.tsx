import { BeforeAfterCompare } from "@/components/home/BeforeAfterCompare";
import { ReferenceReview } from "@/components/home/reference/ReferenceReview";
import { CaseStudyHighlightVisual } from "@/components/portfolio/case-study/CaseStudyHighlightVisual";
import { ProjectDevicePreview } from "@/components/portfolio/ProjectDevicePreview";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { ServiceFeaturesSection } from "@/components/service/ServiceFeaturesSection";
import { Button } from "@/components/ui/Button";
import { homeReferenceProjects } from "@/data/home-references";
import { getPortfolioCaseStudy } from "@/data/portfolio-case-study";
import { getProjectDevicePreview } from "@/data/portfolio-device-assets";
import { portfolioOverviewOrder } from "@/data/portfolio-overview";
import {
  getListedPortfolioProjects,
  type PortfolioProject,
} from "@/data/projects";
import type { GoogleReview } from "@/lib/google-reviews";
import type { CaseStudyResultIcon } from "@/data/portfolio-case-study";
import { portfolioProjectQuelle } from "@/data/contact-sources";
import { buildContactUrl } from "@/lib/build-contact-url";
import { cn } from "@/lib/cn";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  LayoutGrid,
  MessageCircle,
  Package,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Clapperboard,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const resultIcons: Record<CaseStudyResultIcon, LucideIcon> = {
  sync: RefreshCw,
  layout: LayoutGrid,
  contact: MessageCircle,
  mobile: Smartphone,
  portfolio: Clapperboard,
  trust: ShieldCheck,
  products: Package,
};

function portfolioContactForProject(slug: string) {
  return {
    title: "Sie möchten ein ähnliches Projekt umsetzen?",
    lead: "Erzählen Sie mir von Ihrem Vorhaben. Gemeinsam finden wir eine Lösung, die zu Ihrem Unternehmen passt.",
    primaryLabel: "Kostenloses Erstgespräch",
    primaryHref: buildContactUrl({
      quelle: portfolioProjectQuelle(slug),
    }),
    whatsappLabel: "Per WhatsApp schreiben",
    trust: "Unverbindlich · Persönlich · Transparente Festpreise",
  } as const;
}

function resolveReview(
  reviews: GoogleReview[],
  reviewProjectId: string | undefined,
): GoogleReview | undefined {
  if (!reviewProjectId) return undefined;
  const config = homeReferenceProjects.find((p) => p.id === reviewProjectId);
  if (!config) return undefined;
  return reviews.find((entry) => {
    if (entry.author_name !== config.reviewMatch.authorName) return false;
    if (config.reviewMatch.textIncludes) {
      return entry.text?.includes(config.reviewMatch.textIncludes);
    }
    return Boolean(entry.text?.trim());
  });
}

function relatedProjects(currentSlug: string) {
  const listed = getListedPortfolioProjects();
  const bySlug = new Map(listed.map((p) => [p.slug, p]));
  const picks: PortfolioProject[] = [];
  for (const slug of portfolioOverviewOrder) {
    if (slug === currentSlug) continue;
    const p = bySlug.get(slug);
    if (p) picks.push(p);
    if (picks.length >= 2) break;
  }
  return picks;
}

export function ProjectCaseStudyView({
  project,
  reviews,
}: {
  project: PortfolioProject;
  reviews: GoogleReview[];
}) {
  const caseStudy = getPortfolioCaseStudy(project);
  const devices = getProjectDevicePreview(project.slug);
  const heroLead = caseStudy.heroLead ?? project.summary;
  const review = resolveReview(reviews, caseStudy.reviewProjectId);
  const more = relatedProjects(project.slug);
  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
          aria-hidden
        />
        <div className="site-container relative z-10 py-12 sm:py-14 lg:py-16">
          <nav aria-label="Brotkrumen" className="mb-8 text-sm text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Start
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/portfolio"
                  className="transition-colors hover:text-white"
                >
                  Portfolio
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white/80">{project.shortTitle}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="min-w-0 text-center lg:text-left">
              <p className="flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/80 lg:justify-start">
                <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
                {caseStudy.categoryLabel}
              </p>
              <h1 className="mt-4 font-display text-[2rem] font-medium leading-[1.1] tracking-tight text-white sm:text-[2.5rem] lg:text-[2.75rem]">
                {project.shortTitle}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
                {heroLead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                {project.liveUrl ? (
                  <Button
                    href={project.liveUrl}
                    variant="primary"
                    size="md"
                    className="group w-full sm:w-auto"
                  >
                    <span className="inline-flex items-center gap-2">
                      Website besuchen
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                        aria-hidden
                      />
                    </span>
                  </Button>
                ) : null}
                <Button
                  href="#projekt-showcase"
                  variant="secondary"
                  size="md"
                  className="group w-full border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <span className="inline-flex items-center gap-2">
                    Projekt entdecken
                    <ArrowRight
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Button>
              </div>
            </div>

            {devices ? (
              <div className="group/preview mx-auto w-full max-w-xl lg:max-w-none lg:scale-[1.03] lg:origin-center">
                <ProjectDevicePreview
                  desktop={devices.desktop}
                  mobile={devices.mobile}
                  priority
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white" aria-label="Projekt auf einen Blick">
        <div className="site-container py-8 sm:py-9">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-border">
            {caseStudy.atAGlance.map((item, index) => (
              <div
                key={item.label}
                className={cn(
                  "min-w-0",
                  index > 0 && "sm:pl-6",
                )}
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-brand-dark sm:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-border bg-bg">
        <div className="site-container py-10 md:py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                DIE AUFGABE
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-brand-dark sm:text-3xl">
                {caseStudy.taskHeadline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                {project.situation}
              </p>
            </div>
            <ul className="space-y-4 lg:pt-8">
              {caseStudy.taskGoals.map((goal) => (
                <li
                  key={goal}
                  className="flex gap-3 text-sm leading-relaxed text-ink sm:text-base"
                >
                  <Check
                    className="mt-0.5 size-5 shrink-0 text-cta"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="projekt-showcase"
        className="scroll-mt-20 border-b border-border bg-[#EEF2F7]"
      >
        <div className="site-container py-10 md:py-12 lg:py-16">
          {hasBeforeAfter ? (
            <BeforeAfterCompare
              before={project.beforeImage}
              after={project.afterImage}
              size="large"
            />
          ) : caseStudy.showcaseImage ? (
            <div className="overflow-hidden rounded-[20px] bg-white p-2 shadow-[0_24px_64px_-32px_rgba(15,23,42,0.28)] ring-1 ring-black/5 sm:p-3">
              <Image
                src={caseStudy.showcaseImage.src}
                alt={caseStudy.showcaseImage.alt}
                width={caseStudy.showcaseImage.width}
                height={caseStudy.showcaseImage.height}
                className="h-auto w-full rounded-2xl"
                sizes="(min-width: 1024px) 1120px, 92vw"
                priority
              />
            </div>
          ) : null}
        </div>
      </section>

      <ServiceFeaturesSection
        eyebrow="DIE LÖSUNG"
        title="Was die neue Website ausmacht."
        rows={caseStudy.featureRows}
      />

      {caseStudy.highlight ? (
        <section className="border-b border-border bg-brand-dark text-white">
          <div className="site-container py-8 md:py-10 lg:py-12">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                  {caseStudy.highlight.eyebrow}
                </p>
                <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                  {caseStudy.highlight.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-[1.0625rem]">
                  {caseStudy.highlight.description}
                </p>
              </div>
              <div className="min-w-0">
                <CaseStudyHighlightVisual highlight={caseStudy.highlight} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {review?.text?.trim() ? (
        <section className="border-b border-border bg-bg">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <ReferenceReview
              quote={review.text.trim()}
              authorName={review.author_name}
              companyName={project.shortTitle}
              density="compact"
            />
          </div>
        </section>
      ) : null}

      <section className="border-b border-border bg-[#F7F8FA]">
        <div className="site-container py-10 md:py-12 lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            DAS ERGEBNIS
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight text-brand-dark sm:text-[1.75rem]">
            {caseStudy.resultTitle}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {caseStudy.resultBullets.map((item) => {
              const Icon = resultIcons[item.icon];
              return (
                <li
                  key={item.text}
                  className="flex gap-3 rounded-2xl border border-border/80 bg-white p-5 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.2)]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/8 text-brand">
                    <Icon className="size-[1.125rem]" strokeWidth={2} aria-hidden />
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-brand-dark">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-b border-border bg-bg">
        <div className="site-container py-10 md:py-12 lg:py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-brand-dark">
            Weitere Projekte
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {more.map((item) => {
              const preview = getProjectDevicePreview(item.slug);
              const imgSrc = preview?.desktop.src ?? item.image.src;
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group overflow-hidden rounded-[20px] border border-border/80 bg-white shadow-[0_14px_40px_-28px_rgba(15,23,42,0.28)] transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_22px_52px_-26px_rgba(15,23,42,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-muted">
                    <Image
                      src={imgSrc}
                      alt=""
                      fill
                      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                      sizes="(min-width: 640px) 46vw, 92vw"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                      {item.industry}
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold text-brand-dark">
                      {item.shortTitle}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Projekt ansehen
                      <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand/25 underline-offset-4 hover:text-brand"
            >
              Alle Referenzen ansehen
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      <ServiceContactSection content={portfolioContactForProject(project.slug)} />
    </main>
  );
}