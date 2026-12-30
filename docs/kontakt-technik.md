# Kontaktseite – technische Übersicht

## Geänderte / neue Dateien

| Datei | Zweck |
| --- | --- |
| `src/data/kontakt.ts` | Inhalte, Leistungs-Chips, URL-Mappings, FAQ |
| `src/components/kontakt/KontaktPage.tsx` | Layout Hero + Sektionen |
| `src/components/kontakt/ContactForm.tsx` | Formular UI, Tracking, Erfolg |
| `src/components/kontakt/ContactServiceChips.tsx` | Mehrfachauswahl Leistungen |
| `src/app/kontakt/page.tsx` | `leistung` / `thema`, Reviews |
| `src/app/api/kontakt/route.ts` | Validierung + E-Mail-Felder |
| `docs/kontakt-url-parameter.md` | Kampagnen-Parameter |

## Formular-Backend & Versand

1. Client: `POST /api/kontakt` (JSON).
2. Route: Rate-Limit (5 / 15 min / IP), Honeypot, Validierung.
3. Versand: `sendContactMail` aus `src/lib/send-contact-mail.ts` (SMTP oder Resend, je nach Env).

## Spam-Schutz

- Honeypot-Feld `hp_field` (still `ok: true`, `ignored: true`, kein Conversion-Event).
- Rate-Limit pro IP.
- Keine PII in Analytics.

## URL-Parameter

Siehe `docs/kontakt-url-parameter.md`.

## Conversion-Events

- `trackRequestQuote({ form_name: "contact_form", lead_type: "quote" })` in `ContactForm.tsx`.
- Nur nach `ok: true` **ohne** `ignored`.
- Nicht beim Button-Klick, nicht bei Honeypot-Antwort.

## Offene Punkte

- Live-Mail-Test nur mit konfigurierter Testumgebung / gültigen SMTP- oder Resend-Credentials.
- Responsive Review manuell im Browser (390 / 768 / 1440 / 1920 px) empfohlen vor Ads-Start.