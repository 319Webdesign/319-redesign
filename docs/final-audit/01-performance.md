# Phase 6.8 – Performance und Core Web Vitals

Stand: 30.12.2026  
Umgebung: Production-Build, `next start` auf `http://127.0.0.1:3020`  
Werkzeug: Lighthouse 13.9.1, Chrome, Mobile und Desktop getrennt  
Laborwerte, keine Felddaten. INP wurde nicht gemessen.

## Messmethode

- Ausgangsmessung vor den technischen Korrekturen: `docs/final-audit/lighthouse/baseline/`
- Messung nach den Korrekturen unter hoher Host-Last: `docs/final-audit/lighthouse/postfix/`
- Wiederholung wichtiger Mobile-Seiten nach Beruhigung der Last: `docs/final-audit/lighthouse/recheck/`
- Wichtige Seiten: mindestens drei Läufe, Median
- Übrige Templates: ein Lauf je Formfaktor, sofern nicht anders vermerkt

Die Postfix-Mobile-Werte mit Performance 70–87 und TBT über 500 ms entstanden während paralleler Builds und Audits. Die Idle-Wiederholung derselben Umgebung lieferte wieder die Ausgangsnähe. Für die Bewertung zählen Baseline und Idle-Recheck.

## Zielwerte

| Kennzahl | Ziel |
| --- | --- |
| Mobile Performance | möglichst ≥ 90 |
| Desktop Performance | möglichst ≥ 95 |
| Accessibility | möglichst ≥ 95 |
| Best Practices | möglichst ≥ 95 |
| SEO | möglichst 100 |
| LCP | möglichst ≤ 2,5 s |
| CLS | möglichst ≤ 0,1 |
| TBT | möglichst ≤ 200 ms |
| INP | Feldwert, hier nicht erhoben |

## Baseline, Median bzw. Einzellauf

| Seite | Mobile P / LCP / TBT / CLS | Desktop P / LCP / TBT / CLS | A11y | SEO |
| --- | --- | --- | --- | --- |
| Startseite (3 Läufe) | 97 / 936 ms / 196 ms / 0 | 97 / 1305 ms / 2 ms / 0 | 96 | 100 |
| Leistungen | 100 / 1071 ms / 88 ms / 0 | 97 / 1308 ms / 0 / 0 | 96 | 100 |
| Webdesign (3) | 97 / 827 ms / 202 ms / 0 | 100 / 279 ms / 2 ms / 0 | 96 | 100 |
| Landingpage | 87 / 822 ms / 496 ms / 0 | 100 / 258 ms / 0 / 0 | 96 | 100 |
| Website-Relaunch | 96 / 812 ms / 232 ms / 0 | 100 / 312 ms / 0 / 0 | 97 | 100 |
| Lokale SEO (3) | 98 / 959 ms / 177 ms / 0 | 100 / 318 ms / 5 ms / 0 | 97 | 100 |
| SEO Darmstadt | 97 / 959 ms / 203 ms / 0 | 96 / 1389 ms / 9 ms / 0 | 97 | 100 |
| Website-Optimierung | 97 / 806 ms / 191 ms / 0 | 97 / 1335 ms / 5 ms / 0 | 97 | 100 |
| Google Unternehmensprofil | 92 / 1212 ms / 328 ms / 0 | 95 / 1464 ms / 1 ms / 0 | 96 | 100 |
| Webdesign Handwerker | 98 / 1188 ms / 144 ms / 0 | 100 / 426 ms / 0 / 0 | 96 | 100 |
| Immobilienmakler | 97 / 959 ms / 203 ms / 0 | 100 / 368 ms / 0 / 0 | 96 | 100 |
| Corporate Design | 91 / 1052 ms / 377 ms / 0 | 95 / 1546 ms / 0 / 0 | 96 | 100 |
| Digitale Lösungen | 79 / 3656 ms / 432 ms / 0 | 97 / 1323 ms / 0 / 0 | 96 | 100 |
| Betreuung | 96 / 759 ms / 228 ms / 0 | 96 / 1365 ms / 0 / 0 | 97 | 100 |
| Portfolio | 98 / 831 ms / 155 ms / 0 | 100 / 304 ms / 0 / 0 | 96 | 100 |
| Projekt-Detail (3) | 96 / 1222 ms / 214 ms / 0 | 100 / 298 ms / 0 / 0 | 97 | 100 |
| Über mich | 92 / 1144 ms / 360 ms / 0 | 100 / 307 ms / 0 / 0 | 93 | 100 |
| Kontakt (3) | 95 / 807 ms / 247 ms / 0 | 100 / 270 ms / 0 / 0 | 93 | 100 |
| Ratgeber | 89 / 3712 ms / 36 ms / 0 | 100 / 539 ms / 0 / 0 | 95 | 100 |
| Ratgeberartikel | 100 / 1218 ms / 31 ms / 0 | 100 / 338 ms / 0 / 0 | 97 / 95 | 100 |

