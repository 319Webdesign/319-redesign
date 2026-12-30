import { HeroGoogleRating } from "@/components/home/HeroGoogleRating";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServiceContactSection } from "@/components/service/ServiceContactSection";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Testimonial } from "@/components/ui/Testimonial";
import {
  homeReferenceProjects,
  resolveHomeReferenceSlides,
} from "@/data/home-references";
import {
  getUeberMichProjectCards,
  ueberMichBrand,
  ueberMichContact,
  ueberMichFaq,
  ueberMichHero,
  ueberMichProjectsSection,
  ueberMichStory,
  ueberMichTestimonialsSection,
  ueberMichWorkStyle,
} from "@/data/ueber-mich";
import { siteConfig } from "@/data/site";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { cn } from "@/lib/cn";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  MessagesSquare,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const workStyleIcons: LucideIcon[] = [UserRound, MessagesSquare, Handshake];

function UeberMichPortrait() {
  const { portrait } = ueberMichHero;
  return (
    <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-md">
      <div
        className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-[88%] w-[72%] rounded-[22px] bg-[#1b4f8c]/45 blur-[1px]"
        aria-hidden
      />
      <div className="overflow-hidden rounded-[20px] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          className="h-auto w-full object-cover object-top"
          sizes="(max-width: 1024px) 72vw, 380px"
          priority
        />
      </div>
    </div>
  );
}

function WorkStyleIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="relative shrink-0 lg:mb-3.5" aria-hidden>
      <span
        className="pointer-events-none absolute left-2 top-2 size-8 rounded-full bg-[color-mix(in_srgb,var(--color-cta)_24%,white)]"
        aria-hidden
      />
      <Icon className="relative z-[1] size-9 stroke-[1.5] text-brand-dark sm:size-10" />
    </div>
  );
}

