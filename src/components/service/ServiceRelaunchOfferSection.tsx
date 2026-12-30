import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import { ArrowRight, Check } from "lucide-react";

export function ServiceRelaunchOfferSection({
  eyebrow,
  title,
  lead,
  priceFactorsTitle,
  priceFactors,
  offerTitle,
  priceLabel,
  priceNote,
  inquiry,
  ctaLabel,
  trustLine,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  priceFactorsTitle: string;
  priceFactors: readonly string[];
  offerTitle: string;
  priceLabel: string;
  priceNote: string;
  inquiry: { subject: string; body: string; whatsappText: string };
  ctaLabel: string;
  trustLine: string;
}) {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="relaunch-offer-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          titleId="relaunch-offer-heading"
        />

        <div className="mt-8 overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.2)] lg:mt-10">
          <div className="grid lg:grid-cols-[1fr_minmax(17.5rem,26rem)] lg:items-stretch">
            <div className="border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-dark">
                {priceFactorsTitle}
              </p>
              <ul className="mt-5 space-y-3">
                {priceFactors.map((factor) => (
                  <li
                    key={factor}
                    className="flex gap-2.5 text-sm leading-snug text-ink sm:text-base"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-cta"
                      strokeWidth={2.25}
                      aria-hidden
                    />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="flex flex-col justify-center bg-[linear-gradient(148deg,#07182E_0%,#0D2949_52%,#173F69_100%)] p-6 sm:p-8 lg:px-9 lg:py-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                {offerTitle}
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-white sm:text-[2.75rem] lg:text-5xl">
                {priceLabel}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/75">
                {priceNote}
              </p>
              <p className="mt-7">
                <Button
                  href={contactLeistungOnly("relaunch", "relaunch")}
                  variant="primary"
                  size="md"
                  className="hero-home-cta group w-full max-w-none rounded-full !shadow-[0_14px_32px_-12px_rgba(250,204,21,0.55)]"
                >
                  <span className="inline-flex w-full items-center justify-center gap-2">
                    {ctaLabel}
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </span>
                </Button>
              </p>
              <p className="mt-4 text-center text-sm leading-snug text-white/70">
                {trustLine}
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}