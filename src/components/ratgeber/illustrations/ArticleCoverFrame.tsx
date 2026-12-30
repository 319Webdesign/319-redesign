import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function ArticleCoverFrame({
  label,
  children,
  className,
  variant = "card",
}: {
  label: string;
  children: ReactNode;
  className?: string;
  /** `card` = 16:9 Kartenformat; `hero` = größere Hero-Darstellung */
  variant?: "card" | "hero";
}) {
  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-white to-[#F4F6F9] shadow-[0_24px_56px_-32px_rgba(15,23,42,0.22)]",
        variant === "card" && "aspect-video",
        variant === "hero" && "min-h-[17rem] sm:min-h-[20rem] lg:min-h-[22rem]",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <div className="flex h-full w-full flex-col p-4 sm:p-5 lg:p-6">{children}</div>
    </figure>
  );
}