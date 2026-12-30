import { Button } from "@/components/ui/Button";
import { seoPackages } from "@/data/offers";
import { ArrowRight } from "lucide-react";

export function ServiceLokaleSeoPackagesCrossSell({
  title = "Weiterführende lokale SEO-Betreuung",
  lead,
  ctaHref = "/lokale-seo",
  ctaLabel = "Alle SEO-Pakete entdecken",
}: {
  title?: string;
  lead: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const start = seoPackages.find((p) => p.id === "seo-start");
  const basis = seoPackages.find((p) => p.id === "seo-basis");
  const plus = seoPackages.find((p) => p.id === "seo-plus");
  const packages = [
    start && { name: start.name, price: `${start.priceLabel} einmalig` },
    basis && { name: basis.name, price: basis.priceLabel },
    plus && { name: plus.name, price: plus.priceLabel },
  ].filter((p): p is { name: string; price: string } => Boolean(p));

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="lokale-seo-cross-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <div className="rounded-[20px] border border-border bg-white p-6 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.18)] sm:p-8 lg:p-10">
          <h2
            id="lokale-seo-cross-heading"
            className="font-display text-[1.65rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2rem]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
            {lead}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {packages.map((pkg) => (
              <li
                key={pkg.name}
                className="rounded-xl border border-border/80 bg-[#F8FAFC] px-4 py-3"
              >
                <p className="font-semibold text-brand-dark">{pkg.name}</p>
                <p className="mt-1 text-sm tabular-nums text-ink-muted">{pkg.price}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Button href={ctaHref} variant="primary" size="md" className="hero-home-cta group">
              <span className="inline-flex items-center gap-2">
                {ctaLabel}
                <ArrowRight
                  className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}