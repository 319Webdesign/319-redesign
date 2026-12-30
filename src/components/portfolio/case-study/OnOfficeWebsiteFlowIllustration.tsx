import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";
import { Building2, Globe, Plug, RefreshCw } from "lucide-react";

export type FlowStep = {
  icon: LucideIcon;
  label: string;
  sub: string;
};

const defaultSteps: FlowStep[] = [
  { icon: Building2, label: "onOffice", sub: "Datenpflege im System" },
  {
    icon: RefreshCw,
    label: "Automatische Synchronisierung",
    sub: "Objekte übernehmen",
  },
  { icon: Globe, label: "Immobilienwebsite", sub: "Aktuelle Angebote" },
];

export function OnOfficeWebsiteFlowIllustration({
  steps = defaultSteps,
  compact = false,
  caption = "Illustration · Datenfluss",
  className,
}: {
  steps?: FlowStep[];
  compact?: boolean;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[22px] border border-white/15 bg-[#0c1f38]/90 shadow-[0_28px_56px_-24px_rgba(0,0,0,0.55)]",
        compact ? "p-5 sm:p-6" : "p-7 sm:p-9 lg:scale-[1.04] lg:origin-center",
        className,
      )}
      aria-label="Schematische Darstellung: Datenfluss von onOffice zur Immobilienwebsite"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
        {caption}
      </p>
      <div
        className={cn(
          "mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2",
          compact &&
            "mt-5 gap-3 lg:flex-col lg:items-stretch xl:flex-row xl:items-center",
        )}
      >
        {steps.map((step, index) => (
          <span key={step.label} className="contents">
            <FlowNode step={step} compact={compact} />
            {index < steps.length - 1 ? (
              <FlowArrow compact={compact} />
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Maklersoftware → Schnittstelle → Website (Leistungsseite Immobilienmakler) */
export const immobilienmaklerFlowSteps: FlowStep[] = [
  { icon: Building2, label: "Maklersoftware", sub: "z. B. onOffice" },
  { icon: Plug, label: "Schnittstelle", sub: "technisch geprüft" },
  { icon: Globe, label: "Immobilienwebsite", sub: "Objekte anzeigen" },
];

function FlowNode({ step, compact }: { step: FlowStep; compact?: boolean }) {
  const Icon = step.icon;
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center rounded-2xl border border-white/14 bg-white/[0.07] text-center",
        compact ? "px-4 py-4 sm:min-h-[7.25rem]" : "px-5 py-6 sm:min-h-[8.5rem]",
      )}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-full bg-cta/22 text-cta ring-1 ring-cta/35",
          compact ? "size-11" : "size-14",
        )}
      >
        <Icon className={compact ? "size-5" : "size-6"} strokeWidth={2} aria-hidden />
      </span>
      <p
        className={cn(
          "mt-3 font-semibold leading-snug text-white",
          compact ? "text-sm" : "text-base",
        )}
      >
        {step.label}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-white/60 sm:text-sm">
        {step.sub}
      </p>
    </div>
  );
}

function FlowArrow({ compact }: { compact?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center py-1 text-cta sm:px-1"
      aria-hidden
    >
      <svg
        viewBox="0 0 56 28"
        className={cn(
          "rotate-90 fill-none sm:rotate-0",
          compact ? "h-6 w-12" : "h-7 w-14 sm:h-6 sm:w-12",
        )}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 14h46m0 0-7-7m7 7-7 7"
          stroke="currentColor"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}