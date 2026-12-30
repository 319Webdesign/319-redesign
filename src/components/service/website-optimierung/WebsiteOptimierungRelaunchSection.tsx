import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { websiteOptimierungReference, websiteOptimierungRelaunchCompare } from "@/data/website-optimierung-page";
import { getProjectBySlug } from "@/data/projects";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function WebsiteOptimierungRelaunchSection() {
  const compare = websiteOptimierungRelaunchCompare;
  const project = getProjectBySlug(websiteOptimierungReference.projectSlug);
  const ref = websiteOptimierungReference;

  return (
    <section className="border-b border-border bg-bg" aria-labelledby="opt-relaunch-heading">
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow="Abgrenzung"
          title={compare.title}
          lead={compare.lead}
          titleId="opt-relaunch-heading"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[20px] border border-border bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-brand-dark">
              {compare.optimierung.title}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {compare.optimierung.bullets.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-ink sm:text-base">
                  <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={2.25} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[20px] border border-brand/20 bg-[linear-gradient(148deg,#07182E_0%,#0D2949_52%,#173F69_100%)] p-6 text-white sm:p-8">
            <h3 className="font-display text-xl font-semibold">{compare.relaunch.title}</h3>
            <ul className="mt-5 space-y-2.5">
              {compare.relaunch.bullets.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm sm:text-base">
                  <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={2.25} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Button
                href={compare.relaunch.ctaHref}
                variant="primary"
                size="md"
                className="hero-home-cta group"
              >
                <span className="inline-flex items-center gap-2">
                  {compare.relaunch.ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </article>
        </div>

        {project ? (
          <div className="mt-10 grid gap-8 rounded-[20px] border border-border bg-[#F7F8FA] p-6 lg:grid-cols-2 lg:items-center lg:p-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-border">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                Praxisbezug
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-brand-dark">
                {ref.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {ref.text}
              </p>
              <p className="mt-4">
                <Link
                  href={project.href}
                  className="group inline-flex items-center gap-2 font-semibold text-brand-dark hover:text-brand"
                >
                  {ref.linkLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}