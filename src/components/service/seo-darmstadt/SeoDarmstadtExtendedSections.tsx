import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import Link from "next/link";

const seoTimeline = [
  {
    period: "Monat 1–2",
    title: "Analyse und technische Grundlagen",
    work: "Bestandsaufnahme, Search Console auswerten, technische Fehler beheben, Themen und Suchbegriffe festlegen.",
    expect:
      "Kaum messbare Veränderungen. Google muss geänderte Seiten erst neu erfassen.",
  },
  {
    period: "Monat 2–4",
    title: "Inhalte und Struktur",
    work: "Leistungsseiten überarbeiten, Seitentitel und Beschreibungen schärfen, interne Verlinkung und Unternehmensprofil.",
    expect:
      "Erste Impressionen für neue Suchbegriffe, einzelne Positionen können sich bewegen.",
  },
  {
    period: "Monat 4–6",
    title: "Erste Entwicklungen",
    work: "Auswerten, welche Seiten sinnvoll sind, Inhalte nachschärfen, Lücken schließen.",
    expect:
      "Mehr Impressionen und Klicks bei Seiten, die zu konkreten Suchanfragen passen.",
  },
  {
    period: "Monat 6–12",
    title: "Ausbau und Stabilisierung",
    work: "Erfolgreiche Themen ausbauen, neue Seiten ergänzen, Ergebnisse mit Anfragen abgleichen.",
    expect:
      "Belastbarere Trends und erste Rückschlüsse auf zusätzliche Anfragen.",
  },
] as const;

const individualFactors = [
  { label: "Branche", text: "Ein Steuerbüro wird anders gesucht als ein Dachdecker." },
  { label: "Wettbewerb", text: "Wie viele Anbieter um dieselben Suchbegriffe konkurrieren." },
  { label: "Ausgangslage", text: "Was Ihre Website heute schon an Sichtbarkeit mitbringt." },
  { label: "Website", text: "Ob Technik und Struktur Optimierung überhaupt tragen." },
  { label: "Ziele", text: "Mehr Anfragen, bestimmte Leistungen oder neue Mitarbeiter." },
  { label: "Region", text: "Nur Darmstadt oder ein größeres Einsatzgebiet im Umland." },
] as const;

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
] as const;

const visibilityMetrics = [
  { label: "Impressionen", text: "Wie oft Ihre Seiten in den Suchergebnissen erscheinen." },
  { label: "Klicks", text: "Wie oft Suchende tatsächlich auf Ihre Website wechseln." },
  { label: "Durchschnittliche Position", text: "Wo Ihre Seiten im Schnitt angezeigt werden." },
  { label: "Klickrate (CTR)", text: "Klicks geteilt durch Impressionen." },
] as const;

const businessMetrics = [
  { label: "Relevante Leistungsseiten", text: "Ob die Seiten ranken, die Aufträge bringen sollen." },
  { label: "Kontaktanfragen", text: "Anrufe, E-Mails und Formulare über die Website." },
  { label: "Lokale Auffindbarkeit", text: "Sichtbarkeit in Google Maps und bei Suchen mit Ortsbezug." },
  { label: "Conversions", text: "Wie viele Besucher den nächsten Schritt gehen." },
] as const;

