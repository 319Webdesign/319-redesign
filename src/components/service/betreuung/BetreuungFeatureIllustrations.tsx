import { Check, Circle, Clock, Mail, ShieldCheck } from "lucide-react";
import Image from "next/image";

function MiniSitePreview() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-xl border border-border/80 bg-white shadow-sm">
      <div className="relative aspect-[16/10]">
        <Image
          src="/hero/hofmann-preview.webp"
          alt="Beispiel einer regionalen Handwerker-Website"
          fill
          className="object-cover object-top"
          sizes="(min-width: 1024px) 40vw, 92vw"
        />
      </div>
      <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-cta/40 bg-white/95 px-3 py-2 shadow-md backdrop-blur-sm">
        <p className="text-xs font-semibold text-brand-dark">
          Öffnungszeiten aktualisiert
        </p>
        <p className="text-[0.6875rem] text-ink-muted">
          Beispielhinweis – illustrative Darstellung
        </p>
      </div>
    </div>
  );
}

export function BetreuungHoursIllustration() {
  return (
    <figure className="overflow-hidden rounded-[22px] border border-border bg-gradient-to-b from-white to-[#F4F6F9] shadow-[0_28px_64px_-30px_rgba(15,23,42,0.26)]">
      <div className="p-7 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          Beispiel · Inhaltspflege
        </p>
        <MiniSitePreview />
      </div>
    </figure>
  );
}

const checklistItems = [
  { label: "Startseite und Kontakt erreichbar", status: "ok" as const },
  { label: "Wichtige Formulare ohne Fehler", status: "ok" as const },
  { label: "Darstellung auf Smartphone geprüft", status: "ok" as const },
  { label: "Offensichtliche Layoutfehler", status: "ok" as const },
  { label: "Technologie nach Vereinbarung", status: "note" as const },
] as const;

export function BetreuungChecklistIllustration() {
  const doneCount = checklistItems.filter((i) => i.status === "ok").length;

  return (
    <figure className="flex min-h-[min(100%,28rem)] flex-col overflow-hidden rounded-[22px] border border-border/80 bg-gradient-to-b from-white via-white to-[#EEF2F7] shadow-[0_32px_72px_-34px_rgba(15,23,42,0.28)]">
      <div className="flex flex-1 flex-col p-7 sm:p-8 lg:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Illustration · Regelkontrolle
            </p>
            <p className="mt-2 font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-[1.375rem]">
              Technische Kurzprüfung
            </p>
            <p className="mt-1 text-sm text-ink-muted">Beispiel-Checkliste</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E6F4] bg-white px-3 py-1.5 text-xs font-semibold text-brand-dark shadow-[0_8px_20px_-14px_rgba(27,79,140,0.45)]">
            <ShieldCheck className="size-3.5 text-brand" strokeWidth={2} aria-hidden />
            {doneCount}/{checklistItems.length} geprüft
          </span>
        </div>

        <ul className="mt-6 flex flex-1 flex-col justify-center gap-2.5 sm:gap-3">
          {checklistItems.map((item, index) => (
            <li
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-white px-4 py-3.5 shadow-[0_10px_28px_-22px_rgba(15,23,42,0.22)] sm:px-5"
            >
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F6F9] font-display text-xs font-semibold tabular-nums text-brand-dark/70"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-ink sm:text-[0.9375rem]">
                {item.label}
              </p>
              {item.status === "ok" ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E8F5EC] px-2.5 py-1 text-[0.6875rem] font-semibold text-[#1B6B3A] ring-1 ring-[#C8E8D4]/80">
                  <Check className="size-3" strokeWidth={2.5} aria-hidden />
                  OK
                </span>
              ) : (
                <span className="inline-flex shrink-0 rounded-full bg-[#F4F6F9] px-2.5 py-1 text-[0.6875rem] font-semibold text-ink-muted ring-1 ring-border/80">
                  Vereinbart
                </span>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-5 border-t border-border/70 pt-4 text-xs leading-relaxed text-ink-subtle sm:text-[0.8125rem]">
          Keine permanente Überwachung oder garantierte Verfügbarkeit – Umfang
          nach individueller Vereinbarung.
        </p>
      </div>
    </figure>
  );
}

export function BetreuungSupportIllustration() {
  return (
    <figure className="flex min-h-[min(100%,28rem)] flex-col overflow-hidden rounded-[22px] border border-border/80 bg-gradient-to-b from-white via-white to-[#EEF2F7] shadow-[0_32px_72px_-34px_rgba(15,23,42,0.28)]">
      <div className="flex flex-1 flex-col p-7 sm:p-8 lg:p-9">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
          Beispiel · Anfrage und Status
        </p>
        <p className="mt-2 font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-[1.375rem]">
          Ihre Änderungsanfrage
        </p>
        <p className="mt-1 text-sm text-ink-muted">Fiktiver Ablauf – kein Live-Chat</p>

        <div className="relative mt-6 flex flex-1 flex-col justify-center gap-0">
          <div className="relative z-[1] rounded-2xl border border-border/70 bg-white p-5 shadow-[0_14px_36px_-24px_rgba(15,23,42,0.28)] sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Mail className="size-4" strokeWidth={2} aria-hidden />
                </span>
                Eingegangen
              </div>
              <time className="text-xs tabular-nums text-ink-subtle">Beispiel</time>
            </div>
            <p className="mt-4 text-base font-medium leading-relaxed text-brand-dark">
              Urlaubsankündigung auf der Startseite
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              „Bitte Hinweis für die kommenden zwei Wochen einblenden.“
            </p>
          </div>

          <div
            className="mx-auto my-2 h-8 w-px bg-gradient-to-b from-border to-brand/30"
            aria-hidden
          />

          <div className="relative z-[1] rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/[0.06] to-white p-5 shadow-[0_14px_36px_-24px_rgba(27,79,140,0.35)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-base font-semibold text-brand-dark">
                Bearbeitung
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-semibold text-[#1B6B3A] shadow-sm ring-1 ring-[#C8E8D4]">
                <Circle className="size-2 fill-current" aria-hidden />
                In Umsetzung
              </span>
            </div>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-ink-subtle">Dokumentation</dt>
                <dd className="mt-0.5 font-medium text-ink">nach Abschluss</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-subtle">Kontingent</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-ink">
                  <Clock className="size-3.5 text-brand" aria-hidden />
                  wird erfasst
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </figure>
  );
}