export function UeberMichPage({
  reviewsData,
}: {
  reviewsData: GoogleReviewsResponse;
}) {
  const projects = getUeberMichProjectCards();
  const { slides: referenceSlides } = resolveHomeReferenceSlides(
    reviewsData.reviews,
  );
  const testimonialSlides = homeReferenceProjects
    .map((config) => {
      const match = referenceSlides.find((slide) => slide.id === config.id);
      return match ? { config, review: match.review } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <SiteShell>
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="hero-home-bg pointer-events-none absolute inset-0 z-0" aria-hidden />
          <div className="hero-home-glow pointer-events-none absolute inset-0 z-0" aria-hidden />
          <div className="site-container relative z-10 flex min-h-[23.75rem] flex-col justify-center py-10 sm:min-h-[26rem] sm:py-12 lg:min-h-[28.75rem] lg:py-14">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div className="order-2 text-center lg:order-1 lg:text-left">
          <nav aria-label="Brotkrumen" className="mb-6 text-sm text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Start
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white/80">Über mich</li>
            </ol>
          </nav>

          <div className="hero-home-rating relative z-10 mx-auto lg:mx-0">
            <HeroGoogleRating prefetched={reviewsData} />
          </div>

          <p className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/80 lg:justify-start">
            <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
            {ueberMichHero.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-white sm:text-[2.5rem] lg:text-[2.75rem]">
            {ueberMichHero.titleLine1}
            <span className="mt-2 block text-pretty">
              {ueberMichHero.titleLine2}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
            {ueberMichHero.lead}
          </p>

          <div className="hero-home-ctas mx-auto mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4 lg:mx-0 lg:justify-start">
            <Button
              href={ueberMichHero.primaryHref}
              variant="primary"
              size="md"
              className="hero-home-cta group w-full shrink-0 sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                {ueberMichHero.primaryCta}
                <ArrowRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Button>
            <Button
              href={ueberMichHero.secondaryHref}
              variant="secondary"
              size="md"
              className="hero-home-cta group w-full shrink-0 border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                {ueberMichHero.secondaryCta}
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Button>
          </div>
              </div>
              <div className="order-1 lg:order-2">
                <UeberMichPortrait />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <HomeSectionHeader
                  eyebrow={ueberMichStory.eyebrow}
                  title={ueberMichStory.title}
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                  {ueberMichStory.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <ol className="relative space-y-8 before:absolute before:bottom-3 before:left-[0.4375rem] before:top-3 before:w-px before:bg-border sm:before:left-[0.5rem]">
                {ueberMichStory.timeline.map((item) => (
                  <li
                    key={item.year}
                    className="relative pl-7 sm:pl-8"
                  >
                    <span
                      className="absolute left-0 top-[0.35rem] size-[0.6875rem] rounded-full bg-cta ring-4 ring-white"
                      aria-hidden
                    />
                    <p className="font-display text-lg font-semibold leading-tight tracking-tight text-brand-dark">
                      {item.year}
                    </p>
                    <p className="mt-1.5 font-display text-base font-semibold leading-snug text-brand-dark">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-b border-white/10 bg-brand-dark text-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
            aria-hidden
          />
          <div className="site-container relative z-10 py-10 md:py-12 lg:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="flex flex-col justify-center text-center lg:text-left">
                <p
                  className="font-display font-medium leading-[0.9] tracking-tight"
                  aria-label="Postleitzahl 64319 Pfungstadt"
                >
                  <span className="text-[clamp(3.25rem,11vw,6.5rem)] text-[#6b9cc4] lg:text-[clamp(5rem,7.5vw,8.125rem)]">
                    64
                  </span>
                  <span className="text-[clamp(3.25rem,11vw,6.5rem)] text-cta lg:text-[clamp(5rem,7.5vw,8.125rem)]">
                    319
                  </span>
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/55">
                  {ueberMichBrand.plzSuffix}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                  {ueberMichBrand.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {ueberMichBrand.title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-white/80 sm:text-[1.0625rem]">
                  {ueberMichBrand.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                  ))}
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-white sm:text-[1.375rem]">
                  {ueberMichBrand.regionHeadline}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-[1.0625rem]">
                  {ueberMichBrand.regionText}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold">
                  {ueberMichBrand.regionLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/90 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <HomeSectionHeader
              eyebrow={ueberMichWorkStyle.eyebrow}
              title={ueberMichWorkStyle.title}
            />
            <ul className="mt-10 grid list-none gap-0 lg:mt-11 lg:grid-cols-3 lg:divide-x lg:divide-border">
              {ueberMichWorkStyle.columns.map((column, index) => {
                const Icon = workStyleIcons[index] ?? UserRound;
                return (
                  <li
                    key={column.number}
                    className={cn(
                      "border-b border-border py-7 last:border-b-0 lg:border-b-0 lg:py-0",
                      index === 0 && "lg:pr-10 xl:pr-12",
                      index === 1 && "lg:px-10 xl:px-12",
                      index === 2 && "lg:pl-10 xl:pl-12",
                    )}
                  >
                    <p className="text-xs font-semibold tabular-nums tracking-[0.12em] text-ink-subtle">
                      {column.number}
                    </p>
                    <div className="mt-4 flex items-start gap-4 lg:block">
                      <WorkStyleIcon icon={Icon} />
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.25rem] font-semibold leading-snug tracking-tight text-brand-dark sm:text-[1.375rem]">
                          {column.title}
                        </h3>
                        <p className="mt-3 text-pretty text-base leading-[1.6] text-ink-muted sm:text-[1.0625rem]">
                          {column.text}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="border-b border-border bg-[#F7F8FA]">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <HomeSectionHeader
              eyebrow={ueberMichProjectsSection.eyebrow}
              title={ueberMichProjectsSection.title}
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={project.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-border/80 bg-white shadow-[0_14px_40px_-28px_rgba(15,23,42,0.28)] transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_22px_52px_-26px_rgba(15,23,42,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-muted">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                      {project.industry}
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold text-brand-dark">
                      {project.title}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {project.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Projekt entdecken
                      <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-center">
              <Link
                href={ueberMichProjectsSection.ctaHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand/25 underline-offset-4 hover:text-brand"
              >
                {ueberMichProjectsSection.ctaLabel}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>

        {testimonialSlides.length > 0 ? (
          <section className="border-b border-border bg-white">
            <div className="site-container py-10 md:py-12 lg:py-14">
              <HomeSectionHeader
                eyebrow={ueberMichTestimonialsSection.eyebrow}
                title={ueberMichTestimonialsSection.title}
              />
              <div className="mt-8 grid gap-6 lg:grid-cols-3 lg:items-stretch">
                {testimonialSlides.map(({ config, review }) => (
                  <div
                    key={config.id}
                    className="flex h-full min-h-0 rounded-2xl border border-border/80 bg-[#fafbfc] p-6 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.16)]"
                  >
                    <Testimonial
                      quote={review.text?.trim() ?? ""}
                      name={review.author_name}
                      company={config.name}
                      rating={review.rating}
                      relativeTime={review.relative_time_description}
                      photoUrl={review.profile_photo_url}
                      collapseAt={200}
                      cardLayout
                      className="border-t-0 pt-0"
                    />
                  </div>
                ))}
              </div>
              <p className="mt-8 text-center">
                <Link
                  href={siteConfig.googleMapsReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                >
                  {ueberMichTestimonialsSection.googleLinkLabel} →
                </Link>
              </p>
            </div>
          </section>
        ) : null}

        <section className="border-b border-border bg-white">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <HomeSectionHeader
              eyebrow="Häufige Fragen"
              title="Kurz beantwortet."
            />
            <div className="mt-8 max-w-3xl">
              <FaqAccordion items={[...ueberMichFaq]} />
            </div>
          </div>
        </section>

        <ServiceContactSection content={ueberMichContact} />
      </main>
    </SiteShell>
  );
}