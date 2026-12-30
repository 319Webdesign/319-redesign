# Phase 6.10 – Tracking, Consent und Conversion

Stand: 30.12.2026  
Art der Prüfung: simuliert. Mock-Measurement-ID `G-TESTMOCK1`, `NEXT_PUBLIC_GA_DEBUG=true` nur für den Test-Build, Google-Requests abgefangen. Keine echten GA4- oder Ads-Daten. Danach Clean-Build ohne Mock-ID.

Rohdaten: `docs/final-audit/consent.json`, `docs/final-audit/conversion.json`

Pirsch ist im Code und in `.env.example` nicht mehr vorhanden. `NEXT_PUBLIC_PIRSCH_CODE` lokal nicht gesetzt. Ob die Variable noch in Vercel liegt, wurde nicht im Dashboard geprüft.

Kein Google Tag Manager. Ein Google-Tag über `gtag.js`.

## Inventar

| Baustein | Umsetzung |
| --- | --- |
| GA4 | `NEXT_PUBLIC_GA_MEASUREMENT_ID`, nur Production oder Debug |
| Ads-Conversion | Events `request_quote` und `conversion_event_request_quote` nach erfolgreichem Formular |
| Consent Mode v2 | Default denied inkl. `ad_user_data` und `ad_personalization` |
| Consent-Speicher | Local Storage `319-consent`, Version 2 mit Statistik und Marketing |
| Pageviews | manuell, `send_page_view: false` |
| Kontaktklicks | `click_phone`, `click_email`, `click_whatsapp` nur mit Statistik-Consent |

Lokal in `.env.local` fehlen GA-Variablen. Deshalb war der echte Integrationsweg ohne Mock nicht prüfbar.

## Consent-Tests, jeweils frischer Browserkontext

| Fall | Ergebnis |
| --- | --- |
| Erstbesuch ohne Entscheidung | Banner sichtbar, Default denied, kein Google-Request, gtag nicht geladen |
| Alle ablehnen | gespeichert, kein Google-Request |
| Alle akzeptieren | Statistik und Marketing granted, gtag-Request auf Mock-ID |
| Nur Statistik | `analytics_storage=granted`, Ads-Signale denied |
| Nur Marketing | `analytics_storage=denied`, Ads-Signale granted |
| Nachträgliche Zustimmung | nach Ablehnen später akzeptiert, gespeichert |
| Nachträglicher Widerruf | alle Signale wieder denied |
| Erneuter Besuch | Banner bleibt weg, Consent bleibt |
| Legacy `{ analytics: true }` | wird als Statistik+Marketing gelesen, Banner bleibt weg, Tag lädt |

Vor jeder Einwilligung setzt das Inline-Skript Consent Mode v2 auf denied und `ads_data_redaction`.

## Conversion und Events

Simuliert mit abgefangenem `/api/kontakt`:

- Bloßer Aufruf von `/kontakt` erzeugt kein Lead-Event.
- Formularfehler erzeugt kein Lead-Event.
- Erfolg erzeugt `request_quote` und `conversion_event_request_quote` je einmal, ohne Name, E-Mail oder Nachricht im Payload.
- Honeypot-Antwort `ignored: true` erzeugt kein Lead-Event.
- Telefon-, E-Mail- und WhatsApp-Klick erzeugen nach Statistik-Consent je einmal das jeweilige Klick-Event.
- SPA-Navigation `/` → `/leistungen` erzeugt zwei `page_view`-Events ohne Duplikat.

Klick-Events sind sekundäre Signale, keine abgeschlossene Kundenanfrage.

Entfernt: `WebdesignQuoteConversion`. Die Komponente hatte `request_quote` bereits bei Angebots-Klicks ausgelöst.

## Nicht geprüft

- Echte GA4 DebugView
- Echter Google Tag Assistant auf der Live-Domain
- Echte Google-Ads-Conversion mit Produktions-ID
- Ob Vercel Production `NEXT_PUBLIC_GA_MEASUREMENT_ID` gesetzt hat

Diese Punkte bleiben manuell nach dem Deployment.
