import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServiceContextLinksSection({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="service-context-links-heading"
    >
      <div className="site-container py-8 md:py-10 lg:py-12">
        <h2
          id="service-context-links-heading"
          className="font-display text-xl font-medium tracking-tight text-brand-dark sm:text-2xl"
        >
          {title}
        </h2>

        <ul className="mt-6 grid list-none gap-x-8 gap-y-3 sm:mt-7 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group inline-flex max-w-full items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span className="min-w-0">{item.label}</span>
                <ArrowRight
                  className="size-4 shrink-0 text-brand/80 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}