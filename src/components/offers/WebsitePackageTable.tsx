import { Button } from "@/components/ui/Button";
import {
  inquiryCtaLabel,
  websitePackageComparison,
  websitePackages,
  type WebsitePackageCell,
  type WebsitePackageId,
} from "@/data/offers";
import { contactWebdesignPaket } from "@/lib/build-contact-url";
import { cn } from "@/lib/cn";
import { Check, Minus } from "lucide-react";

function CellValue({ value }: { value: WebsitePackageCell }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center text-brand">
        <Check className="size-4 sm:size-5" strokeWidth={2.25} aria-hidden />
        <span className="sr-only">enthalten</span>
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-ink-subtle">
        <Minus className="size-4" strokeWidth={2.25} aria-hidden />
        <span className="sr-only">nicht enthalten</span>
      </span>
    );
  }

  return <span>{value}</span>;
}

function rowSurface(index: number) {
  return index % 2 === 0 ? "bg-bg" : "bg-bg-soft";
}

const packageDivider = "border-l border-border-strong";

export function WebsitePackageTable({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  return (
    <div className={embedded ? undefined : "mt-8"}>
      <p className="mb-3 text-sm text-ink-muted md:hidden">
        Die Tabelle lässt sich seitlich verschieben, damit alle Pakete lesbar
        bleiben.
      </p>
      <div className="overflow-x-auto rounded-lg border border-border bg-bg">
        <table className="w-full min-w-[42rem] border-collapse text-left md:min-w-0 md:table-fixed">
          <caption className="sr-only">
            Vergleich von Landingpage, Firmenwebsite und Business-Website
          </caption>
          <thead>
            <tr className="border-b border-border bg-brand-soft">
              <th
                scope="col"
                className="sticky left-0 z-10 w-[9.5rem] bg-brand-soft px-3 py-4 text-sm font-medium text-ink-muted shadow-[1px_0_0_0_var(--color-border)] sm:w-[28%] sm:px-5"
              >
                Leistung
              </th>
              {websitePackages.map((item) => (
                <th
                  key={item.id}
                  id={item.id}
                  scope="col"
                  className={`${packageDivider} scroll-mt-24 px-3 py-4 text-center align-bottom sm:px-4`}
                >
                  <span className="block font-display text-base font-medium tracking-tight text-ink sm:text-lg">
                    {item.name}
                  </span>
                  <span className="mt-2 block font-display text-xl font-medium tracking-tight text-brand sm:text-2xl">
                    {item.priceLabel}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {websitePackageComparison.map((row, index) => {
              const surface = rowSurface(index);
              return (
                <tr key={row.label} className={cn("border-b border-border", surface)}>
                  <th
                    scope="row"
                    className={cn(
                      "sticky left-0 z-10 px-3 py-3 text-sm font-medium leading-snug text-ink shadow-[1px_0_0_0_var(--color-border)] sm:px-5",
                      surface,
                    )}
                  >
                    {row.label}
                  </th>
                  {websitePackages.map((item) => (
                    <td
                      key={item.id}
                      className={`${packageDivider} px-3 py-3 text-center text-sm leading-snug text-ink-muted sm:px-4`}
                    >
                      <CellValue
                        value={row.values[item.id as WebsitePackageId]}
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
            <tr className="bg-bg-muted">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-bg-muted px-3 py-4 text-sm font-medium text-ink shadow-[1px_0_0_0_var(--color-border)] sm:px-5"
              >
                Anfrage
              </th>
              {websitePackages.map((item) => (
                <td
                  key={item.id}
                  className={`${packageDivider} px-3 py-4 text-center sm:px-4`}
                >
                  <Button
                    href={contactWebdesignPaket(item.id, "webdesign")}
                    variant="primary"
                    size="sm"
                    className="h-auto min-h-10 w-full whitespace-normal px-3 py-2 text-sm leading-tight sm:min-h-12"
                  >
                    {inquiryCtaLabel}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
