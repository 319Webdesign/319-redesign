import { ServiceOverviewVisual } from "@/components/leistungen/ServiceOverviewVisual";
import type { ServiceOverviewItem } from "@/data/service-overview";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServiceOverviewCard({ item }: { item: ServiceOverviewItem }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[20px] border border-border/80 bg-white",
        "shadow-[0_14px_40px_-28px_rgba(15,23,42,0.28)]",
        "transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-1",
        "motion-safe:hover:shadow-[0_22px_52px_-26px_rgba(15,23,42,0.32)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
      )}
    >
      <ServiceOverviewVisual visual={item.visual} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight text-brand-dark sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
          {item.description}
        </p>

        <div className="mt-auto pt-5">
          <ul className="space-y-1" aria-label="Preisorientierung">
            {item.priceLines.map((line) => (
              <li
                key={line}
                className="text-sm font-semibold text-brand-dark sm:text-[0.9375rem]"
              >
                {line}
              </li>
            ))}
          </ul>

          <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors group-hover:text-brand-dark">
            <span>{item.linkLabel}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </p>
        </div>
      </div>
    </Link>
  );
}