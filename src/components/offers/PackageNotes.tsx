import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function PackageNotes({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mt-8 w-full rounded-lg border border-border bg-bg px-5 py-5 sm:px-6 sm:py-6",
        className,
      )}
    >
      <div className="space-y-4 text-sm leading-7 text-ink-muted sm:text-base">
        {children}
      </div>
    </div>
  );
}
