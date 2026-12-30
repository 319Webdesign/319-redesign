import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import {
  immobilienmaklerFlowSteps,
  OnOfficeWebsiteFlowIllustration,
} from "@/components/portfolio/case-study/OnOfficeWebsiteFlowIllustration";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function ImmobilienSoftwareSection({
  eyebrow,
  title,
  lead,
  note,
  disclaimer,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  note: string;
  disclaimer: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-brand">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <HomeSectionHeader
              eyebrow={eyebrow}
              title={title}
              lead={lead}
              onDark
            />
            <p className="mt-6 text-sm leading-relaxed text-white/72 sm:text-base">
              {note}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {disclaimer}
            </p>
            <p className="mt-8">
              <Button
                href={ctaHref}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </div>

          <OnOfficeWebsiteFlowIllustration
            steps={immobilienmaklerFlowSteps}
            caption="Illustration · Datenfluss"
          />
        </div>
      </div>
    </section>
  );
}