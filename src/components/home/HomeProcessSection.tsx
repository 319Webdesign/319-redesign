import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { homeProcessContent } from "@/data/home-page";
import { ArrowRight } from "lucide-react";

export function HomeProcessSection() {
  const { steps } = homeProcessContent;

  return (
    <section
      id="ablauf"
      className="scroll-mt-[4.75rem] border-b border-white/10 bg-brand lg:scroll-mt-20"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={homeProcessContent.eyebrow}
          title={homeProcessContent.title}
          lead={homeProcessContent.lead}
          onDark
        />

        <ol className="relative mt-10 grid list-none gap-10 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          <div
            className="pointer-events-none absolute left-8 top-[2.25rem] hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-transparent via-white/18 to-transparent lg:block"
            aria-hidden
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <p
                className="font-display text-[3.25rem] font-medium leading-none tracking-tight text-white/[0.12] sm:text-[3.75rem] lg:text-[4rem]"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-white sm:text-[1.375rem]">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/72">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-10 lg:mt-12">
          <Button
            href="/kontakt"
            variant="primary"
            size="md"
            className="hero-home-cta group w-full sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              Kostenloses Erstgespräch vereinbaren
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