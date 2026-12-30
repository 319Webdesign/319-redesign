"use client";

import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type CompareImage = {
  src: string;
  alt: string;
};

type BeforeAfterCompareProps = {
  before?: CompareImage;
  after?: CompareImage;
  className?: string;
  defaultPosition?: number;
  size?: "default" | "large";
  afterLabel?: string;
  showHint?: boolean;
};

const defaultBefore = {
  src: "/tierhotel-vorher.png",
  alt: "Website vorher",
};

const defaultAfter = {
  src: "/tierhotel-header.png",
  alt: "Website nachher",
};

export function BeforeAfterCompare({
  before = defaultBefore,
  after = defaultAfter,
  className,
  defaultPosition = 52,
  size = "default",
  afterLabel = "Danach",
  showHint = true,
}: BeforeAfterCompareProps) {
  const [position, setPosition] = useState(defaultPosition);
  const isLarge = size === "large";

  return (
    <div className={cn("mx-auto", isLarge ? "w-full max-w-none" : "max-w-2xl", className)}>
      <div
        className={cn(
          "relative aspect-[16/9] overflow-hidden select-none bg-bg-soft",
          isLarge
            ? "rounded-2xl border border-border/80 shadow-[0_24px_56px_-28px_rgba(15,23,42,0.28)]"
            : "rounded-md border border-border",
        )}
        style={{ touchAction: "none" }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes={
            isLarge
              ? "(max-width: 1024px) 100vw, 1024px"
              : "(max-width: 1024px) 100vw, 672px"
          }
          className="object-cover object-top"
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <Image
            src={after.src}
            alt={after.alt}
            fill
            sizes={
              isLarge
                ? "(max-width: 1024px) 100vw, 1024px"
                : "(max-width: 1024px) 100vw, 672px"
            }
            className="object-cover object-top"
          />
        </div>

        <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-dark shadow-sm">
          Vorher
        </div>
        <div
          className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-brand/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-sm"
          style={{
            opacity: position < 88 ? 1 : 0,
            transition: "opacity 150ms ease",
          }}
        >
          {afterLabel}
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90"
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0.5 rounded-full border-2 border-white bg-cta text-brand-dark shadow-[0_8px_24px_-6px_rgba(15,23,42,0.35)]">
            <ChevronLeft className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
            <ChevronRight className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          aria-label="Vorher-Nachher-Vergleich verschieben"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={position}
        />
      </div>
      {showHint ? (
        <p className="mt-3 text-center text-sm text-ink-subtle">
          Ziehen, um Alt und Neu zu vergleichen.
        </p>
      ) : null}
    </div>
  );
}