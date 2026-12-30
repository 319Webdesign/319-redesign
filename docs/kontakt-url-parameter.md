# Kontakt-URL-Parameter

Canonical bleibt immer `/kontakt`. Zusätzliche Query-Parameter steuern nur die Vorauswahl im Formular und werden **nicht** aus der Adresszeile entfernt.

## `paket` (Preispaket)

Nur zusammen mit gültiger `leistung`. Beispiele:

- `/kontakt?leistung=webdesign&paket=firmenwebsite`
- `/kontakt?leistung=betreuung&paket=premium`
- `/kontakt?leistung=seo&paket=google-unternehmensprofil`

Vollständige IDs: `src/data/contact-packages.ts` → `resolveContactPaket`.

## `quelle` (intern)

Nicht im Formular sichtbar; wird in der E-Mail als Herkunft ausgewiesen.

- Feste IDs: `src/data/contact-sources.ts` → `CONTACT_QUELLEN`
- Portfolio: `quelle=projekt-<slug>` (z. B. `projekt-he-immologis`)
- Ratgeber-Übersicht: `quelle=ratgeber`
- Ratgeber-Artikel: `quelle=ratgeber-<slug>` (z. B. `ratgeber-wie-lange-dauert-seo`)

Beispiel: `/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=handwerker`

## Neu: `leistung` (Google Ads / Landingpages)

| Parameter | Vorauswahl (Chips) | Zusatz in der E-Mail |
| --- | --- | --- |
| `leistung=webdesign` | Neue Website | — |
| `leistung=landingpage` | Neue Website | Hinweis „Landingpage“ |
| `leistung=relaunch` | Website-Relaunch | — |
| `leistung=seo` | Google & SEO | — |
| `leistung=corporate-design` | Corporate Design | — |
| `leistung=digitale-loesungen` | Digitale Lösungen | — |
| `leistung=betreuung` | Betreuung & Wartung | — |

Beispiele:

- `/kontakt?leistung=webdesign`
- `/kontakt?leistung=landingpage`
- `/kontakt?leistung=seo&utm_campaign=...` (UTM bleiben erhalten)

Unbekannte `leistung`-Werte werden ignoriert.

## Bestehend: `thema` (Leistungsseiten)

Interne Links nutzen weiterhin `?thema=…`. Mapping auf Chips siehe `kontaktThemaToServices` in `src/data/kontakt.ts`.

Priorität: Wenn `leistung` gültig ist, wird `leistung` verwendet; sonst `thema`.

## Integration später

Leistungsseiten können schrittweise von `thema` auf `leistung` umgestellt werden. Bis dahin beide Parameter parallel nutzbar.