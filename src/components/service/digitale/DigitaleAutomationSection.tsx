import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { digitaleAutomationSection } from "@/data/digitale-loesungen-page";
import { ArrowDown, Bell, ClipboardList, FormInput, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const stepIcons: LucideIcon[] = [FormInput, Server, ClipboardList, Bell];

function StepCard({
  step,
  index,
  Icon,
}: {
  step: (typeof digitaleAutomationSection.steps)[number];
  index: number;
  Icon: LucideIcon;
}) {
  return (
    <article className="h-full rounded-[18px] border border-border bg-white p-5 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.22)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--color-cta)_18%,white)]">
          <Icon className="size-5 stroke-[1.5] text-brand-dark" aria-hidden />
        </span>
        <span className="font-display text-sm font-semibold tabular-nums text-brand/35">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-brand-dark">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
    </article>
  );
}

function HorizontalArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center px-1 sm:px-2" aria-hidden>
      <svg className="h-6 w-9 sm:w-10" viewBox="0 0 40 24" fill="none">
        <path
          d="M2 12 H28"
          stroke="#F5C400"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 4"
          className="motion-safe:animate-pulse motion-reduce:animate-none"
        />
        <path d="M28 7 L36 12 L28 17" stroke="#1B4F8C" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function VerticalArrow() {
  return (
    <div className="flex justify-center py-2" aria-hidden>
      <div className="flex flex-col items-center gap-0.5">
        <span className="h-5 w-px bg-gradient-to-b from-cta/80 to-brand/30 motion-safe:animate-pulse motion-reduce:animate-none" />
        <ArrowDown className="size-4 text-brand" strokeWidth={2} />
      </div>
    </div>
  );
}

export function DigitaleAutomationSection() {
  const { steps } = digitaleAutomationSection;

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="digitale-automation-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={digitaleAutomationSection.eyebrow}
          title={digitaleAutomationSection.title}
          lead={digitaleAutomationSection.lead}
          titleId="digitale-automation-heading"
        />
        <p className="mt-2 text-sm text-ink-subtle">{digitaleAutomationSection.disclaimer}</p>

        <ol className="mt-10 hidden list-none items-stretch lg:mt-12 lg:flex lg:gap-0">
          {steps.flatMap((step, index) => {
            const Icon = stepIcons[index] ?? FormInput;
            const items = [
              <li key={step.title} className="min-w-0 flex-1">
                <StepCard step={step} index={index} Icon={Icon} />
              </li>,
            ];
            if (index < steps.length - 1) {
              items.push(
                <li key={`arrow-${step.title}`} className="flex items-center" aria-hidden>
                  <HorizontalArrow />
                </li>,
              );
            }
            return items;
          })}
        </ol>

        <ol className="mt-10 list-none lg:hidden">
          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? FormInput;
            return (
              <li key={step.title}>
                <StepCard step={step} index={index} Icon={Icon} />
                {index < steps.length - 1 ? <VerticalArrow /> : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}