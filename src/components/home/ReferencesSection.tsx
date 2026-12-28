import { BeforeAfterCompare } from "@/components/home/BeforeAfterCompare";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ReferencesSection() {
  return (
    <section className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <div id="vorher-nachher" className="scroll-mt-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Vorher / Nachher"
              title="Der Unterschied ist sichtbar"
              lead="Von veraltet und austauschbar zu klar, schnell und anfrageorientiert."
              align="center"
            />
          </Reveal>

          <Reveal variant="scale" delay={0.08}>
            <div className="mt-8 sm:mt-10">
              <BeforeAfterCompare />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}