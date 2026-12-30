import { ServiceOverviewCard } from "@/components/leistungen/ServiceOverviewCard";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import {
  itemsForCategory,
  type ServiceOverviewCategoryId,
  serviceOverviewCategories,
} from "@/data/service-overview";
import { cn } from "@/lib/cn";

export function LeistungenCategorySection({
  categoryId,
}: {
  categoryId: ServiceOverviewCategoryId;
}) {
  const config = serviceOverviewCategories.find((c) => c.id === categoryId)!;
  const items = itemsForCategory(categoryId);
  const headingId = `${config.sectionId}-heading`;

  return (
    <section
      id={config.sectionId}
      className={cn(
        "scroll-mt-20 border-b border-border",
        config.muted ? "bg-[#F7F8FA]" : "bg-bg",
      )}
      aria-labelledby={headingId}
    >
      <div
        className={cn(
          "site-container py-10 sm:py-12 lg:py-14",
          config.containerClassName,
        )}
      >
        <HomeSectionHeader
          eyebrow={config.eyebrow}
          title={config.title}
          titleId={headingId}
        />

        <div className={cn("mt-8 lg:mt-10", config.gridClassName)}>
          {items.map((item) => (
            <ServiceOverviewCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}