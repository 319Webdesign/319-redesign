import { DigitaleTechLogos } from "@/components/service/digitale/DigitaleTechLogos";
import { digitaleTechSection } from "@/data/digitale-loesungen-page";

export function DigitaleTechSection() {
  const content = digitaleTechSection;

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="digitale-tech-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <h2
          id="digitale-tech-heading"
          className="font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-[2.35rem]"
        >
          {content.title}
        </h2>

        <ul className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {content.items.map((item, index) => (
            <li key={item.title}>
              <article className="h-full rounded-[18px] border border-border bg-white p-6 shadow-[0_12px_36px_-26px_rgba(15,23,42,0.18)]">
                <span className="font-display text-sm font-semibold tabular-nums text-brand/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ul>

        <DigitaleTechLogos />
      </div>
    </section>
  );
}