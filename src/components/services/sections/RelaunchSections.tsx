import { Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";

const migrationChecklist = [
  {
    phase: "Vor dem Umbau",
    items: [
      "Bestehende Website und Inhalte analysieren",
      "Rankings, Klicks und Suchanfragen in der Search Console auswerten",
      "Erfolgreiche Unterseiten identifizieren",
      "Verweisende Websites (Backlinks) prüfen",
    ],
  },
  {
    phase: "Während der Planung",
    items: [
      "Neue URL-Struktur festlegen",
      "Wichtige URLs nach Möglichkeit übernehmen",
      "301-Weiterleitungen für jede geänderte Adresse planen",
      "Relevante Inhalte und Seitentitel erhalten",
    ],
  },
  {
    phase: "Zum Livegang und danach",
    items: [
      "Canonical-Tags und XML-Sitemap prüfen",
      "Indexierung in der Search Console kontrollieren",
      "Fehlerseiten und Weiterleitungen überwachen",
      "Entwicklung der Sichtbarkeit beobachten",
    ],
  },
];

const regionPoints = [
  "Persönliche Zusammenarbeit mit einem festen Ansprechpartner",
  "Individuelle Beratung statt Paketlösung",
  "Verständliche Kommunikation ohne Fachjargon",
  "Transparente Abläufe mit klaren Freigaben",
  "Webdesign und SEO aus einer Hand",
];

export function RelaunchSections() {
  return (
    <>
      <section id="seo-relaunch" className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal variant="slide">
                  <SectionHeader
                    eyebrow="SEO-bewusster Relaunch"
                    title="Eine neue Website, ohne deine bisherige Sichtbarkeit aufs Spiel zu setzen."
                  />
                </Reveal>
                <Reveal variant="slide" delay={0.05}>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                    <p>
                      Bei einem Relaunch ändern sich oft Adressen, Inhalte und
                      Technik gleichzeitig. Fehlen danach Seiten, die vorher
                      gefunden wurden, oder führen alte Links ins Leere, muss
                      Google die Website neu einordnen und Besucher landen auf
                      Fehlerseiten.
                    </p>
                    <p>
                      Deshalb beginnt ein Relaunch bei mir nicht mit dem Design,
                      sondern mit der Frage, welche Seiten heute schon Besucher
                      bringen. Diese Seiten werden übernommen, verbessert oder
                      sauber weitergeleitet.
                    </p>
                  </div>
                </Reveal>
                <Reveal variant="fade" delay={0.1}>
                  <p className="mt-8 border-l-2 border-brand pl-5 text-sm leading-relaxed text-ink-muted">
                    <RichText text="Eine Garantie für unveränderte Rankings gibt es nicht. Google weist selbst darauf hin, dass es nach einem Umzug [vorübergehend zu Schwankungen kommen kann](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de). Gute Planung senkt das Risiko deutlich. Alle Schritte im Detail stehen im [Ratgeber zum Relaunch ohne SEO-Verluste](/ratgeber/website-relaunch-ohne-seo-verluste)." />
                  </p>
                </Reveal>
              </div>
            </div>

            <ol className="space-y-12 lg:col-span-7">
              {migrationChecklist.map((group, groupIndex) => (
                <li
                  key={group.phase}
                  className="relative border-l border-border pl-8"
                >
                  <Reveal variant="slide" delay={groupIndex * 0.06}>
                    <span
                      className="absolute -left-[0.4375rem] top-1 size-3.5 rounded-full border-2 border-brand bg-bg"
                      aria-hidden
                    />
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                      {String(groupIndex + 1).padStart(2, "0")} · {group.phase}
                    </p>
                    <ul className="mt-5 space-y-3.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-base leading-relaxed text-ink"
                        >
                          <Check
                            className="mt-1 size-4 shrink-0 text-brand"
                            strokeWidth={2}
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal variant="slide">
                <SectionHeader
                  eyebrow="Region Darmstadt"
                  title="Dein Partner für einen professionellen Website-Relaunch im Raum Darmstadt."
                />
              </Reveal>
              <Reveal variant="slide" delay={0.05}>
                <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                  <RichText text="319Webdesign sitzt in Trebur und betreut Unternehmen in Darmstadt, im Kreis Groß-Gerau und im Rhein-Main-Gebiet. Wenn deine Kunden vor allem aus Darmstadt kommen, findest du auf der Seite zu [Webdesign in Darmstadt](/webdesign/darmstadt) mehr zum regionalen Vorgehen. Soll die neue Website danach auch bei Google gezielt wachsen, hilft [SEO für Darmstadt](/seo-darmstadt). Für einen Neubau ohne bestehende Seite ist [Webdesign für Unternehmen](/webdesign) der richtige Einstieg, für einzelne Baustellen die [gezielte Website-Optimierung](/website-optimierung)." />
                </p>
              </Reveal>
            </div>
            <Reveal variant="fade" delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-bg p-7 sm:p-8">
                <p className="flex items-center gap-2 text-sm font-medium text-ink">
                  <MapPin className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                  Trebur · Darmstadt · Rhein-Main
                </p>
                <ul className="mt-6 divide-y divide-border">
                  {regionPoints.map((point) => (
                    <li
                      key={point}
                      className="py-3 text-base leading-relaxed text-ink-muted first:pt-0 last:pb-0"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
