# Phase 6.11 – Responsive-Abschluss

Stand: 30.12.2026  
Werkzeug: Playwright Chromium  
Build: lokaler Production-Server  
Rohdaten: `docs/final-audit/mobile-audit-after.json`, `docs/mobile-audit/results.json`

## Umfang

34 Routen, darunter alle öffentlichen Seiten, `/design-system` und eine 404-Route.

Viewports:

- 320×568
- 360×800
- 375×812
- 390×844
- 393×852
- 430×932
- 768×1024
- 1024×1366
- 1280×800
- 1440×900
- 1920×1080

1280×800 wurde für diesen Abschluss ergänzt.

## Ergebnis Chromium

- Dokument-Overflow nach den Korrekturen: 0
- Reguläre mobile Navigationschecks: bestanden, keine `ok: false`
- Menü-Touchziel 44×44
- Screenshots unter `docs/mobile-audit/screenshots/`

Vorher sichtbare Overflows auf 320 px:

- `/digitale-loesungen`
- `/webdesign-handwerker`
- `/design-system` durch langes Wort `Unternehmenswebsites`

Korrekturen: `min-w-0` und Umbruch in Grid- bzw. Header-Komponenten, ohne Layout- oder Farbänderung.

## Cookie-Banner und erweitertes Menü

`navExtendedResults` ist fehlgeschlagen, weil der Cookie-Banner den Menü-Klick abfängt. Das ist ein Testartefakt des Auditskripts, kein Nachweis eines kaputten Menüs. Die regulären Nav-Checks schließen den Banner bzw. prüfen das Menü unabhängig.

## Browser

| Browser | Status |
| --- | --- |
| Chromium | geprüft |
| Firefox | GRAU, Playwright-Binary nicht installiert |
| WebKit | GRAU, Playwright-Binary nicht installiert |

## Besondere Flächen

SEO Darmstadt, Lokale SEO, Immobilienmakler-Hero, HE Immologis, Logo-Marquee, Kontaktformular, Preiskarten, Navigation, Footer, Cookie-Banner und Ratgeber-Inhaltsverzeichnisse waren Teil des Routen- und Viewport-Laufs. In Chromium kein horizontaler Dokument-Overflow.

Vorher-Nachher: Overflow-Screenshots der betroffenen 320-px-Vorlagen liegen im Mobile-Audit-Ordner. Nach dem Fix erzeugt derselbe Lauf keine Overflow-Screenshots mehr.
