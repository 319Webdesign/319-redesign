import { HeroGoogleRating } from "@/components/home/HeroGoogleRating";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ContactForm } from "@/components/kontakt/ContactForm";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Testimonial } from "@/components/ui/Testimonial";
import {
  homeReferenceProjects,
  resolveHomeReferenceSlides,
} from "@/data/home-references";
import {
  kontaktClosing,
  kontaktFaq,
  kontaktHero,
  kontaktNextSteps,
  kontaktPerson,
  kontaktTestimonialsSection,
  type KontaktFormPrefill,
} from "@/data/kontakt";
import { inquiries, inquiryEmail } from "@/data/offers";
import { siteConfig } from "@/data/site";
import type { GoogleReviewsResponse } from "@/lib/google-reviews";
import { cn } from "@/lib/cn";
import {
  Check,
  ClipboardList,
  FileText,
  Mail,
  MessagesSquare,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const nextStepIcons = [ClipboardList, MessagesSquare, FileText] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97.99-3.61-.24-.37a9.78 9.78 0 0 1-1.5-5.22c0-5.4 4.4-9.8 9.82-9.8a9.73 9.73 0 0 1 6.93 2.87 9.73 9.73 0 0 1 2.87 6.93c0 5.41-4.4 9.81-9.81 9.81m8.35-18.16A11.78 11.78 0 0 0 12.04 0C5.47 0 .12 5.35.12 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.5-8.42" />
    </svg>
  );
}

function KontaktHeroIntro({ compact }: { compact?: boolean }) {
  return (
  <div>
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
      {kontaktHero.eyebrow}
    </p>
    <h1
      className={cn(
        "mt-3 font-display font-medium leading-[1.12] tracking-tight text-white",
        compact
          ? "text-[1.625rem] sm:text-3xl"
          : "text-[2rem] sm:text-4xl lg:text-[2.75rem]",
      )}
    >
      {kontaktHero.headlineLine1}
      <br />
      {kontaktHero.headlineLine2}
    </h1>
    <p
      className={cn(
        "mt-4 leading-relaxed text-white/78",
        compact ? "text-base" : "max-w-xl text-base sm:text-lg",
      )}
    >
      {kontaktHero.lead}
    </p>
  </div>
  );
}

