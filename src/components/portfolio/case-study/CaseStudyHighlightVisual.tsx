import { HandwerkerInquiryFormIllustration } from "@/components/service/handwerker/HandwerkerInquiryFormIllustration";
import type { CaseStudyHighlight } from "@/data/portfolio-case-study";
import Image from "next/image";
import { OnOfficeWebsiteFlowIllustration } from "./OnOfficeWebsiteFlowIllustration";

export function CaseStudyHighlightVisual({
  highlight,
}: {
  highlight: CaseStudyHighlight;
}) {
  if ("visual" in highlight && highlight.visual === "onoffice-sync") {
    return (
      <OnOfficeWebsiteFlowIllustration
        compact
        className="max-w-full min-w-0 lg:max-w-full xl:max-w-xl xl:ml-auto"
      />
    );
  }

  if ("visual" in highlight && highlight.visual === "career-form") {
    return (
      <div className="max-w-xl lg:ml-auto">
        <HandwerkerInquiryFormIllustration />
      </div>
    );
  }

  if (!("image" in highlight)) return null;

  return (
    <div className="overflow-hidden rounded-[18px] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
      <Image
        src={highlight.image.src}
        alt={highlight.image.alt}
        width={highlight.image.width}
        height={highlight.image.height}
        className="h-auto w-full"
        sizes="(min-width: 1024px) 44vw, 92vw"
      />
    </div>
  );
}