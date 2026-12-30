"use client";

import { ChevronDown, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { useId, useState } from "react";

export type FaqItem = {
  question: string;
  answer: string;
  /** Optionale Verweise unter der Antwort (Abschnitt oder Leistungsseite). */
  links?: readonly { label: string; href: string }[];
};

export type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
  indicator?: "chevron" | "plus-minus";
  defaultOpenIndex?: number | null;
};

export function FaqAccordion({
  items,
  className,
  indicator = "chevron",
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className={cn("min-w-0 divide-y divide-border border-y border-border", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className="py-2">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={cn(
                  "flex w-full items-center justify-between gap-6 py-6 text-left",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus",
                )}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="min-w-0 flex-1 font-display text-base font-medium tracking-tight text-ink [overflow-wrap:anywhere] sm:text-lg">
                  {item.question}
                </span>
                {indicator === "plus-minus" ? (
                  isOpen ? (
                    <Minus
                      className="size-5 shrink-0 text-brand"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  ) : (
                    <Plus
                      className="size-5 shrink-0 text-brand"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  )
                ) : (
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-brand transition-motion",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden
                  />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(!isOpen && "hidden")}
            >
              <p
                className={cn(
                  "max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg",
                  item.links?.length ? "pb-4" : "pb-8",
                )}
              >
                {item.answer}
              </p>
              {item.links?.length ? (
                <p className="flex max-w-2xl flex-wrap gap-x-6 gap-y-2 pb-8 text-base font-medium">
                  {item.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-brand underline-offset-4 transition-motion hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