export function SeoDarmstadtExtendedSections() {
  return (
    <>
      <section
        id="seo-zeitrahmen"
        className="scroll-mt-24 border-b border-border bg-bg"
        aria-labelledby="seo-timeline-heading"
      >
        <div className="site-container py-8 md:py-12 lg:py-16">
          <HomeSectionHeader
            eyebrow="SEO-Zeitraum und Einflussfaktoren"
            title="Wie lange dauert SEO?"
            lead="SEO entwickelt sich in Phasen. Die Zeiträume unten sind unverbindliche Richtwerte aus der Praxis – kein Versprechen auf bestimmte Ergebnisse."
            titleId="seo-timeline-heading"
          />

          <ol className="relative mt-10 grid gap-8 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            <span
              className="pointer-events-none absolute left-[0.4375rem] top-2 bottom-2 w-px bg-border lg:left-0 lg:right-0 lg:top-[0.4375rem] lg:bottom-auto lg:h-px lg:w-auto"
              aria-hidden
            />
            {seoTimeline.map((phase) => (
              <li key={phase.period} className="relative pl-9 lg:pl-0 lg:pt-10">
                <span
                  className="absolute left-0 top-1 size-3.5 rounded-full border-2 border-brand bg-bg lg:top-0"
                  aria-hidden
                />
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  {phase.period}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-brand-dark sm:text-xl">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {phase.work}
                </p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-ink">
                  <span className="font-medium text-brand-dark">Orientierung: </span>
                  {phase.expect}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-3xl border-l-2 border-brand pl-5 text-sm leading-relaxed text-ink-muted">
            Wettbewerb, Ausgangslage, Zustand der Website und Umfang der Maßnahmen
            beeinflussen den Verlauf. Google empfiehlt im{" "}
            <a
              href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=de"
              className="font-medium text-brand underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              SEO-Startleitfaden
            </a>
            , nach Änderungen einige Wochen abzuwarten, bevor Sie ihre Wirkung beurteilen.
            Mehr dazu im Ratgeber{" "}
            <Link
              href="/ratgeber/wie-lange-dauert-seo"
              className="font-medium text-brand underline underline-offset-4"
            >
              Wie lange dauert SEO?
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-[#F7F8FA]">
        <div className="site-container py-8 md:py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <HomeSectionHeader
                eyebrow="Individuelle Einordnung"
                title="Individuelle SEO statt Standardrezepte"
              />
              <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                Ein Steuerbüro in Darmstadt-Mitte und ein Handwerksbetrieb mit
                Einsatzgebiet im Kreis Groß-Gerau brauchen unterschiedliche Seiten,
                Begriffe und Prioritäten. Bevor ich Maßnahmen vorschlage, schaue ich
                mir an, wo Sie stehen. Die Grundlagen ohne Ortsbezug erkläre ich unter{" "}
                <Link
                  href="/lokale-seo"
                  className="font-medium text-brand underline underline-offset-4"
                >
                  Lokale SEO
                </Link>
                .
              </p>
            </div>
            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
              {individualFactors.map((factor) => (
                <div
                  key={factor.label}
                  className="border-t border-border-strong pt-4"
                >
                  <dt className="font-display text-lg font-semibold text-brand-dark">
                    {factor.label}
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-ink-muted">
                    {factor.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg">
        <div className="site-container py-8 md:py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <HomeSectionHeader
                eyebrow="Orientierung"
                title="Woran erkennt man eine gute SEO-Agentur?"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  Die „beste“ SEO-Agentur gibt es nicht. Es gibt aber Kriterien, an
                  denen Sie einen seriösen Anbieter erkennen – egal ob Sie mit mir
                  arbeiten oder mit jemand anderem.
                </p>
                <p>
                  Google hat dazu eine eigene{" "}
                  <a
                    href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de"
                    className="font-medium text-brand underline underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Liste mit Fragen an SEO-Dienstleister
                  </a>{" "}
                  veröffentlicht. Ein Punkt daraus: Geben Sie einem neuen Anbieter in
                  der Search Console anfangs nur Lesezugriff. Wer Ihnen Platz 1
                  garantiert, ist laut Google nicht vertrauenswürdig.
                </p>
              </div>
            </div>
            <ol className="columns-1 gap-8 sm:columns-2 lg:col-span-6">
              {agencyCriteria.map((criterion, index) => (
                <li
                  key={criterion}
                  className="mb-3 flex break-inside-avoid gap-3 text-sm leading-snug text-ink sm:text-base"
                >
                  <span className="w-7 shrink-0 font-display text-sm tabular-nums text-brand/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {criterion}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-[#F7F8FA]">
        <div className="site-container py-8 md:py-12 lg:py-16">
          <HomeSectionHeader
            eyebrow="Erfolgsmessung"
            title="Wie misst man SEO-Erfolg?"
            lead="Sichtbarkeit ist die Voraussetzung, aber nicht das Ziel. Viele Impressionen für einen Suchbegriff, der nie zu einem Auftrag führt, bringen wenig."
          />
          <div className="mt-10 grid overflow-hidden rounded-[20px] border border-border bg-white md:grid-cols-2">
            {[
              {
                title: "Sichtbarkeit",
                hint: "Aus der Google Search Console",
                items: visibilityMetrics,
              },
              {
                title: "Geschäftlicher Nutzen",
                hint: "Was am Ende zählt",
                items: businessMetrics,
              },
            ].map((column, columnIndex) => (
              <div
                key={column.title}
                className={
                  columnIndex === 1
                    ? "border-t border-border md:border-l md:border-t-0"
                    : undefined
                }
              >
                <div className="p-7 sm:p-9">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                    {column.hint}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-2xl">
                    {column.title}
                  </h3>
                  <dl className="mt-6 space-y-4">
                    {column.items.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-base font-medium text-brand-dark">
                          {metric.label}
                        </dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                          {metric.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Die Kennzahlen der Search Console erklärt Google im{" "}
            <a
              href="https://support.google.com/webmasters/answer/7576553?hl=de"
              className="font-medium text-brand underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hilfeartikel zum Leistungsbericht
            </a>
            . Wenn eine Leistungsseite zwar gefunden wird, aber keine Anfragen
            bringt, liegt das Problem oft auf der Seite selbst. Dann hilft eine{" "}
            <Link
              href="/website-optimierung"
              className="font-medium text-brand underline underline-offset-4"
            >
              gezielte Website-Optimierung
            </Link>
            . Soll die Website zuerst neu entstehen, ist{" "}
            <Link
              href="/webdesign/darmstadt"
              className="font-medium text-brand underline underline-offset-4"
            >
              Webdesign in Darmstadt
            </Link>{" "}
            der passende Einstieg.
          </p>
        </div>
      </section>
    </>
  );
}