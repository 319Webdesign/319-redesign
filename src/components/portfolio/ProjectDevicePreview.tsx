import type { PortfolioPreviewAsset } from "@/data/portfolio-overview";
import { cn } from "@/lib/cn";
import Image from "next/image";

type ProjectDevicePreviewProps = {
  desktop: PortfolioPreviewAsset;
  mobile?: PortfolioPreviewAsset;
  priority?: boolean;
  className?: string;
  mobileClassName?: string;
};

export function ProjectDevicePreview({
  desktop,
  mobile,
  priority,
  className,
  mobileClassName,
}: ProjectDevicePreviewProps) {
  const tallDesktop = desktop.height > desktop.width * 1.35;

  return (
    <div className={cn("relative w-full", className)}>
      <div
        className={cn(
          "overflow-hidden rounded-xl bg-bg-muted",
          "shadow-[0_28px_60px_-24px_rgba(15,23,42,0.28),0_8px_20px_-12px_rgba(15,23,42,0.16)]",
          "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/preview:-translate-y-1 motion-safe:group-hover/preview:shadow-[0_32px_68px_-22px_rgba(15,23,42,0.34)]",
          tallDesktop ? "relative aspect-[16/10]" : "",
        )}
      >
        {tallDesktop ? (
          <Image
            src={desktop.src}
            alt={desktop.alt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="object-cover object-top"
          />
        ) : (
          <Image
            src={desktop.src}
            alt={desktop.alt}
            width={desktop.width}
            height={desktop.height}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="block h-auto w-full"
          />
        )}
      </div>

      {mobile ? (
        <div
          className={cn(
            "absolute -bottom-4 right-2 z-10 w-[28%] min-w-[6.5rem] max-w-[9.5rem] sm:right-4 sm:-bottom-5",
            "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/preview:-translate-y-1",
            mobileClassName,
          )}
        >
          <div className="rounded-[1.35rem] bg-[#1a1a1a] p-1 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/20">
            <div className="overflow-hidden rounded-[1.05rem] bg-black">
              <Image
                src={mobile.src}
                alt={mobile.alt}
                width={mobile.width}
                height={mobile.height}
                loading="lazy"
                quality={90}
                sizes="(min-width: 1024px) 152px, 28vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}