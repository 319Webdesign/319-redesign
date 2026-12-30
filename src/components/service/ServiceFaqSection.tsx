import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import type { FaqItem } from "@/components/ui/FaqAccordion";

export function ServiceFaqSection({
  eyebrow,
  title,
  items,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  items: FaqItem[];
  titleClassName?: string;
}) {
  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="service-faq-heading"
    >
      <div className="site-container min-w-0 py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          titleId="service-faq-heading"
          titleClassName={
            titleClassName ??
            "max-w-2xl text-balance sm:max-w-xl lg:text-[2.35rem]"
          }
        />

        <div className="mt-8 lg:mt-10">
          <FaqAccordion
            items={items}
            indicator="plus-minus"
            defaultOpenIndex={null}
          />
        </div>
      </div>
    </section>
  );
}