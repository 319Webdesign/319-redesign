"use client";

import {
  kontaktFormContent,
  kontaktServiceOptions,
  type KontaktServiceId,
} from "@/data/kontakt";
import { cn } from "@/lib/cn";
import {
  Check,
  Globe,
  HelpCircle,
  LayoutTemplate,
  Palette,
  RefreshCw,
  Search,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const serviceIcons: Record<KontaktServiceId, LucideIcon> = {
  "neue-website": Globe,
  relaunch: RefreshCw,
  seo: Search,
  "corporate-design": Palette,
  "digitale-loesungen": LayoutTemplate,
  betreuung: Wrench,
  unsicher: HelpCircle,
};

type ContactServiceChipsProps = {
  idPrefix: string;
  selected: KontaktServiceId[];
  onChange: (next: KontaktServiceId[]) => void;
  error?: string;
};

export function ContactServiceChips({
  idPrefix,
  selected,
  onChange,
  error,
}: ContactServiceChipsProps) {
  const groupLabelId = `${idPrefix}-services-label`;

  function toggle(id: KontaktServiceId) {
    onChange(
      selected.includes(id)
        ? selected.filter((entry) => entry !== id)
        : [...selected, id],
    );
  }

  return (
    <fieldset className="min-w-0">
      <legend
        id={groupLabelId}
        className="mb-3 block text-sm font-medium text-brand-dark"
      >
        {kontaktFormContent.servicesLabel}
      </legend>
      <div
        role="group"
        aria-labelledby={groupLabelId}
        aria-describedby={error ? `${idPrefix}-services-error` : undefined}
        className="flex flex-wrap gap-2"
      >
        {kontaktServiceOptions.map((option) => {
          const active = selected.includes(option.id);
          const Icon = serviceIcons[option.id];
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(option.id)}
              className={cn(
                "inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-motion",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                active
                  ? "border-brand-dark bg-[#E8F1FA] text-brand-dark"
                  : "border-[#D8DEE8] bg-[#FFFFFF] text-ink-muted hover:border-brand/40 hover:text-brand-dark",
              )}
            >
              <Icon className="size-4 shrink-0 opacity-80" aria-hidden />
              <span className="min-w-0">{option.label}</span>
              {active ? (
                <Check
                  className="size-4 shrink-0 text-brand"
                  strokeWidth={2.25}
                  aria-hidden
                />
              ) : null}
            </button>
          );
        })}
      </div>
      {error ? (
        <p
          id={`${idPrefix}-services-error`}
          className="mt-2 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <p className="mt-2 text-xs text-ink-subtle">Optional – Mehrfachauswahl möglich</p>
    </fieldset>
  );
}