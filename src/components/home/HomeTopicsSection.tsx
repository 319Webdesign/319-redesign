import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { homeTopicsContent } from "@/data/home-page";
import { cn } from "@/lib/cn";
import { Accessibility, ArrowRight, Brain, Scale } from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

const topicIcons: Record<string, LucideIcon> = {
  "Digitale Barrierefreiheit": Accessibility,
  "Datenschutz & Cookies": Scale,
  "Sichtbarkeit in der KI-Suche": Brain,
};

export function HomeTopicsSection() {
  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="home-topics-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={homeTopicsContent.eyebrow}
          title={homeTopicsContent.title}
          lead={homeTopicsContent.lead}
          titleId="home-topics-heading"
        />

        <ul className="mt-8 grid list-none gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {homeTopicsContent.items.map((item) => {
            const Icon = topicIcons[item.title] ?? Accessibility;

            return (
              <li key={item.title}>
                <article
                  className={cn(
                    "flex h-full flex-col rounded-[18px] border border-brand/15 bg-brand px-6 py-6 sm:px-7 sm:py-7",
                    "transition-transform duration-300 motion-safe:hover:-translate-y-0.5",
                    item.accent,
                    "border-t-2",
                  )}
                >
                  <Icon
                    className="size-6 text-cta"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/72 sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                  <p className="mt-5">
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-cta transition-colors hover:text-cta-hover"
                    >
                      {item.cta}
                      <ArrowRight
                        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}