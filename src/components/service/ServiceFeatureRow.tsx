import { ProjectDevicePreview } from "@/components/portfolio/ProjectDevicePreview";
import {
  SeoChecklistIllustration,
  SeoDashboardIllustration,
  SeoGbpIllustration,
  SeoKeywordsIllustration,
} from "@/components/service/seo/LokaleSeoFeatureIllustrations";
import {
  BetreuungChecklistIllustration,
  BetreuungHoursIllustration,
  BetreuungSupportIllustration,
} from "@/components/service/betreuung/BetreuungFeatureIllustrations";
import {
  CorporateBrandboardIllustration,
  CorporateLogoPresentation,
  CorporateSocialIllustration,
  CorporateStationeryIllustration,
} from "@/components/service/corporate/CorporateDesignFeatureIllustrations";
import {
  GbpMediaIllustration,
  GbpOptimizeIllustration,
  GbpReviewsIllustration,
  GbpSetupIllustration,
} from "@/components/service/google-profil/GbpFeatureIllustrations";
import { ImmobilienDetailIllustration } from "@/components/portfolio/case-study/ImmobilienDetailIllustration";
import { OnOfficeWebsiteFlowIllustration } from "@/components/portfolio/case-study/OnOfficeWebsiteFlowIllustration";
import { HandwerkerInquiryFormIllustration } from "@/components/service/handwerker/HandwerkerInquiryFormIllustration";
import { ImmobilienmaklerSeoKeywordsIllustration } from "@/components/service/immobilienmakler/ImmobilienmaklerSeoKeywordsIllustration";
import { ServiceSeoIllustration } from "@/components/service/ServiceSeoIllustration";
import type { ServiceFeatureContent } from "@/data/webdesign-page";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const mobileFeaturePreview = {
  desktop: {
    src: "/portfolio/desktop/he-immologis.webp",
    alt: "Desktop-Ansicht der Website von HE Immologis",
    width: 1920,
    height: 1200,
  },
  mobile: {
    src: "/portfolio/mobile/he-immologis.webp",
    alt: "Mobile Ansicht der Website von HE Immologis",
    width: 780,
    height: 1688,
  },
} as const;

type DevicePreviewPair = NonNullable<ServiceFeatureContent["devicePreview"]>;

function PhoneMockups({
  preview = mobileFeaturePreview,
  previewClassName,
}: {
  preview?: DevicePreviewPair;
  previewClassName?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-[#F7F8FA] px-4 py-5 sm:px-6 sm:py-6">
      <ProjectDevicePreview
        className={cn(
          "mx-auto max-w-lg pb-10 sm:pb-11",
          previewClassName,
        )}
        desktop={preview.desktop}
        mobile={preview.mobile}
      />
    </div>
  );
}

function FeatureVisual({ row }: { row: ServiceFeatureContent }) {
  if (row.variant === "seo-keywords") {
    return <SeoKeywordsIllustration />;
  }
  if (row.variant === "seo-gbp") {
    return <SeoGbpIllustration />;
  }
  if (row.variant === "seo-checklist") {
    return <SeoChecklistIllustration />;
  }
  if (row.variant === "seo-dashboard") {
    return <SeoDashboardIllustration />;
  }
  if (row.variant === "handwerker-form") {
    return <HandwerkerInquiryFormIllustration />;
  }
  if (row.variant === "immobilien-onoffice-flow") {
    return (
      <div className="mx-auto max-w-xl">
        <OnOfficeWebsiteFlowIllustration compact />
      </div>
    );
  }
  if (row.variant === "immobilien-detail") {
    return <ImmobilienDetailIllustration />;
  }
  if (row.variant === "betreuung-hours") {
    return <BetreuungHoursIllustration />;
  }
  if (row.variant === "betreuung-checklist") {
    return <BetreuungChecklistIllustration />;
  }
  if (row.variant === "betreuung-support") {
    return <BetreuungSupportIllustration />;
  }
  if (row.variant === "corporate-logo") {
    return <CorporateLogoPresentation />;
  }
  if (row.variant === "corporate-brandboard") {
    return <CorporateBrandboardIllustration />;
  }
  if (row.variant === "corporate-stationery") {
    return <CorporateStationeryIllustration />;
  }
  if (row.variant === "corporate-social") {
    return <CorporateSocialIllustration />;
  }
  if (row.variant === "gbp-setup") {
    return <GbpSetupIllustration />;
  }
  if (row.variant === "gbp-optimize") {
    return <GbpOptimizeIllustration />;
  }
  if (row.variant === "gbp-media") {
    return <GbpMediaIllustration />;
  }
  if (row.variant === "gbp-reviews") {
    return <GbpReviewsIllustration />;
  }
  if (row.variant === "makler-seo" && row.link) {
    return (
      <ImmobilienmaklerSeoKeywordsIllustration
        link={{ href: row.link.href, label: row.link.label }}
      />
    );
  }
  if (row.variant === "seo") {
    return <ServiceSeoIllustration />;
  }

  if (row.variant === "phones") {
    return (
      <PhoneMockups
        preview={row.devicePreview ?? mobileFeaturePreview}
        previewClassName={row.devicePreviewClassName}
      />
    );
  }

  if (!row.image) return null;

  const tall = row.image.tall;
  const objectPosition = row.image.objectPosition ?? "center 68%";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[20px] bg-[#F7F8FA] shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]",
        tall ? "relative aspect-[16/11]" : "",
      )}
    >
      {tall ? (
        <Image
          src={row.image.src}
          alt={row.image.alt}
          fill
          className="object-cover"
          style={{ objectPosition }}
          sizes="(min-width: 1024px) 40vw, 92vw"
          loading="lazy"
        />
      ) : (
        <Image
          src={row.image.src}
          alt={row.image.alt}
          width={row.image.width}
          height={row.image.height}
          className="block h-auto w-full"
          sizes="(min-width: 1024px) 40vw, 92vw"
          loading="lazy"
        />
      )}
    </div>
  );
}

export function ServiceFeatureRow({
  row,
  reversed,
}: {
  row: ServiceFeatureContent;
  reversed?: boolean;
}) {
  return (
    <article className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
      <div
        className={cn(
          "min-w-0",
          reversed ? "lg:order-2" : "lg:order-1",
        )}
      >
        <FeatureVisual row={row} />
      </div>

      <div className={cn(reversed ? "lg:order-1" : "lg:order-2")}>
        <h3 className="font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-2xl">
          {row.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {row.description}
        </p>
        <ul className="mt-5 space-y-2.5">
          {row.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 text-sm text-ink sm:text-base">
              <Check
                className="mt-0.5 size-4 shrink-0 text-cta"
                strokeWidth={2.25}
                aria-hidden
              />
              {bullet}
            </li>
          ))}
        </ul>
        {row.link ? (
          <p className="mt-6">
            <Link
              href={row.link.href}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              {row.link.label}
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </p>
        ) : null}
      </div>
    </article>
  );
}