import { cn } from "@/lib/cn";
import { BedDouble, MapPin, Ruler } from "lucide-react";

/** Platzhalter bis ein echter Objektdetail-Screenshot vorliegt */
export function ImmobilienDetailIllustration({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[20px] border border-border/80 bg-[#F7F8FA] p-5 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)] sm:p-6",
        className,
      )}
      aria-label="Schematische Darstellung einer Immobilien-Detailseite"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        Illustration · Objektdetail
      </p>
      <div className="mt-4 overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
        <div className="aspect-[16/9] bg-gradient-to-br from-[#dbe8f5] via-[#e8eef5] to-[#cfdce9]" />
        <div className="space-y-3 p-4">
          <div className="h-5 w-[72%] rounded-md bg-brand-dark/10" aria-hidden />
          <p className="flex items-center gap-2 text-xs text-ink-muted">
            <MapPin className="size-3.5 shrink-0 text-brand" aria-hidden />
            <span className="h-3 w-40 rounded bg-ink-subtle/20" />
          </p>
          <ul className="grid grid-cols-3 gap-2 pt-1">
            {[
              { icon: Ruler, label: "Fläche" },
              { icon: BedDouble, label: "Zimmer" },
              { icon: MapPin, label: "Lage" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="rounded-lg border border-border/70 bg-bg/80 px-2 py-2 text-center"
              >
                <Icon className="mx-auto size-4 text-brand" aria-hidden />
                <span className="mt-1 block text-[10px] font-medium text-ink-subtle">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <div className="h-9 w-full rounded-lg bg-cta/25" aria-hidden />
        </div>
      </div>
    </div>
  );
}