Best Practices lagen in allen dokumentierten Läufen bei 100.

## Idle-Recheck nach den Korrekturen, Mobile

| Seite | Performance | LCP | TBT | CLS | A11y |
| --- | --- | --- | --- | --- | --- |
| Startseite, Median aus 3 | 100 | ca. 1217 ms | ca. 41 ms | 0 | 96 |
| Leistungen | 100 | 1225 ms | 58 ms | 0 | 96 |
| Landingpage | 100 | 1214 ms | 28 ms | 0 | 96 |
| Webdesign | 100 | 1223 ms | 33 ms | 0 | 96 |
| Kontakt | 96 | 807 ms | 214 ms | 0 | 97 |
| Digitale Lösungen | 78 | 4367 ms | 292 ms | 0 | 96 |
| Ratgeber | 86 | 4225 ms | 76 ms | 0 | 95 |

Desktop nach den Korrekturen blieb bei 95–100.

## Entwicklung

- Startseite Mobile: Baseline P97, Idle nach Korrektur P100. LCP blieb unter 2,5 s.
- Kontakt Accessibility: 93 → 97 nach einzelner H1 und Sternbewertung mit `role="img"`.
- Über mich Accessibility: 93 → 96 in der Postfix-Messung.
- Landingpage Mobile TBT: Baseline 496 ms, Idle-Recheck 28 ms.
- Digitale Lösungen und Ratgeber Mobile: LCP weiterhin über 2,5 s. LCP-Element war der Cookie-Banner-Text bzw. der Hero-Lead in der Reveal-Animation mit `opacity: 0`. Das freigegebene Banner- und Animationsverhalten wurde dafür nicht umgebaut.

## Bilder

- Hero-Original `public/hero.png`: 1720×914, ca. 1,79 MB. Next.js liefert AVIF/WebP.
- Weitere große Originale bleiben unverändert, u. a. `case-he.png` ca. 1,66 MB, `case-etm.png` ca. 1,61 MB, `tierhotel-header.png` ca. 1,43 MB.
- Originaldateien wurden nicht überschrieben.
- Hero-Showcase nutzt `next/image`, `quality={80}`, dekoratives `alt=""`.
- Above-the-fold-Priorisierung wurde nicht pauschal auf alle Hero-Bilder gelegt.

## Hero-Animation

- CSS-Transform-Animation, Pause-Taste vorhanden.
- `prefers-reduced-motion` über `useHydratedReducedMotion`.
- Pause außerhalb des Viewports und bei unsichtbarem Tab.
- Unter 768 px wird die Showcase-Animation nicht gerendert (`sizes` enthält `0px`).
- Visuelle Komposition unverändert, kein Video.

## JavaScript, Schriften, Caching

- Next.js 16.3.0, React 19.2.8, `next/font` Geist, `display: swap`.
- Consent-Default liegt inline im Root-Layout, Google-Tag erst nach Einwilligung.
- Google-Bewertungen und Übersetzung: `revalidate: 3600`.
- Keine neuen Dependencies.
- Client Components bleiben dort, wo Interaktion nötig ist: Consent, Analytics, Formular, Hero-Showcase, Navigation.

## Offene Performance-Punkte

- P2: LCP auf `/digitale-loesungen` und `/ratgeber` im Mobile-Labor, verursacht durch Cookie-Banner bzw. Reveal.
- P2: TBT einzelner Seiten in der Baseline knapp über 200 ms; Idle-Werte der nachgemessenen Kernseiten lagen darunter, Kontakt blieb bei 214 ms.
- GRAU: INP und echte Nutzerdaten.
- P3: große PNG-Originale weiter beobachten; Auslieferung läuft bereits über die Bildoptimierung.
