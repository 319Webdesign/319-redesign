"use client";

import { leistungenMegaMenu, type NavMegaMenuConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

type LeistungenMegaMenuProps = {
  open: boolean;
  onClose: () => void;
  onNavigate?: () => void;
  config?: NavMegaMenuConfig;
};

export function LeistungenMegaMenu({
  open,
  onClose,
  onNavigate,
  config = leistungenMegaMenu,
}: LeistungenMegaMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="menu"
      aria-label={config.ariaLabel}
      className="mega-menu-enter absolute inset-x-0 top-full z-40 hidden border-t border-border bg-bg shadow-[var(--shadow-nav)] lg:block"
    >
      <div className="site-container py-7 lg:py-8">
        <div className="grid grid-cols-2 gap-8 lg:gap-6 xl:grid-cols-4 xl:gap-10">
          {config.columns.map((column, index) => (
            <div
              key={column.title}
              className={cn(
                index > 0 && "border-l border-border pl-6 lg:pl-8",
              )}
            >
              <p className="nav-mega-category">{column.title}</p>
              <ul className="mt-3 space-y-0.5">
                {column.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      role="menuitem"
                      onClick={onNavigate}
                      className="nav-menu-link block py-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {config.footer ? (
          <div className="mt-6 border-t border-border pt-4">
            <Link
              href={config.footer.overviewHref}
              onClick={onNavigate}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-brand"
            >
              {config.footer.overviewLabel}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden
              />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}