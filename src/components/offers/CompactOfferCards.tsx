import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { compactOffers } from "@/data/offers";
import { cn } from "@/lib/cn";
import Link from "next/link";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-motion hover:text-brand-dark";

function rowSurface(index: number) {
  return index % 2 === 0 ? "bg-bg" : "bg-bg-soft";
}

export function CompactOfferCards({
  title = "Angebote und Einstiegspreise",
  lead = "So unterscheidest du schnell, welches Angebot zu deinem Vorhaben passt.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
        <Reveal variant="slide">
          <SectionHeader title={title} lead={lead} />
        </Reveal>
        <p className="mt-8 mb-3 text-sm text-ink-muted md:hidden">
          Die Tabelle lässt sich seitlich verschieben, damit alle Angebote
          lesbar bleiben.
        </p>
        <div className="mt-3 overflow-x-auto rounded-lg border border-border bg-bg md:mt-8">
          <table className="w-full min-w-[40rem] border-collapse text-left md:min-w-0">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-border bg-brand-soft">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-brand-soft px-3 py-4 text-sm font-medium text-ink-muted shadow-[1px_0_0_0_var(--color-border)] sm:px-5"
                >
                  Angebot
                </th>
                <th
                  scope="col"
                  className="border-l border-border-strong px-3 py-4 text-center text-sm font-medium text-ink sm:px-4"
                >
                  Preis
                </th>
                <th
                  scope="col"
                  className="border-l border-border-strong px-3 py-4 text-sm font-medium text-ink sm:px-4"
                >
                  Ergebnis
                </th>
                <th
                  scope="col"
                  className="border-l border-border-strong px-3 py-4 text-center text-sm font-medium text-ink sm:px-4"
                >
                  Weiter
                </th>
              </tr>
            </thead>
            <tbody>
              {compactOffers.map((offer, index) => {
                const surface = rowSurface(index);
                return (
                  <tr
                    key={offer.id}
                    className={cn("border-b border-border last:border-b-0", surface)}
                  >
                    <th
                      scope="row"
                      className={cn(
                        "sticky left-0 z-10 px-3 py-3 text-sm font-medium leading-snug text-ink shadow-[1px_0_0_0_var(--color-border)] sm:px-5",
                        surface,
                      )}
                    >
                      {offer.name}
                    </th>
                    <td className="border-l border-border-strong px-3 py-3 text-center font-display text-sm font-medium tracking-tight text-brand sm:px-4 sm:text-base">
                      {offer.priceLabel}
                    </td>
                    <td className="border-l border-border-strong px-3 py-3 text-sm leading-snug text-ink-muted sm:px-4">
                      {offer.result}
                    </td>
                    <td className="border-l border-border-strong px-3 py-3 text-center sm:px-4">
                      <Link href={offer.href} className={textLink}>
                        {offer.linkLabel}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
