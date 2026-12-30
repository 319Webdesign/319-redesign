import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { cn } from "@/lib/cn";
import {
  AlertCircle,
  Clock,
  MapPin,
  Search,
  Smartphone,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const problemIconSearchMapPinStar: LucideIcon[] = [
  Search,
  MapPin,
  Star,
];

const defaultIcons: LucideIcon[] = [AlertCircle, Search, Sparkles];
const sixGridIcons: LucideIcon[] = [
  Sparkles,
  AlertCircle,
  Smartphone,
  Clock,
  Search,
  Wrench,
];

function ProblemIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="relative shrink-0" aria-hidden>
      <span
        className="pointer-events-none absolute left-2 top-2 size-8 rounded-full bg-[color-mix(in_srgb,var(--color-cta)_24%,white)]"
        aria-hidden
      />
      <Icon className="relative z-[1] size-9 stroke-[1.5] text-brand-dark" />
    </div>
  );
}

export function ServiceProblemSection({
  eyebrow,
  title,
  lead,
  items,
  layout = "three-column",
  icons: iconsProp,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  items: readonly { title: string; description: string }[];
  layout?: "three-column" | "six-grid";
  icons?: readonly LucideIcon[];
}) {
  const icons =
    iconsProp ??
    (layout === "six-grid" ? sixGridIcons : defaultIcons);

  return (
    <section className="border-b border-border bg-bg">
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader eyebrow={eyebrow} title={title} lead={lead} />

        {layout === "six-grid" ? (
          <ul className="mt-8 grid list-none grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-x lg:mt-10 lg:grid-cols-3">
            {items.map((item, index) => {
              const Icon = icons[index] ?? AlertCircle;

              return (
                <li
                  key={item.title}
                  className={cn(
                    "px-0 py-6 sm:px-6 sm:py-7 lg:px-8",
                    index < 3 && "lg:border-b lg:border-border",
                  )}
                >
                  <p className="font-display text-sm font-semibold tabular-nums text-brand-dark/45">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="mt-3">
                    <ProblemIcon icon={Icon} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="mt-8 grid list-none gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-border/80">
            {items.map((item, index) => {
              const Icon = icons[index] ?? AlertCircle;

              return (
                <li
                  key={item.title}
                  className={cn(
                    "lg:px-8",
                    index === 0 && "lg:pl-0",
                    index === items.length - 1 && "lg:pr-0",
                  )}
                >
                  <ProblemIcon icon={Icon} />
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-brand-dark sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}