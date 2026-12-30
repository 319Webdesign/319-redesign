import { ArticleCoverFrame } from "@/components/ratgeber/illustrations/ArticleCoverFrame";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export function ArticleCoverRelaunch({
  variant = "card",
  className,
}: {
  variant?: "card" | "hero";
  className?: string;
}) {
  return (
    <ArticleCoverFrame
      label="Vorher-Nachher-Relaunch am Beispiel Tierhotel Rhein-Main mit Weiterleitung"
      variant={variant}
      className={className}
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle sm:text-[0.6875rem]">
        Referenz · Tierhotel Rhein-Main
      </p>
      <RelaunchCoverGrid variant={variant} />
    </ArticleCoverFrame>
  );
}

function RelaunchCoverGrid({ variant }: { variant: "card" | "hero" }) {
  return (
    <div
      className={cn(
        "relative mt-3 min-h-0 flex-1 pb-4",
        variant === "hero" && "mt-4",
      )}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        <RelaunchCoverCard variant="Vorher" src="/tierhotel-vorher.png" tone="muted" />
        <RelaunchCoverArrow />
        <RelaunchCoverCard variant="Nachher" src="/tierhotel-header.png" tone="brand" />
      </div>
      <RelaunchRedirectPill />
    </div>
  );
}

function RelaunchCoverCard({
  variant,
  src,
  tone,
}: {
  variant: string;
  src: string;
  tone: "muted" | "brand";
}) {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-white bg-white shadow-md ring-1 ring-border/70">
      <p
        className={cn(
          "px-2 py-1 text-[0.5625rem] font-semibold uppercase tracking-wide",
          tone === "muted"
            ? "bg-[#F1F5F9] text-ink-subtle"
            : "bg-brand/10 text-brand",
        )}
      >
        {variant}
      </p>
      <Image
        src={src}
        alt=""
        width={320}
        height={200}
        className="h-auto w-full object-cover object-top"
        sizes="180px"
      />
    </div>
  );
}

function RelaunchCoverArrow() {
  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cta/20 text-brand-dark ring-1 ring-cta/30"
      aria-hidden
    >
      <ArrowRight className="size-4" strokeWidth={2.25} />
    </span>
  );
}

function RelaunchRedirectPill() {
  return (
    <span
      className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-1 rounded-full bg-[#0F172A] px-2.5 py-1 font-mono text-[0.5625rem] font-medium text-cta sm:text-[0.625rem]"
      aria-hidden
    >
      301 →
    </span>
  );
}