import type { HomeReferenceSlide } from "@/data/home-references";
import { cn } from "@/lib/cn";
import Image from "next/image";

type ReferenceWebsitePreviewProps = {
  slide: HomeReferenceSlide;
  priority?: boolean;
  variant: "desktop" | "mobile";
};

export function ReferenceWebsitePreview({
  slide,
  priority,
  variant,
}: ReferenceWebsitePreviewProps) {
  const image = (
    <Image
      src={slide.screenshot.src}
      alt={slide.screenshot.alt}
      width={slide.screenshot.width}
      height={slide.screenshot.height}
      className="block h-auto w-full max-w-none rounded-[14px] shadow-[0_22px_52px_-20px_rgba(0,0,0,0.48)]"
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes={
        variant === "desktop"
          ? "(min-width: 1024px) 34vw, 0px"
          : "(max-width: 1023px) 92vw, 0px"
      }
    />
  );

  if (variant === "mobile") {
    return (
      <div className="reference-website-preview-mobile overflow-hidden rounded-[14px]">
        <div className="origin-top -rotate-[3deg] px-0.5">{image}</div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={cn(
          "absolute left-1/2 top-5 max-w-[29rem] w-[76%] -translate-x-1/2",
          "origin-top -rotate-[5deg] xl:top-6",
        )}
      >
        <div className="reference-website-preview-shift">{image}</div>
      </div>
    </div>
  );
}