import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { GbpInsightsReportIllustration } from "@/components/service/google-profil/GbpInsightsReportIllustration";
import { googleProfilReportSection } from "@/data/google-unternehmensprofil-page";
import { Check } from "lucide-react";

export function GbpReportSection() {
  const content = googleProfilReportSection;

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="gbp-report-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <HomeSectionHeader
              eyebrow={content.eyebrow}
              title={content.title}
              lead={content.lead}
              titleId="gbp-report-heading"
              onDark
            />
            <ul className="mt-6 space-y-3">
              {content.bullets.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-white/88 sm:text-base">
                  <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={2.25} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/60">{content.disclaimer}</p>
          </div>
          <GbpInsightsReportIllustration />
        </div>
      </div>
    </section>
  );
}