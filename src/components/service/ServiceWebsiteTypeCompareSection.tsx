import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

type CompareColumn = {
  title: string;
  priceHint: string;
  items: readonly string[];
  href?: string;
  linkLabel?: string;
};

export function ServiceWebsiteTypeCompareSection({
  title,
  columns,
}: {
  title: string;
  columns: readonly [CompareColumn, CompareColumn];
}) {
  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="website-type-compare-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow="Vergleich"
          title={title}
          titleId="website-type-compare-heading"
        />

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-7">
          {columns.map((column) => (
            <article
              key={column.title}
              className="flex h-full flex-col rounded-[20px] border border-border bg-white p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-semibold tracking-tight text-brand-dark">
                  {column.title}
                </h3>
                <p className="shrink-0 text-sm font-semibold text-brand-dark">
                  {column.priceHint}
                </p>
              </div>
              <ul className="mt-5 space-y-2.5">
                {column.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-snug text-ink sm:text-[0.9375rem]"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-cta"
                      strokeWidth={2.25}
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
              {column.href && column.linkLabel ? (
                <p className="mt-6 pt-2">
                  <Link
                    href={column.href}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    {column.linkLabel}
                    <ArrowRight
                      className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}