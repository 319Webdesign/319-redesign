import { Brand319WebsiteMock } from "@/components/service/corporate/Brand319WebsiteMock";
import { cn } from "@/lib/cn";

export function Brand319DevicePreview({
  className,
  compact,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("relative w-full", className)} aria-hidden>
      <div
        className={cn(
          "overflow-hidden rounded-xl bg-bg-muted",
          "shadow-[0_28px_60px_-24px_rgba(15,23,42,0.28),0_8px_20px_-12px_rgba(15,23,42,0.16)]",
          compact ? "aspect-[16/10]" : "",
        )}
      >
        <Brand319WebsiteMock layout="desktop" className="min-h-full" />
      </div>

      <div
        className={cn(
          "absolute -bottom-4 right-2 z-10 w-[28%] min-w-[6.5rem] max-w-[9.5rem] sm:right-4 sm:-bottom-5",
          compact && "max-w-[8.5rem]",
        )}
      >
        <div className="rounded-[1.35rem] bg-[#1a1a1a] p-1 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/20">
          <div className="overflow-hidden rounded-[1.05rem] bg-black">
            <Brand319WebsiteMock layout="mobile" className="min-h-[11rem]" />
          </div>
        </div>
      </div>
    </div>
  );
}