import { Clock, Globe, MapPin, MessageSquare, Phone, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";

const optimizedFields = [
  { label: "Unternehmensname", text: "So, wie er auch auf Schild, Rechnung und Website steht." },
  { label: "Kategorien", text: "Eine präzise Hauptkategorie und passende Zusatzkategorien." },
  { label: "Beschreibung", text: "Was du anbietest und für wen, in klarer Sprache." },
  { label: "Leistungen", text: "Die Leistungen, die Kunden tatsächlich suchen." },
  { label: "Öffnungszeiten", text: "Inklusive Sonder- und Feiertagszeiten." },
  { label: "Servicegebiete", text: "Für Betriebe, die zum Kunden fahren." },
  { label: "Fotos", text: "Echte Bilder von Team, Projekten und Räumen." },
  { label: "Bewertungen", text: "Ein Ablauf, um Bewertungen zu erhalten und zu beantworten." },
  { label: "Beiträge", text: "Neuigkeiten, Projekte oder Angebote im Profil." },
  { label: "Kontaktmöglichkeiten", text: "Telefon, Website und, wo sinnvoll, Nachrichten." },
  { label: "Website-Verknüpfung", text: "Ein Link auf die passende Seite, nicht nur die Startseite." },
  { label: "Einheitliche Daten", text: "Name, Adresse und Telefon überall identisch." },
];

const localFactors = [
  {
    term: "Relevanz",
    meaning: "Wie gut dein Profil zur Suchanfrage passt.",
    action: "Kategorien, Leistungen und Beschreibung vollständig und genau pflegen.",
  },
  {
    term: "Entfernung",
    meaning: "Wie weit dein Unternehmen vom Suchenden oder vom gesuchten Ort entfernt ist.",
    action: "Adresse und Servicegebiete korrekt angeben. Die Entfernung selbst lässt sich nicht optimieren.",
  },
  {
    term: "Bekanntheit",
    meaning: "Wie bekannt dein Unternehmen online und offline ist.",
    action: "Echte Bewertungen sammeln, darauf antworten und auf der Website sichtbar sein.",
  },
];

export function GoogleProfilSections() {
  return (
    <>
      <section className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal variant="slide">
                <SectionHeader
                  eyebrow="Leistungsumfang"
                  title="Was wird bei deinem Unternehmensprofil optimiert?"
                  lead="Jedes Feld, das Interessenten sehen, und jedes Signal, das Google für lokale Ergebnisse auswertet."
                />
              </Reveal>

              <Reveal variant="scale" delay={0.08}>
                <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-bg shadow-[0_24px_60px_-32px_rgba(15,40,80,0.35)]">
                  <div className="h-24 bg-[linear-gradient(135deg,_#d6e4f5_0%,_#eef3f9_60%,_#ffffff_100%)]" aria-hidden />
                  <div className="p-6">
                    <p className="font-display text-xl font-medium text-ink">
                      Musterbetrieb Elektrotechnik
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Elektroinstallateur · Groß-Gerau
                    </p>
                    <p className="mt-3 flex items-center gap-1 text-sm text-ink-muted">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="size-3.5 fill-brand/70 text-brand/70" aria-hidden />
                      ))}
                      <span className="ml-1.5">Bewertungen mit Antworten</span>
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-ink-muted">
                      <li className="flex items-center gap-2.5">
                        <Clock className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                        Öffnungszeiten inkl. Feiertagen
                      </li>
                      <li className="flex items-center gap-2.5">
                        <MapPin className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                        Servicegebiet: Kreis Groß-Gerau, Darmstadt
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                        Anrufen direkt aus der Suche
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Globe className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                        Link zur passenden Leistungsseite
                      </li>
                      <li className="flex items-center gap-2.5">
                        <MessageSquare className="size-4 text-brand" strokeWidth={1.75} aria-hidden />
                        Beiträge zu aktuellen Projekten
                      </li>
                    </ul>
                  </div>
                  <figcaption className="border-t border-border bg-bg-soft px-6 py-3 text-xs text-ink-subtle">
                    Beispielhafte Darstellung, kein echtes Unternehmensprofil.
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <dl className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
              {optimizedFields.map((field, index) => (
                <Reveal
                  key={field.label}
                  variant="subtle"
                  delay={(index % 6) * 0.03}
                  className="border-b border-border py-4"
                >
                  <dt className="text-base font-medium text-ink">{field.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {field.text}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-bg-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <Reveal variant="slide">
            <SectionHeader
              eyebrow="Google Maps"
              title="Mehr lokale Sichtbarkeit bei Google Maps"
              lead="Google nennt drei Faktoren, nach denen lokale Ergebnisse sortiert werden. Zwei davon kannst du direkt beeinflussen."
            />
          </Reveal>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {localFactors.map((factor, index) => (
              <Reveal key={factor.term} variant="slide" delay={index * 0.05}>
                <div className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                  <p className="font-display text-3xl font-medium tracking-tight text-ink md:col-span-3 sm:text-4xl">
                    {factor.term}
                  </p>
                  <p className="text-base leading-relaxed text-ink-muted md:col-span-4">
                    {factor.meaning}
                  </p>
                  <p className="text-base leading-relaxed text-ink md:col-span-5">
                    <span className="font-medium text-brand">Was du tun kannst: </span>
                    {factor.action}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade">
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
              <RichText text="Quelle: [Google-Hilfe zum lokalen Ranking](https://support.google.com/business/answer/7091?hl=de). Dort steht auch, dass sich ein besseres Ranking weder anfordern noch kaufen lässt. Eine Platzierung kann ich deshalb nicht garantieren, wohl aber ein vollständiges und gepflegtes Profil." />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="slide" className="lg:col-span-6">
              <SectionHeader
                eyebrow="Regionale Betreuung"
                title="Google Unternehmensprofil optimieren lassen – für Unternehmen im Rhein-Main-Gebiet."
              />
            </Reveal>
            <Reveal variant="slide" delay={0.05} className="lg:col-span-6 lg:pt-10">
              <div className="space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  319Webdesign sitzt in Trebur. Ich betreue Unternehmen in
                  Darmstadt, im Kreis Groß-Gerau und im Rhein-Main-Gebiet. Die
                  Arbeit am Profil läuft größtenteils online, Abstimmungen
                  laufen direkt mit mir statt über ein Ticketsystem.
                </p>
                <p>
                  <RichText text="Das Profil ist ein Baustein der [lokalen Suchmaschinenoptimierung](/lokale-seo). Wenn du vor allem in Darmstadt gefunden werden willst, schau dir [SEO für Darmstadt](/seo-darmstadt) an. Für Handwerksbetriebe, bei denen Profil, Anrufe und Projektfotos eng zusammenhängen, gibt es [Webdesign für Handwerker](/webdesign-handwerker)." />
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
