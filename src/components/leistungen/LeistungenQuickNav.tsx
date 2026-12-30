import { serviceOverviewNav } from "@/data/service-overview";
import { cn } from "@/lib/cn";
import { Code2, Layers, Search } from "lucide-react";
import Link from "next/link";

const icons = {
  webdesign: Code2,
  sichtbarkeit: Search,
  "design-betreuung": Layers,
} as const;

export function LeistungenQuickNav() {
  return (
    <nav
      aria-label="Leistungskategorien"
      className="border-b border-border bg-white"
    >
      <div className="site-container max-w-6xl py-4 sm:py-5">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
          {serviceOverviewNav.map((item) => {
            const Icon = icons[item.id];
            return (
              <li key={item.id} className="min-w-0 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl border border-border/80 px-3 py-2.5 sm:border-0 sm:px-2 sm:py-2",
                    "text-sm font-semibold text-brand-dark transition-colors",
                    "hover:border-cta/35 hover:bg-cta/5 sm:hover:bg-transparent",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                  )}
                >
                  <Icon
                    className="size-[1.125rem] shrink-0 text-brand transition-colors group-hover:text-cta"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="text-pretty leading-snug">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}