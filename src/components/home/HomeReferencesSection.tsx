import { ReferenceProjectList } from "@/components/home/reference/ReferenceProjectList";
import { resolveHomeReferenceSlides } from "@/data/home-references";
import { getGoogleReviews } from "@/lib/google-reviews";

export async function HomeReferencesSection() {
  const data = await getGoogleReviews();
  const { slides, missing } = resolveHomeReferenceSlides(data.reviews);

  if (slides.length === 0) {
    return null;
  }

  if (missing.length > 0 && process.env.NODE_ENV === "development") {
    console.warn(
      "[HomeReferencesSection] Fehlende Bewertungszuordnung für:",
      missing.join(", "),
    );
  }

  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="home-references-heading"
    >
      <div className="site-container min-w-0 py-8 md:py-12 lg:py-16">
        <header className="max-w-3xl min-w-0 text-left">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-dark">
            <span className="h-px w-8 shrink-0 bg-cta" aria-hidden />
            Referenzen
          </p>

          <h2
            id="home-references-heading"
            className="mt-4 min-w-0 max-w-full font-display text-[2.625rem] font-medium leading-[1.12] tracking-tight text-balance [overflow-wrap:anywhere] text-brand-dark sm:text-[2.75rem] lg:text-[3rem]"
          >
            Echte Projekte. Echte Kundenstimmen.
          </h2>

          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted lg:text-xl">
            Entdecken Sie ausgewählte Projekte und erfahren Sie, wie meine
            Kunden die Zusammenarbeit erlebt haben.
          </p>
        </header>

        <ReferenceProjectList slides={slides} />
      </div>
    </section>
  );
}