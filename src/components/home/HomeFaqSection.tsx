import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { homeFaqContent, homeFaqItems } from "@/data/home-page";

export function HomeFaqSection() {
  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="home-faq-heading"
    >
      <div className="site-container min-w-0 py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={homeFaqContent.eyebrow}
          title={homeFaqContent.title}
          titleId="home-faq-heading"
        />

        <div className="mt-8 lg:mt-10">
          <FaqAccordion
            items={homeFaqItems}
            indicator="plus-minus"
            defaultOpenIndex={null}
          />
        </div>
      </div>
    </section>
  );
}