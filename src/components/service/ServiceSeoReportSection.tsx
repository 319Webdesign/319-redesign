import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { SeoMonthlyReportIllustration } from "@/components/service/seo/LokaleSeoFeatureIllustrations";
import { Check } from "lucide-react";

export function ServiceSeoReportSection({
  eyebrow,
  title,
  lead,
  bullets,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  bullets: readonly string[];
}) {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="seo-report-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="lg:max-w-2xl">
            <HomeSectionHeader
              eyebrow={eyebrow}
              title={title}
              lead={lead}
              titleId="seo-report-heading"
              onDark
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm text-white/85 sm:text-base"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-cta"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              Die Vorschau unten ist ein Musterbericht mit Beispieldaten – kein
              Live-Dashboard und kein Kundenportal.
            </p>
          </div>
          <div className="w-full lg:-mx-0">
            <SeoMonthlyReportIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}