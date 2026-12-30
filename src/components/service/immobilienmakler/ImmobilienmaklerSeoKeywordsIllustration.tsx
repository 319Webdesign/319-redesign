import { Search } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const keywordRows = [
  {
    term: "Immobilienmakler Weinheim",
    region: "Weinheim",
    intent: "Makler",
    status: "relevant",
  },
  {
    term: "Haus verkaufen Darmstadt",
    region: "Darmstadt",
    intent: "Eigentümer",
    status: "relevant",
  },
  {
    term: "Maklerbüro Rhein-Main",
    region: "Rhein-Main",
    intent: "Regional",
    status: "relevant",
  },
  {
    term: "Immobilienbewertung Groß-Gerau",
    region: "Groß-Gerau",
    intent: "Eigentümer",
    status: "prüfen",
  },
] as const;

export function ImmobilienmaklerSeoKeywordsIllustration({
  link,
}: {
  link: { href: string; label: string };
}) {
  return (
    <figure className="min-h-[22rem] overflow-hidden rounded-[22px] border border-border bg-gradient-to-b from-white to-[#F4F6F9] shadow-[0_28px_64px_-30px_rgba(15,23,42,0.26)] sm:min-h-[24rem]">
      <div className="flex h-full flex-col p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Illustrative Keyword-Übersicht
          </p>
          <span className="rounded-full bg-cta/15 px-2.5 py-0.5 text-[0.625rem] font-semibold text-brand-dark ring-1 ring-cta/25">
            Keine echten Rankings
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-full border border-border/90 bg-white px-4 py-3 shadow-sm">
          <Search className="size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
          <span className="text-sm font-medium text-ink sm:text-base">
            Beispiel: Immobilienmakler Weinheim
          </span>
        </div>

        <div className="mt-5 min-h-0 flex-1 overflow-hidden rounded-xl border border-border/80 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-[#F8FAFC] text-[0.6875rem] uppercase tracking-wide text-ink-subtle sm:text-xs">
                <th className="px-4 py-3 font-semibold">Suchanfrage</th>
                <th className="hidden px-2 py-3 font-semibold md:table-cell">Region</th>
                <th className="hidden px-4 py-3 font-semibold sm:table-cell">Kontext</th>
                <th className="px-4 py-3 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {keywordRows.map((row) => (
                <tr key={row.term} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3 font-medium leading-snug text-ink">
                    {row.term}
                  </td>
                  <td className="hidden px-2 py-3 text-ink-muted md:table-cell">
                    {row.region}
                  </td>
                  <td className="hidden px-4 py-3 text-ink-muted sm:table-cell">
                    {row.intent}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={
                        row.status === "relevant"
                          ? "inline-flex rounded-full bg-[#E8F5EC] px-2.5 py-1 text-[0.6875rem] font-medium text-[#1B6B3A] sm:text-xs"
                          : "inline-flex rounded-full bg-[#FFF8E6] px-2.5 py-1 text-[0.6875rem] font-medium text-[#8A6B12] sm:text-xs"
                      }
                    >
                      {row.status === "relevant" ? "relevant" : "prüfen"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5">
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand"
          >
            {link.label}
            <ArrowRight
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </p>
      </div>
    </figure>
  );
}