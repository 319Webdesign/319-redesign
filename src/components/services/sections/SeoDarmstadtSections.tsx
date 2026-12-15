import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";

const seoTimeline = [
  {
    period: "Monat 1–2",
    title: "Analyse und technische Grundlagen",
    work: "Bestandsaufnahme, Search Console auswerten, technische Fehler beheben, Themen und Suchbegriffe festlegen.",
    expect: "Kaum messbare Veränderungen. Google muss geänderte Seiten erst neu erfassen.",
  },
  {
    period: "Monat 2–4",
    title: "Inhalte und Struktur",
    work: "Leistungsseiten überarbeiten, Seitentitel und Beschreibungen schärfen, interne Verlinkung und Unternehmensprofil.",
    expect: "Erste Impressionen für neue Suchbegriffe, einzelne Positionen bewegen sich.",
  },
  {
    period: "Monat 4–6",
    title: "Erste Entwicklungen",
    work: "Auswerten, welche Seiten zulegen, Inhalte nachschärfen, Lücken schließen.",
    expect: "Mehr Impressionen und Klicks bei Seiten, die zu konkreten Suchanfragen passen.",
  },
  {
    period: "Monat 6–12",
    title: "Ausbau und Stabilisierung",
    work: "Erfolgreiche Themen ausbauen, neue Seiten ergänzen, Ergebnisse mit Anfragen abgleichen.",
    expect: "Belastbarere Trends und erste Rückschlüsse auf zusätzliche Anfragen.",
  },
];

const individualFactors = [
  { label: "Branche", text: "Ein Steuerbüro wird anders gesucht als ein Dachdecker." },
  { label: "Wettbewerb", text: "Wie viele Anbieter um dieselben Suchbegriffe konkurrieren." },
  { label: "Ausgangslage", text: "Was die Website heute schon an Sichtbarkeit mitbringt." },
  { label: "Website", text: "Ob Technik und Struktur Optimierung überhaupt tragen." },
  { label: "Ziele", text: "Mehr Anfragen, bestimmte Leistungen oder neue Mitarbeiter." },
  { label: "Region", text: "Nur Darmstadt oder ein größeres Einsatzgebiet im Umland." },
];

const agencyCriteria = [
  "Transparenz über alle Maßnahmen",
  "Realistische Erwartungen statt Versprechen",
  "Keine Garantien für bestimmte Rankings",
  "Verständliche Kommunikation",
  "Nachvollziehbare Referenzen",
  "Technisches Verständnis",
  "Kompetenz bei Inhalten und Texten",
  "Kenntnis der Region",
  "Erfolgsmessung an Klicks und Anfragen",
  "Eine langfristige Strategie",
];

const visibilityMetrics = [
  { label: "Impressionen", text: "Wie oft deine Seiten in den Suchergebnissen erscheinen." },
  { label: "Klicks", text: "Wie oft Suchende tatsächlich auf deine Website wechseln." },
  { label: "Durchschnittliche Position", text: "Wo deine Seiten im Schnitt angezeigt werden." },
  { label: "Klickrate (CTR)", text: "Klicks geteilt durch Impressionen." },
];

const businessMetrics = [
  { label: "Relevante Leistungsseiten", text: "Ob die Seiten ranken, die Aufträge bringen sollen." },
  { label: "Kontaktanfragen", text: "Anrufe, E-Mails und Formulare über die Website." },
  { label: "Lokale Auffindbarkeit", text: "Sichtbarkeit in Google Maps und bei Suchen mit Ortsbezug." },
  { label: "Conversions", text: "Wie viele Besucher den nächsten Schritt gehen." },
];

