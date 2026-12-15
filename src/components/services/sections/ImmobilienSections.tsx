import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getProjectBySlug } from "@/data/projects";

const featureTiers = [
  {
    label: "Standard",
    hint: "Gehört zu jeder Makler-Website",
    items: [
      "Objektübersicht mit Kauf und Miete",
      "Objektdetailseiten mit Bildern und Eckdaten",
      "Seite für Eigentümer und Verkäufer",
      "Vorstellung von Büro und Team",
      "Kontaktformular, Telefon und E-Mail",
      "Optimierte Darstellung auf dem Smartphone",
      "SEO-Grundlagen und regionale Inhalte",
    ],
  },
  {
    label: "Optional",
    hint: "Je nach Büro sinnvoll",
    items: [
      "Anfrageformular zur Wertermittlung",
      "Referenzen bereits vermittelter Objekte",
      "Suchfilter für größere Bestände",
      "Ratgeberinhalte für Verkäufer",
      "Karriereseite für neue Mitarbeiter",
    ],
  },
  {
    label: "Technisch zu prüfen",
    hint: "Hängt von Software und Anbieter ab",
    items: [
      "Anbindung an die Maklersoftware (z. B. onOffice)",
      "Automatische Online-Wertermittlung von Drittanbietern",
      "Exposé-Download direkt auf der Website",
      "Suchaufträge mit Benachrichtigung",
    ],
  },
];

const audiences = [
  {
    label: "Kaufinteressenten",
    lead: "Suchen ein Objekt und wollen schnell entscheiden, ob es passt.",
    needs: [
      "Aktuelle Objekte mit guten Bildern",
      "Alle Eckdaten auf einen Blick",
      "Ein schneller Weg zur Besichtigungsanfrage",
    ],
  },
  {
    label: "Eigentümer und Verkäufer",
    lead: "Suchen einen Makler, dem sie ihre Immobilie anvertrauen.",
    needs: [
      "Ein nachvollziehbarer Ablauf vom Erstgespräch bis zum Notartermin",
      "Belege für Marktkenntnis in der Region",
      "Eine einfache Anfrage zur Wertermittlung",
      "Ein Gesicht hinter dem Büro",
    ],
  },
];

export function ImmobilienSections() {
  const reference = getProjectBySlug("he-immologis");

  return (
    <>
      <section className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Funktionen"
              title="Was eine Makler-Website können sollte"
              lead="Nicht jede Funktion ist für jedes Büro nötig. Deshalb trenne ich zwischen Standard, Optionen und dem, was vorab technisch geprüft werden muss."
            />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3">
            {featureTiers.map((tier, index) => (
              <Reveal
                key={tier.label}
                variant="fade"
                delay={index * 0.06}
                className={index === 0 ? "bg-brand text-white" : "bg-bg"}
              >
                <div className="h-full p-7 sm:p-8">
                  <p
                    className={
                      index === 0
                        ? "text-xs font-medium uppercase tracking-[0.14em] text-white/60"
                        : "text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle"
                    }
                  >
                    {tier.hint}
                  </p>
                  <h3
                    className={
                      index === 0
                        ? "mt-2 font-display text-2xl font-medium tracking-tight text-white"
                        : "mt-2 font-display text-2xl font-medium tracking-tight text-ink"
                    }
                  >
                    {tier.label}
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {tier.items.map((item) => (
                      <li
                        key={item}
                        className={
                          index === 0
                            ? "border-t border-white/15 pt-3 text-base leading-relaxed text-white/85"
                            : "border-t border-border pt-3 text-base leading-relaxed text-ink-muted"
                        }
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Zwei Zielgruppen"
              title="Verkäufer und Eigentümer erreichen"
              lead="Interessenten bringen Besichtigungen. Aufträge bringen Eigentümer. Viele Makler-Websites sprechen nur die erste Gruppe an."
            />
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-0">
            {audiences.map((audience, index) => (
              <Reveal
                key={audience.label}
                variant="slide"
                delay={index * 0.08}
                className={index === 1 ? "md:border-l md:border-border md:pl-12" : "md:pr-12"}
              >
                <p className="font-display text-sm tabular-nums text-brand/50">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {audience.label}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
                  {audience.lead}
                </p>
                <ul className="mt-6 space-y-2.5 text-base leading-relaxed text-ink">
                  {audience.needs.map((need) => (
                    <li key={need} className="flex gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-brand" aria-hidden />
                      {need}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reference ? (
        <section
          id="referenz-immobilien"
          className="scroll-mt-24 border-b border-border bg-bg"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
              <Reveal variant="scale" className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-border bg-bg-soft">
                  <Image
                    src={reference.image.src}
                    alt={reference.image.alt}
                    width={reference.image.width}
                    height={reference.image.height}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </Reveal>
              <div className="lg:col-span-5">
                <Reveal variant="slide">
                  <p className="text-sm font-medium uppercase tracking-[0.12em] text-brand">
                    Referenz · {reference.location}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    {reference.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                    {reference.situation}
                  </p>
                </Reveal>
                <Reveal variant="fade" delay={0.08}>
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6">
                    {[
                      { label: "Branche", value: reference.role },
                      { label: "Projektart", value: reference.projectType },
                      { label: "Besonderheit", value: reference.specialty },
                      { label: "Umsetzung", value: reference.duration },
                    ].map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs uppercase tracking-[0.12em] text-ink-subtle">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-base font-medium text-ink">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button href={reference.href} variant="primary">
                      Projekt ansehen
                    </Button>
                    {reference.liveUrl ? (
                      <a
                        href={reference.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-1 py-3 text-sm font-medium text-ink-muted transition-motion hover:text-brand"
                      >
                        Live-Website
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
