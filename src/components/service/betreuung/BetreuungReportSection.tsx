import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { BetreuungCareReportIllustration } from "@/components/service/betreuung/BetreuungCareReportIllustration";
import { betreuungReportSection } from "@/data/betreuung-page";

export function BetreuungReportSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="betreuung-report-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div>
            <HomeSectionHeader
              eyebrow={betreuungReportSection.eyebrow}
              title={betreuungReportSection.title}
              lead={betreuungReportSection.lead}
              titleId="betreuung-report-heading"
              onDark
            />
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              Die Vorschau ist ein Musterbericht mit Beispieldaten – kein
              Live-Dashboard und kein Kundenportal.
            </p>
          </div>
          <BetreuungCareReportIllustration />
        </div>
      </div>
    </section>
  );
}
