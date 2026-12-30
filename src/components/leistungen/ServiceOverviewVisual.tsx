import { BetreuungCareReportIllustration } from "@/components/service/betreuung/BetreuungCareReportIllustration";
import { CorporateBrandboardIllustration } from "@/components/service/corporate/CorporateDesignFeatureIllustrations";
import { DigitaleOsDashboardMock } from "@/components/service/digitale/DigitaleOsDashboardMock";
import { GbpListingIllustration } from "@/components/service/google-profil/GbpListingIllustration";
import {
  SeoChecklistIllustration,
  SeoDashboardIllustration,
} from "@/components/service/seo/LokaleSeoFeatureIllustrations";
import type { ServiceOverviewVisual as VisualType } from "@/data/service-overview";
import { relaunchBeforeAfter } from "@/data/relaunch-page";
import { cn } from "@/lib/cn";
import Image from "next/image";
import type { ReactNode } from "react";

function VisualScale({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none flex h-full w-full items-start justify-center overflow-hidden bg-[#EEF2F7]",
        className,
      )}
      aria-hidden
    >
      <div className="w-[118%] max-w-none origin-top scale-[0.52] sm:scale-[0.58] md:scale-[0.62]">
        {children}
      </div>
    </div>
  );
}

export function ServiceOverviewVisual({
  visual,
  className,
}: {
  visual: VisualType;
  className?: string;
}) {
  const shell = cn(
    "relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-[#EEF2F7]",
    className,
  );

  switch (visual) {
    case "webdesign-devices":
      return (
        <div className={shell}>
          <Image
            src="/portfolio/desktop/mager.webp"
            alt=""
            fill
            className="object-cover object-top"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute bottom-3 right-3 w-[31%] max-w-[7.5rem] overflow-hidden rounded-lg shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] ring-2 ring-white sm:bottom-4 sm:right-4 sm:max-w-[8.5rem]">
            <Image
              src="/portfolio/mobile/mager.webp"
              alt=""
              width={280}
              height={560}
              className="h-auto w-full"
              sizes="120px"
            />
          </div>
        </div>
      );
    case "landingpage-preview":
      return (
        <div className={shell}>
          <Image
            src="/portfolio/desktop/hofmann.webp"
            alt=""
            fill
            className="object-cover object-top"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      );
    case "relaunch-before-after":
      return (
        <div className={cn(shell, "grid grid-cols-2 gap-0")}>
          <div className="relative h-full min-h-0 border-r border-white/40">
            <Image
              src={relaunchBeforeAfter.before.src}
              alt=""
              fill
              className="object-cover object-top"
              sizes="25vw"
            />
            <span className="absolute left-2 top-2 rounded bg-black/55 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wide text-white">
              Vorher
            </span>
          </div>
          <div className="relative h-full min-h-0">
            <Image
              src={relaunchBeforeAfter.after.src}
              alt=""
              fill
              className="object-cover object-top"
              sizes="25vw"
            />
            <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wide text-white">
              Nachher
            </span>
          </div>
        </div>
      );
    case "digitale-dashboard":
      return (
        <div className={shell}>
          <VisualScale className="bg-[#0a1020]">
            <DigitaleOsDashboardMock className="min-h-[22rem]" />
          </VisualScale>
        </div>
      );
    case "seo-dashboard":
      return (
        <div className={shell}>
          <VisualScale>
            <SeoDashboardIllustration />
          </VisualScale>
        </div>
      );
    case "gbp-profile":
      return (
        <div className={shell}>
          <VisualScale>
            <GbpListingIllustration />
          </VisualScale>
        </div>
      );
    case "seo-checklist":
      return (
        <div className={shell}>
          <VisualScale>
            <SeoChecklistIllustration />
          </VisualScale>
        </div>
      );
    case "corporate-brandboard":
      return (
        <div className={shell}>
          <VisualScale className="bg-white">
            <CorporateBrandboardIllustration layout="pricing" />
          </VisualScale>
        </div>
      );
    case "betreuung-report":
      return (
        <div className={shell}>
          <VisualScale className="bg-[#F4F7FB] px-2 pt-2">
            <BetreuungCareReportIllustration />
          </VisualScale>
        </div>
      );
    default:
      return <div className={shell} />;
  }
}