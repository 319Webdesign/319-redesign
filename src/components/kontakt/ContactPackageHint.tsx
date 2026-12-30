"use client";

import type { ResolvedContactPaket } from "@/data/contact-packages";
import { cn } from "@/lib/cn";
import { Package, X } from "lucide-react";

type ContactPackageHintProps = {
  paket: ResolvedContactPaket;
  onRemove: () => void;
  className?: string;
};

export function ContactPackageHint({
  paket,
  onRemove,
  className,
}: ContactPackageHintProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-brand/25 bg-[#E8F1FA] px-4 py-3",
        className,
      )}
      aria-live="polite"
    >
      <Package
        className="mt-0.5 size-5 shrink-0 text-brand-dark"
        strokeWidth={1.75}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-dark/80">
          Ihre Auswahl
        </p>
        <p className="mt-0.5 text-sm font-medium text-brand-dark">
          {paket.name}
          <span className="text-brand-dark/75"> · {paket.priceLine}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-brand-dark transition-colors hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        aria-label="Paketauswahl entfernen"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}