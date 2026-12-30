import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import type { HomeProcessSectionContent } from "@/components/home/HomeProcessSection";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";

export function ServiceLokaleSeoProcessSection({
  content,
  cta,
  sectionId = "ablauf",
  stepNumberClassName = "text-brand-dark/[0.08]",
}: {
  content: HomeProcessSectionContent;
  cta: { label: string; href: string };
  sectionId?: string;
  /** Nur setzen, wenn Schrittnummern stärker sichtbar sein sollen */
  stepNumberClassName?: string;
}) {
  const { steps } = content;
  const stepGridClass =
    steps.length === 4
      ? "lg:grid-cols-2 xl:grid-cols-4"
      : steps.length === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";

  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-b border-border bg-bg"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          lead={content.lead}
        />

        <ol
          className={cn(
            "relative mt-10 grid list-none gap-10 lg:mt-12 lg:gap-x-12 lg:gap-y-14",
            stepGridClass,
          )}
        >
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-[3.5rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent xl:block"
            aria-hidden
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <p
                className={cn(
                  "font-display text-[3.5rem] font-medium leading-none tracking-tight sm:text-[4rem]",
                  stepNumberClassName,
                )}
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="mt-1 flex items-center gap-3">
                <span
                  className="h-px w-8 shrink-0 bg-cta"
                  aria-hidden
                />
                <h3 className="font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-[1.375rem]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {step.description}
              </p>
              {index < steps.length - 1 ? (
                <span
                  className={cn(
                    "pointer-events-none absolute -bottom-7 left-4 hidden h-8 w-px bg-border xl:hidden",
                    index % 2 === 0 ? "lg:block" : "lg:hidden",
                  )}
                  aria-hidden
                />
              ) : null}
            </li>
          ))}
        </ol>

        <p className="mt-10 lg:mt-12">
          <Button
            href={cta.href}
            variant="primary"
            size="md"
            className="hero-home-cta group w-full sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              {cta.label}
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>
        </p>
      </div>
    </section>
  );
}