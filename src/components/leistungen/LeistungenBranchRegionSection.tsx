import { leistungenBranchRegion } from "@/data/service-overview";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function LeistungenBranchRegionSection() {
  return (
    <section
      className="border-b border-border bg-brand-dark text-white"
      aria-labelledby="leistungen-branche-region-heading"
    >
      <div className="site-container max-w-6xl py-12 sm:py-14 lg:py-16">
        <h2
          id="leistungen-branche-region-heading"
          className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {leistungenBranchRegion.title}
        </h2>

        <div className="mt-10 grid gap-10 sm:gap-12 md:grid-cols-2 md:gap-8">
          {leistungenBranchRegion.columns.map((column) => (
            <div key={column.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                {column.title}
              </p>
              <ul className="mt-5 divide-y divide-white/12 border-t border-white/12">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-4 py-4 text-base font-medium text-white transition-colors hover:text-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="size-4 shrink-0 text-cta transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}