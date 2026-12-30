export function HandwerkerInquiryFormIllustration() {
  return (
    <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-[22px] border border-border/90 bg-gradient-to-b from-white via-white to-[#EFF3F8] shadow-[0_32px_72px_-28px_rgba(15,23,42,0.28)] lg:max-w-none">
      <div className="p-7 sm:p-9 lg:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          Visuelle Vorschau · Beispielformular
        </p>
        <p className="mt-2 font-display text-xl font-semibold text-brand-dark sm:text-2xl">
          Projektanfrage
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          So könnte ein handwerksspezifisches Anfrageformular auf Ihrer Website
          wirken.
        </p>

        <div className="mt-6 space-y-4 rounded-2xl border border-border/80 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(15,23,42,0.22)] sm:p-7">
          <label className="block">
            <span className="text-sm font-semibold text-brand-dark">
              Gewünschte Leistung
            </span>
            <span className="mt-2 flex h-12 items-center rounded-xl border border-border bg-[#F8FAFC] px-4 text-[0.9375rem] text-ink shadow-inner shadow-black/[0.02]">
              z. B. Elektroinstallation
            </span>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-brand-dark">
              Postleitzahl
            </span>
            <span className="mt-2 flex h-12 items-center rounded-xl border border-border bg-[#F8FAFC] px-4 text-[0.9375rem] text-ink-muted shadow-inner shadow-black/[0.02]">
              PLZ / Ort
            </span>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-brand-dark">
              Projektbeschreibung
            </span>
            <span className="mt-2 block min-h-[5.5rem] rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 text-[0.9375rem] leading-relaxed text-ink-muted shadow-inner shadow-black/[0.02]">
              Kurz beschreiben, was geplant ist …
            </span>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-brand-dark">
              Rückrufnummer
            </span>
            <span className="mt-2 flex h-12 items-center rounded-xl border border-border bg-[#F8FAFC] px-4 text-[0.9375rem] text-ink-muted shadow-inner shadow-black/[0.02]">
              Telefon
            </span>
          </label>
          <p className="rounded-full bg-cta py-3.5 text-center text-[0.9375rem] font-semibold text-brand-dark shadow-[0_10px_24px_-12px_rgba(234,179,8,0.65)] ring-1 ring-cta/40">
            Anfrage senden
          </p>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-ink-subtle sm:text-sm">
          Kein funktionsfähiges Formular – nur eine schematische Darstellung
          möglicher Felder je nach Paket und Vereinbarung.
        </p>
      </div>
    </figure>
  );
}