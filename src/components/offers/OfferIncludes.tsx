import { PackageNotes } from "@/components/offers/PackageNotes";
import { cn } from "@/lib/cn";
import { Check } from "lucide-react";

function rowSurface(index: number) {
  return index % 2 === 0 ? "bg-bg" : "bg-bg-soft";
}

export function OfferIncludes({
  title = "Das bekommst du",
  lead,
  items,
  note,
  priceLabel,
}: {
  title?: string;
  lead?: string;
  items: readonly string[];
  note?: string | readonly string[];
  priceLabel?: string;
}) {
  const notes = note ? (Array.isArray(note) ? note : [note]) : [];
  return (
    <section
      id="pakete"
      className="scroll-mt-24 border-b border-border bg-bg-soft"
    >
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
        <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {lead ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            {lead}
          </p>
        ) : null}
        <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-bg">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-border bg-brand-soft">
                <th
                  scope="col"
                  className="px-4 py-4 text-sm font-medium text-ink-muted sm:px-5"
                >
                  Leistung
                </th>
                <th
                  scope="col"
                  className="border-l border-border-strong px-4 py-4 text-center align-bottom sm:px-5"
                >
                  <span className="block font-display text-base font-medium tracking-tight text-ink sm:text-lg">
                    Enthalten
                  </span>
                  {priceLabel ? (
                    <span className="mt-2 block font-display text-xl font-medium tracking-tight text-brand sm:text-2xl">
                      {priceLabel}
                    </span>
                  ) : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => {
                const surface = rowSurface(index);
                return (
                  <tr
                    key={item}
                    className={cn(
                      "border-b border-border last:border-b-0",
                      surface,
                    )}
                  >
                    <th
                      scope="row"
                      className={cn(
                        "px-4 py-3 text-sm font-medium leading-snug text-ink sm:px-5 sm:text-base",
                        surface,
                      )}
                    >
                      {item}
                    </th>
                    <td className="border-l border-border-strong px-4 py-3 text-center sm:px-5">
                      <span className="inline-flex items-center justify-center text-brand">
                        <Check
                          className="size-4 sm:size-5"
                          strokeWidth={2.25}
                          aria-hidden
                        />
                        <span className="sr-only">enthalten</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {notes.length > 0 ? (
          <PackageNotes>
            {notes.map((entry) => (
              <p key={entry}>{entry}</p>
            ))}
          </PackageNotes>
        ) : null}
      </div>
    </section>
  );
}
