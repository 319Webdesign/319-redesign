import { ArrowRight, ClipboardList, Rocket, Search } from "lucide-react";
import Image from "next/image";

const phases = [
  {
    key: "vorher",
    label: "Vor dem Umbau",
    icon: Search,
    items: ["URLs erfassen", "Search Console auswerten", "Weiterleitungen planen"],
    image: "/tierhotel-vorher.png",
    imageAlt: "Vorher: älterer Webauftritt Tierhotel Rhein-Main",
  },
  {
    key: "waehrend",
    label: "Während der Umsetzung",
    icon: ClipboardList,
    items: ["URL-Plan & Inhalte", "Technik & Testumgebung", "301-Weiterleitungen vorbereiten"],
    image: null,
  },
  {
    key: "nachher",
    label: "Livegang & danach",
    icon: Rocket,
    items: ["Monitoring in den ersten Wochen", "Sitemap & URL-Prüfung", "Kennzahlen vergleichen"],
    image: "/tierhotel-header.png",
    imageAlt: "Nachher: überarbeitete Website Tierhotel Rhein-Main",
  },
] as const;

export function ArticleInfographicRelaunch() {
  return (
    <figure className="my-2 rounded-2xl border border-border bg-gradient-to-b from-white to-[#F4F6F9] p-5 sm:p-7">
      <figcaption className="font-display text-lg font-medium text-ink">
        Relaunch in drei Phasen
      </figcaption>
      <p className="mt-1 text-sm text-ink-muted">
        Ablauf wie in der Checkliste des Artikels – am Beispiel Tierhotel Rhein-Main
      </p>
      <ol className="mt-6 grid gap-4 lg:grid-cols-3">
        {phases.map((phase, index) => {
          const Icon = phase.icon;
          return (
            <li key={phase.key} className="relative flex flex-col rounded-xl border border-border bg-white p-4 shadow-sm">
              {index < phases.length - 1 ? (
                <ArrowRight
                  className="absolute -right-3 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-brand lg:block"
                  aria-hidden
                />
              ) : null}
              <h3 className="flex items-center gap-2 text-sm font-semibold text-brand">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand/10">
                  <Icon className="size-4" strokeWidth={2} aria-hidden />
                </span>
                {phase.label}
              </h3>
              {phase.image ? (
                <div className="mt-3 overflow-hidden rounded-lg border border-border/80">
                  <Image
                    src={phase.image}
                    alt={phase.imageAlt}
                    width={400}
                    height={240}
                    className="h-auto w-full object-cover object-top"
                    sizes="240px"
                  />
                </div>
              ) : (
                <div className="mt-3 flex min-h-[7rem] flex-col justify-center rounded-lg border border-dashed border-border bg-bg-soft px-3 py-4 text-center text-xs text-ink-muted">
                  Planung, Weiterleitungen und technische Absicherung
                </div>
              )}
              <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                {phase.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-cta" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}