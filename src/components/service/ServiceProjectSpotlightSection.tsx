import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ServiceProjectSpotlightSection({
  eyebrow,
  title,
  badge,
  projectName,
  description,
  image,
  projectHref,
  projectLinkLabel,
  portfolioHref,
  portfolioLabel,
}: {
  eyebrow: string;
  title: string;
  badge: string;
  projectName: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  projectHref: string;
  projectLinkLabel: string;
  portfolioHref: string;
  portfolioLabel: string;
}) {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="project-spotlight-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          titleId="project-spotlight-heading"
        />

        <div className="mt-8 overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_20px_56px_-28px_rgba(15,23,42,0.22)] lg:mt-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-0">
          <div className="overflow-hidden border-b border-border bg-[#0c1f38] lg:border-b-0 lg:border-r">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 50vw, 92vw"
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark/80">
              {badge}
            </p>
            <h3 className="mt-3 font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-3xl">
              {projectName}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={projectHref}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {projectLinkLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
              <Link
                href={portfolioHref}
                className="group inline-flex items-center justify-center gap-2 px-1 py-2 text-sm font-semibold text-brand-dark underline decoration-brand-dark/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:justify-start"
              >
                {portfolioLabel}
                <ArrowRight
                  className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}