import { BeforeAfterCompare } from "@/components/home/BeforeAfterCompare";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";

export function ServiceRelaunchBeforeAfterSection({
  sectionId,
  eyebrow,
  title,
  lead,
  before,
  after,
  projectName,
  projectDescription,
  improvements,
  projectHref,
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  lead: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  projectName: string;
  projectDescription: string;
  improvements: readonly [string, string, string];
  projectHref: string;
}) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-b border-border bg-[#F7F8FA]"
      aria-labelledby="relaunch-compare-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          titleId="relaunch-compare-heading"
        />

        <div className="mt-8 lg:mt-10">
          <BeforeAfterCompare
            before={before}
            after={after}
            size="large"
            defaultPosition={50}
            afterLabel="Nachher"
            showHint={false}
          />
          <p className="mt-3 text-center text-sm text-ink-muted">
            Regler verschieben, um Vorher und Nachher zu vergleichen.
          </p>
        </div>

        <div className="mt-8 border-t border-border/80 pt-6 lg:mt-10 lg:pt-7">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-10">
            <div className="min-w-0">
              <h3 className="font-display text-[1.625rem] font-semibold leading-tight tracking-tight text-brand-dark sm:text-3xl">
                {projectName}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                {projectDescription}
              </p>
            </div>

            <ul className="grid list-none gap-2 sm:grid-cols-3 lg:max-w-xl lg:gap-x-4">
              {improvements.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-[0.8125rem] leading-snug text-ink sm:text-sm"
                >
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-cta"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 lg:mt-6">
            <Button
              href={projectHref}
              variant="primary"
              size="md"
              className="hero-home-cta group w-full sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                Projekt im Detail ansehen
                <ArrowRight
                  className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}