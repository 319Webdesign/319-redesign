import { cn } from "@/lib/cn";
import { MessageSquare, Search, ShieldCheck, type LucideIcon } from "lucide-react";

type BenefitItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const benefits: BenefitItem[] = [
  {
    title: "Mehr Anfragen",
    description:
      "Machen Sie es Interessenten einfach, ein Angebot anzufordern oder direkt Kontakt aufzunehmen.",
    icon: MessageSquare,
  },
  {
    title: "Bessere Sichtbarkeit",
    description:
      "Werden Sie bei Google gefunden, wenn Menschen aus Ihrer Region nach Ihren Leistungen suchen.",
    icon: Search,
  },
  {
    title: "Mehr Vertrauen",
    description:
      "Zeigen Sie mit echten Projekten und Kundenstimmen, warum Ihr Betrieb die richtige Wahl ist.",
    icon: ShieldCheck,
  },
];

function BenefitIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="relative shrink-0 lg:mb-3.5" aria-hidden>
      <span
        className="pointer-events-none absolute left-2 top-2 size-8 rounded-full bg-[color-mix(in_srgb,var(--color-cta)_24%,white)]"
        aria-hidden
      />
      <Icon className="relative z-[1] size-9 stroke-[1.5] text-brand-dark sm:size-10" />
    </div>
  );
}

export function HomeBenefitsSection() {
  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="home-benefits-heading"
    >
      <div className="site-container py-10 md:py-14 lg:py-[4.25rem] xl:py-20">
        <header className="max-w-3xl text-left">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-dark">
            <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
            Ihre Vorteile
          </p>

          <h2
            id="home-benefits-heading"
            className="mt-4 font-display text-[2.625rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2.75rem] lg:text-[3rem]"
          >
            Mehr als nur eine schöne Website.
          </h2>

          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted lg:text-xl">
            Ihre Website arbeitet für Sie – auch nach Feierabend.
          </p>
        </header>

        <ul className="mt-10 grid list-none gap-0 lg:mt-11 lg:grid-cols-3 lg:divide-x lg:divide-border">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <li
                key={benefit.title}
                className={cn(
                  "border-b border-border py-7 last:border-b-0 lg:border-b-0 lg:py-0",
                  index === 0 && "lg:pr-10 xl:pr-12",
                  index === 1 && "lg:px-10 xl:px-12",
                  index === 2 && "lg:pl-10 xl:pl-12",
                )}
              >
                <div className="flex items-start gap-4 lg:block">
                  <BenefitIcon icon={Icon} />

                  <div className="min-w-0">
                    <h3 className="font-display text-[1.375rem] font-semibold leading-snug tracking-tight text-brand-dark sm:text-[1.5rem]">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-pretty text-base leading-[1.6] text-ink-muted sm:text-[1.0625rem]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}