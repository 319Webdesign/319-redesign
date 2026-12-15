import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

export type RelatedLinkItem = {
  label: string;
  text: string;
  href: string;
};

export type RelatedLinksProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  items: readonly RelatedLinkItem[];
  className?: string;
};

export function RelatedLinks({
  eyebrow,
  title,
  lead,
  items,
  className,
}: RelatedLinksProps) {
  if (items.length === 0) return null;

  return (
    <section className={cn("border-b border-border bg-bg", className)}>
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <Reveal variant="slide">
          <SectionHeader eyebrow={eyebrow} title={title} lead={lead} />
        </Reveal>
        <ul className="mt-12 border-t border-border sm:mt-14">
          {items.map((item, index) => (
            <li key={item.href} className="border-b border-border">
              <Reveal variant="slide" delay={index * 0.04}>
                <Link
                  href={item.href}
                  className="group grid gap-3 py-6 transition-colors sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-8"
                >
                  <span className="font-display text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-brand sm:col-span-5 sm:text-2xl">
                    {item.label}
                  </span>
                  <span className="text-base leading-relaxed text-ink-muted sm:col-span-6 sm:text-lg">
                    {item.text}
                  </span>
                  <span className="inline-flex sm:col-span-1 sm:justify-end">
                    <ArrowRight
                      className="size-5 text-ink-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                      aria-hidden
                    />
                    <span className="sr-only">Weiter zu {item.label}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
