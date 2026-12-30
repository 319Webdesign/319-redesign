"use client";

import { Button } from "@/components/ui/Button";
import {
  CONSENT_OPEN_EVENT,
  defaultConsentDraft,
  readConsent,
  writeConsent,
  type ConsentOpenDetail,
} from "@/lib/consent";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export { openCookieSettings } from "@/lib/consent";

function CategoryToggle({
  id,
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-border/80 bg-bg-soft/40 p-4">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 accent-brand"
      />
      <label htmlFor={id} className="min-w-0 cursor-pointer">
        <span className="font-display text-sm font-semibold text-brand">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
          {description}
        </span>
      </label>
    </div>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState<"banner" | "settings">("banner");
  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const loadDraftFromStorage = useCallback(() => {
    const existing = readConsent();
    if (existing) {
      setStatistics(existing.statistics);
      setMarketing(existing.marketing);
    } else {
      const draft = defaultConsentDraft();
      setStatistics(draft.statistics);
      setMarketing(draft.marketing);
    }
  }, []);

  useEffect(() => {
    if (!readConsent()) {
      requestAnimationFrame(() => {
        setVisible(true);
        setView("banner");
        loadDraftFromStorage();
      });
    }

    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<ConsentOpenDetail>).detail;
      loadDraftFromStorage();
      setView(detail?.view === "settings" ? "settings" : "banner");
      setVisible(true);
    };

    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, [loadDraftFromStorage]);

  useEffect(() => {
    if (!visible) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusFirst = () => {
      const focusable = dialog.querySelectorAll<HTMLElement>(focusableSelector);
      focusable[0]?.focus();
    };
    focusFirst();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = [
        ...dialog.querySelectorAll<HTMLElement>(focusableSelector),
      ].filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [visible, view]);

  function persistAndClose(stats: boolean, mkt: boolean) {
    writeConsent({ statistics: stats, marketing: mkt });
    setVisible(false);
  }

  function acceptAll() {
    persistAndClose(true, true);
  }

  function rejectAll() {
    persistAndClose(false, false);
  }

  function saveSettings() {
    persistAndClose(statistics, marketing);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/25 p-3 sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg rounded-2xl border border-border/60 bg-white p-5 shadow-[0_20px_50px_rgba(15,30,55,0.18)] sm:max-w-xl sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-dialog-title"
      >
        <p
          id="cookie-dialog-title"
          className="font-display text-lg font-semibold text-brand sm:text-xl"
        >
          Ihre Privatsphäre ist mir wichtig.
        </p>

        {view === "banner" ? (
          <>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
              Ich verwende notwendige Technologien für den Betrieb dieser
              Website. Mit Ihrer Zustimmung nutze ich zusätzlich Analyse- und
              Marketingdienste, um die Website und meine Werbung zu verbessern.
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              <Link
                href="/impressum"
                className="font-medium text-brand underline-offset-2 hover:underline"
              >
                Impressum
              </Link>
              {" · "}
              <Link
                href="/datenschutz"
                className="font-medium text-brand underline-offset-2 hover:underline"
              >
                Datenschutz
              </Link>
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={acceptAll}
              >
                Alle akzeptieren
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={rejectAll}
              >
                Alle ablehnen
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={() => {
                  loadDraftFromStorage();
                  setView("settings");
                }}
              >
                Einstellungen
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Wählen Sie, welche optionalen Kategorien Sie zulassen möchten.
              Technisch notwendige Funktionen sind immer aktiv.
            </p>
            <div className="mt-4 space-y-3">
              <CategoryToggle
                id="cookie-necessary"
                title="Technisch notwendig"
                description="Erforderlich für Grundfunktionen wie Seitendarstellung, Sicherheit und die Speicherung Ihrer Cookie-Auswahl."
                checked
                disabled
                onChange={() => undefined}
              />
              <CategoryToggle
                id="cookie-statistics"
                title="Statistik"
                description="Google Analytics 4 hilft mir zu verstehen, wie die Website genutzt wird (z. B. Seitenaufrufe und Klicks auf Kontaktlinks)."
                checked={statistics}
                onChange={setStatistics}
              />
              <CategoryToggle
                id="cookie-marketing"
                title="Marketing"
                description="Google Ads Conversion-Messung erfasst erfolgreiche Anfragen, wenn Sie Marketing-Cookies zulassen."
                checked={marketing}
                onChange={setMarketing}
              />
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              <Link
                href="/impressum"
                className="font-medium text-brand underline-offset-2 hover:underline"
              >
                Impressum
              </Link>
              {" · "}
              <Link
                href="/datenschutz"
                className="font-medium text-brand underline-offset-2 hover:underline"
              >
                Datenschutz
              </Link>
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={saveSettings}
              >
                Auswahl speichern
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={acceptAll}
              >
                Alle akzeptieren
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto"
                onClick={rejectAll}
              >
                Alle ablehnen
              </Button>
              {readConsent() ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => setVisible(false)}
                >
                  Schließen
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => setView("banner")}
                >
                  Zurück
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}