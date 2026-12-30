import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ServiceFeatureRow } from "@/components/service/ServiceFeatureRow";
import type { ServiceFeatureContent } from "@/data/webdesign-page";

export function ServiceFeaturesSection({
  eyebrow,
  title,
  rows,
}: {
  eyebrow: string;
  title: string;
  rows: readonly ServiceFeatureContent[];
}) {
  return (
    <section className="border-b border-border bg-[#F7F8FA]">
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader eyebrow={eyebrow} title={title} />

        <div className="mt-10 space-y-14 lg:mt-12 lg:space-y-16 xl:space-y-[4.5rem]">
          {rows.map((row, index) => (
            <ServiceFeatureRow
              key={row.id}
              row={row}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}