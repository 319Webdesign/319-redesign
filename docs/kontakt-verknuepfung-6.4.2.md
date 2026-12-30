# Phase 6.4.2 – Kontaktverknüpfung

## Neue Kernmodule

| Datei | Zweck |
| --- | --- |
| `src/lib/build-contact-url.ts` | `buildContactUrl()`, Hilfsfunktionen, UTM/gclid-Keys |
| `src/data/contact-sources.ts` | Validierte `quelle`-IDs + Labels |
| `src/data/contact-packages.ts` | Paket-Registry, `resolveContactPaket()` |
| `src/components/kontakt/ContactPackageHint.tsx` | Hellblauer Paket-Hinweis im Formular |

## Unterstützte URL-Parameter

| Parameter | Validierung | Sichtbar für Besucher |
| --- | --- | --- |
| `leistung` | `webdesign`, `landingpage`, `relaunch`, `seo`, `corporate-design`, `digitale-loesungen`, `betreuung` | über Leistungs-Chips |
| `paket` | nur in Kombination mit passender `leistung` (siehe `resolveContactPaket`) | Paket-Banner |
| `quelle` | `CONTACT_QUELLEN` oder `projekt-<slug>` | nein (nur E-Mail) |
| `thema` | Legacy, weiterhin unterstützt | Chips wie bisher |
| `gclid`, `gbraid`, `wbraid`, `utm_*` | beim Linkbau erhalten | – |

### Paket-IDs (Auszug)

- **webdesign:** `landingpage`, `firmenwebsite`, `business`
- **betreuung:** `business`, `premium`
- **seo:** `seo-start`, `seo-basis`, `seo-plus`, `google-unternehmensprofil`, `einrichtung`, `profilpflege`
- **corporate-design:** `logo`, `corporate-design`, `business-branding`
- **digitale-loesungen:** `forms`, `automation`, `api`, `dashboard`, `portal`, `webapp`

Preise kommen ausschließlich aus `offers.ts` / Seiten-Paketdaten – nie aus der URL.

## CTA-Ziele (Überblick)

| Herkunft | Beispiel-Link |
| --- | --- |
| Navigation / Startseite-Hero | `/kontakt?quelle=startseite` |
| Webdesign Hero | `/kontakt?leistung=webdesign&quelle=webdesign` |
| Paket Firmenwebsite (Webdesign) | `/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=webdesign` |
| Handwerker Hero | `/kontakt?leistung=webdesign&quelle=handwerker` |
| Handwerker Paket Business | `…&paket=business&quelle=handwerker` |
| Landingpage | `/kontakt?leistung=landingpage&quelle=landingpage` |
| Landingpage-Paket-CTA | `…&leistung=webdesign&paket=landingpage&quelle=landingpage` |
| Relaunch | `/kontakt?leistung=relaunch&quelle=relaunch` |
| Lokale SEO / SEO-Pakete | `/kontakt?leistung=seo&paket=seo-start&quelle=lokale-seo` (Paket variiert) |
| GBP Einrichtung | `/kontakt?leistung=seo&paket=google-unternehmensprofil&quelle=google-unternehmensprofil` |
| Betreuung Business | `/kontakt?leistung=betreuung&paket=business&quelle=betreuung` |
| Portfolio-Referenz | `/kontakt?quelle=projekt-<slug>` |
| Über mich | `/kontakt?quelle=ueber-mich` |

Legacy `?thema=…` auf Leistungsseiten wurde durch `leistung` + `quelle` ersetzt, wo angepasst.

## Formular & API

- Chips aus `leistung` / `thema`; Paket-Banner aus `paket` + `leistung`
- Entfernen des Banners oder Abwählen der Leistung → Paket wird nicht mitgesendet
- API: validiert `paket`, `quelle`, `services`, Honeypot, Rate-Limit unverändert
- E-Mail: strukturierte Blöcke KONTAKTDATEN / PROJEKTINTERESSE / NACHRICHT

## Tracking

- `trackRequestQuote` / `conversion_event_request_quote` unverändert: nur nach `ok: true` ohne `ignored`
- Keine Formular-PII an Analytics; UTM/gclid nur in der URL, keine separate Speicherung

## Prüfung

- `npx tsc --noEmit` – OK
- `npm run build` – OK
- API-Honeypot-Mock – wie Phase 6.4.1
- Browser: `/kontakt?leistung=webdesign&paket=firmenwebsite` → Chip „Neue Website“, Paket-Banner sichtbar

## Offene Punkte

- `InquiryActions` / einzelne `mailto:`-Sekundärlinks (z. B. Corporate „Gemeinsames Angebot“) bewusst als direkte E-Mail belassen
- Row-Level digitale Lösungen ohne Einzelpaket-CTA (nur Sektions-CTA)