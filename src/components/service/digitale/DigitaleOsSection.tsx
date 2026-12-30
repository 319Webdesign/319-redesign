import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { DigitaleOsDashboardMock } from "@/components/service/digitale/DigitaleOsDashboardMock";
import { Button } from "@/components/ui/Button";
import {
  digitaleOsScreenshotPath,
  digitaleOsSection,
} from "@/data/digitale-loesungen-page";
import { publicAssetExists } from "@/lib/public-asset";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

export function DigitaleOsSection() {
  const hasScreenshot = publicAssetExists(
    digitaleOsScreenshotPath.replace(/^\//, ""),
  );

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="digitale-os-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.96)_45%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <HomeSectionHeader
              eyebrow={digitaleOsSection.eyebrow}
              title={digitaleOsSection.title}
              titleId="digitale-os-heading"
              onDark
            />
            <p className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
              {digitaleOsSection.projectName}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/78">
              {digitaleOsSection.lead}
            </p>
            <ul className="mt-6 space-y-2.5">
              {digitaleOsSection.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm text-white/88">
                  <Check className="mt-0.5 size-4 shrink-0 text-cta" strokeWidth={2.25} />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/55">{digitaleOsSection.techNote}</p>
            <p className="mt-2 text-xs text-white/45">{digitaleOsSection.disclaimer}</p>
            <p className="mt-8">
              <Button
                href={digitaleOsSection.ctaHref}
                variant="primary"
                size="md"
                className="hero-home-cta group w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {digitaleOsSection.ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </div>

          <div className="relative lg:-mr-2 xl:-mr-4">
            {hasScreenshot ? (
              <figure className="overflow-hidden rounded-[18px] shadow-[0_40px_96px_-32px_rgba(0,0,0,0.65)] ring-1 ring-white/15 lg:scale-[1.06] lg:origin-center">
                <Image
                  src={digitaleOsScreenshotPath}
                  alt="Vorschau des internen 319Webdesign OS mit anonymisierten Beispieldaten"
                  width={1440}
                  height={900}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 44vw, 92vw"
                />
              </figure>
            ) : (
              <DigitaleOsDashboardMock className="lg:scale-[1.06] lg:origin-center" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}