export function SeoDarmstadtSections() {
  return (
    <>
      <section id="seo-dauer" className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Zeitrahmen"
              title="Wie lange dauert SEO?"
              lead="SEO entwickelt sich in Phasen. Die Zeiträume unten sind unverbindliche Richtwerte aus der Praxis, kein Versprechen."
            />
          </Reveal>

          <ol className="relative mt-14 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            <span
              className="absolute left-[0.4375rem] top-2 bottom-2 w-px bg-border lg:left-0 lg:right-0 lg:top-[0.4375rem] lg:bottom-auto lg:h-px lg:w-auto"
              aria-hidden
            />
            {seoTimeline.map((phase, index) => (
              <li key={phase.period} className="relative pl-9 lg:pl-0 lg:pt-10">
                <span
                  className="absolute left-0 top-1 size-3.5 rounded-full border-2 border-brand bg-bg lg:top-0"
                  aria-hidden
                />
                <Reveal variant="slide" delay={index * 0.06}>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                    {phase.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {phase.work}
                  </p>
                  <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-ink">
                    <span className="font-medium">Realistisch: </span>
                    {phase.expect}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal variant="fade" delay={0.1}>
            <p className="mt-14 max-w-3xl border-l-2 border-brand pl-5 text-sm leading-relaxed text-ink-muted">
              <RichText text="Wettbewerb, Ausgangslage, Zustand der Website und Umfang der Maßnahmen beeinflussen den Verlauf. Google empfiehlt im [SEO-Startleitfaden](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=de), nach Änderungen einige Wochen abzuwarten, bevor man ihre Wirkung beurteilt. Mehr dazu im Ratgeber [Wie lange dauert SEO?](/ratgeber/wie-lange-dauert-seo)" />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal variant="slide">
                <SectionHeader
                  eyebrow="Vorgehen"
                  title="Individuelle SEO statt Standardrezepte"
                />
              </Reveal>
              <Reveal variant="slide" delay={0.05}>
                <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                  <RichText text="Ein Paket mit festen Maßnahmen für jeden Betrieb klingt einfach, passt aber selten. Ein Steuerbüro in Darmstadt-Mitte und ein Handwerksbetrieb mit Einsatzgebiet im Kreis Groß-Gerau brauchen unterschiedliche Seiten, Begriffe und Prioritäten. Bevor ich Maßnahmen vorschlage, schaue ich mir deshalb an, wo du stehst. Die Grundlagen ohne Ortsbezug erkläre ich unter [lokale SEO](/lokale-seo)." />
                </p>
              </Reveal>
            </div>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
              {individualFactors.map((factor, index) => (
                <Reveal
                  key={factor.label}
                  variant="subtle"
                  delay={index * 0.04}
                  className="border-t border-border-strong pt-4"
                >
                  <dt className="font-display text-lg font-medium text-ink">
                    {factor.label}
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-ink-muted">
                    {factor.text}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal variant="slide">
                <SectionHeader
                  eyebrow="Orientierung"
                  title="Woran erkennt man eine gute SEO-Agentur?"
                />
              </Reveal>
              <Reveal variant="slide" delay={0.05}>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                  <p>
                    Die „beste“ SEO-Agentur gibt es nicht. Es gibt aber
                    Kriterien, an denen du einen seriösen Anbieter erkennst,
                    egal ob du mit mir arbeitest oder mit jemand anderem.
                  </p>
                  <p>
                    <RichText text="Google hat dazu eine eigene [Liste mit Fragen an SEO-Dienstleister](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de) veröffentlicht. Ein Punkt daraus: Gib einem neuen Anbieter in der Search Console anfangs nur Lesezugriff. Wer dir Platz 1 garantiert, ist laut Google nicht vertrauenswürdig." />
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal variant="fade" delay={0.08} className="lg:col-span-6">
              <ol className="columns-1 gap-10 sm:columns-2">
                {agencyCriteria.map((criterion, index) => (
                  <li
                    key={criterion}
                    className="mb-4 flex break-inside-avoid gap-3 text-base leading-relaxed text-ink"
                  >
                    <span className="w-6 shrink-0 font-display text-sm tabular-nums text-brand/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {criterion}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Erfolgsmessung"
              title="Wie misst man SEO-Erfolg?"
              lead="Sichtbarkeit ist die Voraussetzung, aber nicht das Ziel. Tausend Impressionen für einen Suchbegriff, der nie zu einem Auftrag führt, bringen dir nichts."
            />
          </Reveal>
          <div className="mt-14 grid overflow-hidden rounded-2xl border border-border bg-bg md:grid-cols-2">
            {[
              { title: "Sichtbarkeit", hint: "Aus der Google Search Console", items: visibilityMetrics },
              { title: "Geschäftlicher Nutzen", hint: "Was am Ende zählt", items: businessMetrics },
            ].map((column, columnIndex) => (
              <Reveal
                key={column.title}
                variant="fade"
                delay={columnIndex * 0.08}
                className={columnIndex === 1 ? "border-t border-border md:border-l md:border-t-0" : undefined}
              >
                <div className="p-7 sm:p-9">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
                    {column.hint}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-ink">
                    {column.title}
                  </h3>
                  <dl className="mt-6 space-y-4">
                    {column.items.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-base font-medium text-ink">{metric.label}</dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                          {metric.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade">
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
              <RichText text="Die Kennzahlen der linken Spalte erklärt Google im [Hilfeartikel zum Leistungsbericht](https://support.google.com/webmasters/answer/7576553?hl=de). Wenn eine Leistungsseite zwar gefunden wird, aber keine Anfragen bringt, liegt das Problem oft auf der Seite selbst. Dann hilft eine [gezielte Website-Optimierung](/website-optimierung). Soll die Website zuerst neu entstehen, ist [Webdesign in Darmstadt](/webdesign/darmstadt) der passende Einstieg." />
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
