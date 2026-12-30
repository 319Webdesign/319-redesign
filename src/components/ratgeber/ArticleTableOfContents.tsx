"use client";

import { cn } from "@/lib/cn";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export type TocEntry = { id: string; title: string };

const HEADER_OFFSET = 112;

function resolveActiveId(entries: TocEntry[]): string {
  const offset = HEADER_OFFSET + 20;
  let current = entries[0]?.id ?? "";
  for (const entry of entries) {
    const el = document.getElementById(entry.id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= offset) {
      current = entry.id;
    }
  }
  return current;
}

export function ArticleTableOfContents({
  entries,
  mobileOnly = false,
}: {
  entries: TocEntry[];
  mobileOnly?: boolean;
}) {
  const [activeId, setActiveId] = useState(entries[0]?.id ?? "");

  useEffect(() => {
    const update = () => setActiveId(resolveActiveId(entries));

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  const list = (
    <ol className="space-y-2 text-sm">
      {entries.map((entry) => {
        const isActive = activeId === entry.id;
        return (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn(
                "block border-l-2 py-0.5 pl-3 leading-snug transition-colors",
                isActive
                  ? "border-brand font-medium text-brand"
                  : "border-transparent text-ink-muted hover:border-brand/40 hover:text-brand",
              )}
            >
              {entry.title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (mobileOnly) {
    return (
      <details className="group mb-8 rounded-2xl border border-border bg-bg-soft lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-medium text-ink">
          Inhaltsverzeichnis
          <ChevronDown
            className="size-4 text-ink-subtle transition-transform group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <nav aria-label="Inhaltsverzeichnis" className="border-t border-border px-5 py-4">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Inhaltsverzeichnis" className="hidden lg:block">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
        Inhalt
      </p>
      <div className="mt-4 max-h-[calc(100vh-8.5rem)] overflow-y-auto pr-2">
        {list}
      </div>
    </nav>
  );
}