function KontaktPersonBlock() {
  const whatsappHref = `${siteConfig.whatsappHref}?text=${encodeURIComponent(inquiries.allgemein.whatsappText)}`;
  const link = "text-white transition-motion hover:text-cta";

  return (
    <div className="text-white">
      <div className="flex items-center gap-4">
        <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 sm:size-[5.25rem]">
          <Image
            src={kontaktPerson.portrait.src}
            alt={kontaktPerson.portrait.alt}
            fill
            sizes="88px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="font-display text-lg font-medium tracking-tight text-white">
            {kontaktPerson.name}
          </p>
          <p className="text-sm text-white/70">{kontaktPerson.role}</p>
        </div>
      </div>

      <ul className="mt-6 space-y-3 text-sm text-white sm:text-base">
        <li>
          <a
            href={siteConfig.phoneHref}
            className={cn("inline-flex min-h-11 items-center gap-3 font-medium", link)}
          >
            <Phone className="size-[1.125rem] shrink-0 opacity-90" aria-hidden />
            {siteConfig.phone}
          </a>
        </li>
        <li>
          <a
            href={`mailto:${inquiryEmail}`}
            className={cn("inline-flex min-h-11 items-center gap-3 break-all font-medium", link)}
          >
            <Mail className="size-[1.125rem] shrink-0 opacity-90" aria-hidden />
            {inquiryEmail}
          </a>
        </li>
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("inline-flex min-h-11 items-center gap-3 font-medium", link)}
          >
            <WhatsAppIcon className="size-[1.125rem] shrink-0 text-[#25D366]" />
            WhatsApp
          </a>
        </li>
      </ul>

      <ul className="mt-6 space-y-2.5">
        {kontaktHero.trust.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 text-sm text-white/85 sm:text-[0.9375rem]"
          >
            <Check
              className="size-4 shrink-0 text-cta"
              strokeWidth={2.5}
              aria-hidden
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function KontaktPage({
  reviewsData,
  formPrefill,
}: {
  reviewsData: GoogleReviewsResponse;
  formPrefill: KontaktFormPrefill;
}) {
  const { slides: referenceSlides } = resolveHomeReferenceSlides(
    reviewsData.reviews,
  );
  const testimonialSlides = homeReferenceProjects
    .map((config) => {
      const match = referenceSlides.find((slide) => slide.id === config.id);
      return match ? { config, review: match.review } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const whatsappHref = `${siteConfig.whatsappHref}?text=${encodeURIComponent(inquiries.allgemein.whatsappText)}`;

  return (
    <SiteShell>
      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            className="hero-home-bg pointer-events-none absolute inset-0 z-0"
            aria-hidden
          />
          <div
            className="hero-home-glow pointer-events-none absolute inset-0 z-0"
            aria-hidden
          />

          <div className="site-container relative z-10 py-8 md:py-10 lg:py-12">
            <nav
              aria-label="Brotkrumen"
              className="text-sm text-white/55"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="transition-motion hover:text-white"
                  >
                    Start
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-white/80">Kontakt</li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-col lg:mt-8 lg:grid lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:items-start lg:gap-8 xl:gap-10">
              <div className="order-1 lg:hidden">
                <KontaktHeroIntro compact />
              </div>

              <div className="order-2 mt-6 lg:order-none lg:col-start-2 lg:row-span-2 lg:mt-0 lg:row-start-1 lg:sticky lg:top-24">
                <ContactForm
                  key={`${formPrefill.initialServices.join("-")}-${formPrefill.paket?.id ?? ""}-${formPrefill.quelle ?? ""}`}
                  initialServices={formPrefill.initialServices}
                  campaignDetail={formPrefill.campaignDetail}
                  messagePlaceholder={formPrefill.messagePlaceholder}
                  initialPaket={formPrefill.paket}
                  quelle={formPrefill.quelle}
                  leistungParam={formPrefill.leistungParam}
                />
              </div>

              <div className="order-3 mt-10 hidden space-y-6 lg:order-none lg:col-start-1 lg:row-start-1 lg:block">
                <div className="hero-home-rating">
                  <HeroGoogleRating prefetched={reviewsData} />
                </div>
                <KontaktHeroIntro />
              </div>

              <div className="order-3 mt-10 lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-5">
                <KontaktPersonBlock />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <HomeSectionHeader
              eyebrow={kontaktNextSteps.eyebrow}
              title={kontaktNextSteps.title}
            />
            <ul className="mt-8 grid list-none gap-0 lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-border">
              {kontaktNextSteps.steps.map((step, index) => {
                const Icon = nextStepIcons[index] ?? ClipboardList;
                return (
                  <li
                    key={step.number}
                    className={cn(
                      "border-b border-border py-7 last:border-b-0 lg:border-b-0 lg:py-0",
                      index === 0 && "lg:pr-8 xl:pr-10",
                      index === 1 && "lg:px-8 xl:px-10",
                      index === 2 && "lg:pl-8 xl:pl-10",
                    )}
                  >
                    <p className="text-xs font-semibold tabular-nums tracking-[0.12em] text-ink-subtle">
                      {step.number}
                    </p>
                    <Icon
                      className="mt-4 size-8 stroke-[1.5] text-brand-dark"
                      aria-hidden
                    />
                    <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-brand-dark sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                      {step.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {testimonialSlides.length > 0 ? (
          <section className="border-b border-border bg-[#F7F8FA]">
            <div className="site-container py-10 md:py-12 lg:py-14">
              <h2 className="max-w-3xl font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2.25rem]">
                {kontaktTestimonialsSection.title}
              </h2>
              <div className="mt-8 grid gap-6 lg:grid-cols-3 lg:items-stretch">
                {testimonialSlides.map(({ config, review }) => (
                  <div
                    key={config.id}
                    className="flex h-full min-h-0 rounded-2xl border border-border/80 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.12)]"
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
                  {kontaktTestimonialsSection.googleLinkLabel} →
                </Link>
              </p>
            </div>
          </section>
        ) : null}

        <section className="border-b border-border bg-white">
          <div className="site-container py-10 md:py-12 lg:py-14">
            <HomeSectionHeader
              eyebrow="HÄUFIGE FRAGEN"
              title="Vor unserem ersten Gespräch."
            />
            <div className="mt-8">
              <FaqAccordion items={[...kontaktFaq]} />
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-b border-white/10 bg-brand">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
            aria-hidden
          />
          <div className="site-container relative z-10 py-10 md:py-12 lg:py-14">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
                {kontaktClosing.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
                {kontaktClosing.text}
              </p>
              <p className="mt-5">
                <a
                  href={`mailto:${inquiryEmail}`}
                  className="text-sm font-semibold text-white/90 underline decoration-white/35 underline-offset-4 hover:text-white"
                >
                  {inquiryEmail}
                </a>
              </p>
              <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
                <Button
                  href={siteConfig.phoneHref}
                  variant="primary"
                  size="md"
                  className="hero-home-cta w-full sm:w-auto"
                  icon={<Phone className="size-4" aria-hidden />}
                >
                  {kontaktClosing.callCta}
                </Button>
                <Button
                  href={whatsappHref}
                  variant="secondary"
                  size="md"
                  className="hero-home-cta w-full border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
                  icon={<WhatsAppIcon className="size-4 text-[#25D366]" />}
                >
                  {kontaktClosing.whatsappCta}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}