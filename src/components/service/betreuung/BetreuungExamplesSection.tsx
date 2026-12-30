import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { betreuungExamplesSection } from "@/data/betreuung-page";
import {
  CalendarDays,
  Clock,
  ImageIcon,
  Megaphone,
  Package,
  UserPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [
  CalendarDays,
  Clock,
  UserPlus,
  Package,
  ImageIcon,
  Megaphone,
];

export function BetreuungExamplesSection() {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="betreuung-examples-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={betreuungExamplesSection.eyebrow}
          title={betreuungExamplesSection.title}
          titleId="betreuung-examples-heading"
        />

        <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {betreuungExamplesSection.items.map((item, index) => {
            const Icon = icons[index] ?? Clock;
            return (
              <li
                key={item.title}
                className="flex gap-4 rounded-2xl border border-border bg-white px-5 py-4 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.2)]"
              >
                <div className="relative shrink-0" aria-hidden>
                  <span className="pointer-events-none absolute left-1.5 top-1.5 size-7 rounded-full bg-[color-mix(in_srgb,var(--color-cta)_22%,white)]" />
                  <Icon className="relative z-[1] size-8 stroke-[1.5] text-brand-dark" />
                </div>
                <p className="text-sm font-medium leading-snug text-ink sm:text-base">
                  {item.title}
                </p>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {betreuungExamplesSection.note}
        </p>
      </div>
    </section>
  );
}
