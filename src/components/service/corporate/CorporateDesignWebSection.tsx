import { CorporateDesignWebVisual } from "@/components/service/corporate/CorporateDesignWebVisual";
import { Button } from "@/components/ui/Button";
import { corporateDesignWebSection } from "@/data/corporate-design-page";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function CorporateDesignWebSection() {
  const content = corporateDesignWebSection;

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="corporate-web-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2
              id="corporate-web-heading"
              className="font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2.35rem]"
            >
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {content.lead}
            </p>
            <ul className="mt-6 space-y-3">
              {content.benefits.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-ink sm:text-base">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-cta"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={content.primaryHref}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {content.primaryCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Button>
              <Link
                href={content.secondaryHref}
                className="group inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark sm:justify-start"
              >
                {content.secondaryCta}
                <ArrowRight
                  className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          <div className="overflow-visible rounded-[22px] border border-border bg-[linear-gradient(148deg,#E4EBF3_0%,#F6F9FC_52%,#E9F0F8_100%)] px-4 py-6 sm:px-7 sm:py-8">
            <CorporateDesignWebVisual />
          </div>
        </div>
      </div>
    </section>
  );
}