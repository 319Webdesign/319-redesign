import { InquiryActions } from "@/components/offers/InquiryActions";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  clientProvidesNote,
  separateCostsNote,
  websitePackages,
  websitePriceFactors,
  type WebsitePackage,
} from "@/data/offers";
import { Check } from "lucide-react";

export function PackageCards({
  packages = websitePackages,
  title = "Website-Pakete im Vergleich",
  lead = "Wähle den Umfang, der zu deinem Vorhaben passt. Die Pakete gelten auch als Einstieg, wenn du eine bestehende Website überarbeiten lässt.",
  showFactors = true,
}: {
  packages?: readonly WebsitePackage[];
  title?: string;
  lead?: string;
  showFactors?: boolean;
}) {
  return (
    <section id="pakete" className="scroll-mt-24 border-b border-border bg-bg-soft">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
        <Reveal variant="slide">
          <SectionHeader title={title} lead={lead} />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((item, index) => (
            <Reveal key={item.id} variant="slide" delay={index * 0.05}>
              <article
                id={item.id}
                className="flex h-full scroll-mt-24 flex-col rounded-lg border border-border bg-bg p-6 sm:p-7"
              >
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                  {item.pages}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
                  {item.name}
                </h3>
                <p className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">
                  {item.priceLabel}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {item.result}
                </p>
                <ul className="mt-6 space-y-3">
                  {item.includes.map((entry) => (
                    <li
                      key={entry}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink sm:text-base"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-brand"
                        strokeWidth={2.25}
                        aria-hidden
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <InquiryActions inquiry={item.inquiry} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {showFactors ? (
          <Reveal variant="fade" delay={0.08}>
            <div className="mt-10 max-w-3xl space-y-4 text-base leading-relaxed text-ink-muted">
              <p>{clientProvidesNote}</p>
              <p>
                Der Einstiegspreis gilt für den beschriebenen Umfang. Den Preis
                verändern vor allem:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                {websitePriceFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
              <p>{separateCostsNote}</p>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
