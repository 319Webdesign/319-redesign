import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PricingPackageCards } from "@/components/pricing/PricingPackageCards";
import {
  homePricingIntro,
  homePricingMoreServices,
  homePricingPackages,
} from "@/data/home-page";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HomePricingSection() {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="home-pricing-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={homePricingIntro.eyebrow}
          title={homePricingIntro.title}
          lead={homePricingIntro.lead}
          titleId="home-pricing-heading"
        />

        <PricingPackageCards packages={homePricingPackages} ctaVariant="link" />

        <nav
          aria-label="Weitere Leistungen"
          className="mt-8 border-t border-border pt-8 lg:mt-10"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {homePricingMoreServices.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link
              href="/leistungen"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand"
            >
              Alle Leistungen ansehen
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </p>
        </nav>
      </div>
    </section>
  );
}