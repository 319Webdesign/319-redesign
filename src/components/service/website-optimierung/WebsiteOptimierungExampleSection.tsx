import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import {
  websiteOptimierungExample,
  websiteOptimierungExampleId,
} from "@/data/website-optimierung-page";
import { ArrowRight, FileText, MessageSquare, MousePointerClick } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const partIcons: LucideIcon[] = [FileText, MousePointerClick, MessageSquare];

export function WebsiteOptimierungExampleSection() {
  const content = websiteOptimierungExample;

  return (
    <section
      id={websiteOptimierungExampleId}
      className="scroll-mt-24 border-b border-border bg-[#F7F8FA]"
      aria-labelledby="website-opt-example-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={content.badge}
          title={content.title}
          lead={content.text}
          titleId="website-opt-example-heading"
        />

        <ol className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {content.parts.map((part, index) => {
            const Icon = partIcons[index] ?? FileText;
            return (
              <li
                key={part.title}
                className="relative rounded-[18px] border border-border bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.2)]"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="size-5" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-brand-dark">
                  {part.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {part.text}
                </p>
                {index < content.parts.length - 1 ? (
                  <ArrowRight
                    className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-brand/35 lg:block"
                    aria-hidden
                  />
                ) : null}
              </li>
            );
          })}
        </ol>

        <p className="mt-6 text-sm text-ink-subtle">{content.note}</p>
      </div>
    </section>
  );
}