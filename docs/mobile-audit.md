# Mobile-Audit Phase 6.7.1 – 319Webdesign

**Datum:** 30. Dezember 2026  
**Methode:** Playwright (Chromium), Production-Build (`npm run build`), Server `http://127.0.0.1:3001` (`npm run start`)  
**Rohdaten:** `docs/mobile-audit/results.json`  
**Screenshots (390 × 844, full page):** `docs/mobile-audit/screenshots/`  
**Automatisierung:** `node scripts/mobile-audit.mjs` (erfordert `playwright` als Dev-Dependency)

**Vorabkorrektur (erlaubt):** Stand der Datenschutzerklärung → **Dezember 2026** (`src/data/legal.ts`).

In dieser Phase **keine Layout-Fixes** am Produktiv-UI (außer Datum).

---

## 1. Vollständige Routenliste (34 öffentliche Prüfpfade)

| Route | HTTP | Vorlage / Anmerkung |
| --- | --- | --- |
| `/` | 200 | Startseite (Hero mit Mockups, Referenzen, Preise) |
| `/leistungen` | 200 | Leistungsübersicht |
| `/webdesign` | 200 | Service-Landing |
| `/landingpage-erstellen-lassen` | 200 | Service-Landing |
| `/website-relaunch` | 200 | Service-Landing |
| `/website-optimierung` | 200 | Service-Landing |
| `/lokale-seo` | 200 | Service-Landing |
| `/seo-darmstadt` | 200 | Regionale SEO-Landing |
| `/webdesign/darmstadt` | 200 | Regionale Webdesign-Landing |
| `/leistungen/google-unternehmensprofil` | 200 | GBP-Landing |
| `/webdesign-handwerker` | 200 | Branchen-Landing (Hero-Mockup) |
| `/immobilienmakler-webdesign` | 200 | Branchen-Landing (Hero-Mockup) |
| `/corporate-design` | 200 | Service-Landing |
| `/digitale-loesungen` | 200 | Service-Landing |
| `/betreuung` | 200 | Service-Landing |
| `/leistungen/website-wartung` | 200 | Alias/Redirect-Inhalt → Betreuung (in Sitemap nicht separat) |
| `/portfolio` | 200 | Referenzübersicht |
| `/portfolio/he-immologis` | 200 | Case Study |
| `/portfolio/heinerfilm` | 200 | Case Study |
| `/portfolio/elektrotechnik-betrieb` | 200 | Case Study |
| `/portfolio/baudienstleistungen-hofmann` | 200 | Case Study |
| `/portfolio/1klang-massage` | 200 | Case Study (Projekt in Daten `hidden`, Route liefert trotzdem 200) |
| `/portfolio/tierhotel-rhein-main` | 200 | Case Study |
| `/portfolio/da-sound` | 200 | Case Study |
| `/uber-mich` | 200 | Über-mich |
| `/kontakt` | 200 | Kontakt + Formular |
| `/ratgeber` | 200 | Ratgeber-Übersicht |
| `/ratgeber/wie-lange-dauert-seo` | 200 | Ratgeber-Artikel |
| `/ratgeber/website-relaunch-ohne-seo-verluste` | 200 | Ratgeber-Artikel |
| `/ratgeber/was-braucht-eine-handwerker-website` | 200 | Ratgeber-Artikel |
| `/impressum` | 200 | Legal kompakt |
| `/datenschutz` | 200 | Legal + TOC |
| `/design-system` | 200 | Interne Komponentenbühne (nicht in Sitemap) |
| `/diese-seite-existiert-nicht-319` | 404 | 404-Seite |

**Nicht öffentlich / bewusst ausgeschlossen:** `/api/*`, `/_not-found` (intern), `/robots.txt`, `/sitemap.xml`.

**Sitemap-Abgleich:** Alle sitemap-pflichtigen Seiten sind enthalten; zusätzlich geprüft: `/design-system`, `/leistungen/website-wartung`, `/portfolio/da-sound`.

---

## 2. Getestete Bildschirmgrößen

| Name | Breite × Höhe | Verwendung |
| --- | --- | --- |
| 320×568 | iPhone SE-Klasse | Overflow-Messung |
| 360×800 | Android klein | Overflow |
| 375×812 | iPhone Standard | Overflow |
| **390×844** | **Referenz Mobile + Screenshots** | Vollseiten-Screenshot je Route |
| 393×852 | Pixel-Klasse | Overflow |
| 430×932 | iPhone Pro Max | Overflow |
| 768×1024 | Tablet Hochformat | Overflow + Navigation |
| 1024×1366 | Tablet groß | Overflow |
| 1440×900 | Desktop-Referenz | Overflow |
| 1920×1080 | Desktop-Referenz | Overflow |

Vor jedem Messlauf: Cookie-Banner **„Alle ablehnen“**, sofern sichtbar.

---

## 3. Horizontale Überläufe (automatisiert)

**Methode:** `document.documentElement.scrollWidth > clientWidth` (+ bis zu 8 auffällige Elemente).

### 3.1 Zusammenfassung

| Schwere | Treffer | Beschreibung |
| --- | --- | --- |
| **P1** | 1 Route bei Standard-Mobile | `/seo-darmstadt`: `scrollWidth` **424** bei Viewports 320–393 px (ca. +34 px) – spürbarer horizontaler Überlauf |
| **P2** | Mehrere Routen nur 320 px | `/lokale-seo`: +15 px – Hero-Textspalte (`hero-home-copy`) ragt minimal über Viewport |
| **P2** | `/design-system` | +20 px bei 320 px, keine eindeutigen Culprits im Script |
| **P2** | Tablet 1024 px | `/immobilienmakler-webdesign`: Hero-Smartphone-Mockup `right-[-4%]` → `scrollWidth` 1036 |
| **P2** | Tablet 1024 px | `/portfolio/he-immologis`: KPI-Karte im Case-Hero (`max-w-xl`) bis ca. +100 px |
| **Dekoration** | Startseite + mehrere Landings | `logo-marquee-track` (breite animierte Spur) erhöht `scrollWidth` oft um wenige px bei 320 px – Container hat `overflow-hidden` + Mask; **optisch meist kein Scroll**, Messwert dennoch erhöht |

**Bei 390×844:** Nur **`/seo-darmstadt`** mit echtem Mehr von 34 px (siehe Screenshot `seo-darmstadt--overflow--390x844.png`). Alle anderen Routen: **kein** dokumentweiter Überlauf auf 390 px.

### 3.2 Komponenten-Zuordnung (P1/P2)

| Problem | Komponente / CSS | Empfehlung (Phase 6.7.2+) |
| --- | --- | --- |
| SEO Darmstadt +34 px Mobile | Seite `/seo-darmstadt` – breites Element unterhalb des Folds (nicht nur Marquee); genaue Quelle per DevTools auf 390 px verfeinern | Tabellen/Grids auf `max-w-full`, `overflow-x-auto` nur dort wo nötig; kein globales `overflow-x-hidden` auf `body` |
| Lokale SEO 320 px | `ServiceHero` / `hero-home-copy` | Padding `px` an Hero-Container und `site-container` angleichen |
| Logo-Marquee | `ClientLogosSection.tsx`, `.logo-marquee` in `globals.css` | Parent `overflow-x: clip` am Sektions-Wrapper oder `contain: layout`; Marquee nicht am `body`-Scrollbreite messen lassen |
| Immobilienmakler Tablet | Hero-Mockup (negatives `right`) | Mockup auf `< lg` ausblenden oder in Hero-Clip begrenzen |
| Portfolio Case Tablet | Case-Study-Hero KPI-Leiste | Auf `< md` stacken, `max-w-full` |

---

## 4. Mobile Navigation (Playwright)

Getestet auf `/` für Viewports **320–768 px** (Hamburger sichtbar ab `< lg` laut `SiteHeader.tsx`).

| Prüfpunkt | Ergebnis |
| --- | --- |
| Menü öffnet | Ja |
| `body overflow: hidden` bei offenem Menü | Ja |
| Escape schließt Menü | Ja |
| Leistungs-Untermenü (Accordion) | Ja – Link „Website erstellen lassen“ sichtbar nach Klick auf „Leistungen“ |
| Touch-Ziel Menü-Button | 44 × 44 px |
| **1024×1366** | Kein Hamburger (Desktop-Navigation `lg+`) – erwartetes Verhalten |

**Nicht automatisiert (manuell in 6.7.2 empfohlen):**

- Vollständiger Link-Abgleich aller Unterseiten aus dem Mobile-Menü
- Fokusfalle / Tab-Reihenfolge im Overlay
- Überlappung **Cookie-Dialog** vs. geöffnetes Menü (z-index)
- Sprungmarken mit sticky Header (`scroll-padding-top`)

---

## 5. Hero-Varianten (Sichtprüfung Screenshots + Code)

| Variante | Seiten | Mobile-Eindruck (390 px) |
| --- | --- | --- |
| **Home-Hero** | `/` | H1 + CTA gut sichtbar; Mockups/Animation unterhalb des Folds – **hohe Gesamtseitenlänge** |
| **Service-Hero (HomeHeroFrame)** | Die meisten Leistungsseiten | Kompakter Navy-Hero, Breadcrumb, Google-Badge – gut lesbar |
| **Branchen-Hero mit Mockups** | Handwerker, Immobilienmakler | Mockups nehmen viel vertikalen Platz ein; Tablet-Overflow bei Immobilien (s. o.) |
| **Regional** | SEO/Webdesign Darmstadt | Lange Headlines mit Ortsbezug – teils 3–4 Zeilen, ok lesbar |
| **GBP** | Google Unternehmensprofil | Profil-Vorschau-Grafik groß, aber innerhalb Breite |
| **Legal** | Impressum, Datenschutz | Kompakt, wenig Leerfläche |
| **Ratgeber** | Übersicht + Artikel | Hero-Illustration + Titel; Artikel mit TOC einklappbar |
| **Kontakt** | `/kontakt` | Hero + Formular früh – gut für Ads-Landing |
| **Case Study** | Portfolio-Detail | Großer Hero-Screenshot + KPIs |

**Empfehlung Grafiken Mobile:** Smartphone/Desktop-Mockups in Service-Heroes auf `< md` reduzieren oder hinter Text priorisieren; Startseiten-Animation beibehalten, aber LCP/Scroll-Tiefe in 6.7.4 messen.

---

## 6. Typografie & Abstände (Stichproben)

Automatisiert nicht exhaustiv gemessen; aus Screenshots und Overflow-Daten:

| Beobachtung | Priorität | Beispiel |
| --- | --- | --- |
| Lange deutsche Wörter in H1 umbrechen ok | – | „Suchmaschinenoptimierung“ |
| Einzelwörter auf Zeile (Eyebrow/Tracking) | P3 | Gelegentlich bei `uppercase tracking-[0.14em]` |
| Fließtext in Cards gut lesbar (~16–17 px) | – | Kontakt, Ratgeber |
| Sehr lange Seiten durch viele Sektionen | P2 | `/seo-darmstadt`, `/webdesign`, Startseite |
| Einheitliche `site-container`-Ränder | P2 | Abweichung Hero vs. Inhalt bei 320 px (`lokale-seo`) |

**Ziel 6.7.5:** Mobile-Typo-Skala (H1–H3, Lead, Body) und vertikale Sektionsabstände als Tokens dokumentieren.

---

## 7. Komponenten & Interaktionen (Sichtprüfung)

| Komponente | Mobile 390 px | Anmerkung |
| --- | --- | --- |
| Kundenlogo-Marquee | Sichtbar | Siehe Overflow-Dekoration |
| Referenzkarten / Carousel | Nutzbar | Swipe nicht getestet |
| Google-Bewertungen | Lesbar | Avatare klein aber ok |
| Preis-/Paketkarten | Gestapelt | CTAs full-width |
| Vergleichstabellen (SEO Darmstadt) | Lesbar, aber eng | Mit Overflow-Risiko auf schmalsten Breiten |
| FAQ-Akkordeon | Touch-flächen ok | |
| Kontaktformular | Felder gestapelt | Chips mehrzeilig; Checkbox-Leistungen ok |
| Cookie-Dialog | Zentriert, 3 Aktionen gleichwertig | Footer-Link öffnet Einstellungen |
| Footer | Mehrspaltig → Stack | `tel:` / `mailto:` / WhatsApp vorhanden |
| Ratgeber-TOC | Sticky/Einklappbar | Sprungmarken nicht automatisch geprüft |
| Design-System | Breite Demo-Flächen | Leichter Overflow 320 px |

---

## 8. Mobile Nutzerführung (Ads-Szenario)

| Kriterium | Bewertung |
| --- | --- |
| Angebot schnell verständlich | Ja – Hero + Leistungsseiten klar |
| Preise auffindbar | Ja – ab-Preise auf Startseite und Paketseiten |
| Kontakt erreichbar | Ja – Header-CTA, Footer, Formular, tel/mailto/WhatsApp |
| Button-Größen | Gut (min. ~44 px für Hamburger) |
| Kontext-Links (`buildContactUrl`) | Nicht erneut geklickt – technisch unverändert |
| Formular mobil | Gut, lange Seite bis FAQ |
| **Sticky-Kontaktleiste** | **Nicht implementiert** – optional P2: feste Leiste mit Anruf + WhatsApp ab Scroll > Hero, nur Mobile |

---

## 9. Screenshots

### 9.1 Vollseiten 390 px (je Route)

Alle Dateien in `docs/mobile-audit/screenshots/<slug>.png` (siehe Ordner – 34 Routen inkl. `404.png`).

### 9.2 Zusätzliche Overflow-Screenshots

- `home--overflow--320x568.png`
- `lokale-seo--overflow--320x568.png`
- `seo-darmstadt--overflow--{320,360,375,390,393}x*.png`
- `webdesign-handwerker--overflow--320x568.png`
- `digitale-loesungen--overflow--320x568.png`
- `design-system--overflow--320x568.png`
- `immobilienmakler-webdesign--overflow--1024x1366.png`
- `portfolio__he-immologis--overflow--1024x1366.png`

---

## 10. Nicht durchgeführte / eingeschränkte Prüfungen

| Thema | Grund |
| --- | --- |
| Echte Geräte (iOS Safari, Chrome Android) | Nur Chromium Headless |
| Touch-Swipe / Momentum-Scroll | Nicht simuliert |
| Performance / LCP / CLS | Kein Lighthouse-Lauf in 6.7.1 |
| Video/Animation pausieren | Nicht getestet |
| Kontaktformular-Absendung | Kein Live-POST |
| Cookie × Navigation gleichzeitig | Manuell offen |
| Vollständiger Link-Crawl aller Footer-/Menü-Links | Stichprobe Navigation |
| Horizontales Scroll-Verhalten durch Nutzer-Geste | Nur `scrollWidth`-Metrik |

---

## 11. Priorisierte Findings

### P0 – Funktion nicht nutzbar

*Keine gefunden* (alle Routen HTTP 200/404, Navigation grundsätzlich bedienbar).

### P1 – Erhebliche Darstellungsprobleme

1. **`/seo-darmstadt`:** Horizontaler Überlauf ca. 34 px auf Viewports bis 393 px (inkl. Referenz 390 px).

### P2 – Nutzerführung / Darstellung

1. **Hero-Mockups Tablet:** Immobilienmakler (1024 px), Portfolio Case KPIs.  
2. **Logo-Marquee:** erhöhte `scrollWidth` auf mehreren Seiten bei 320 px – technisch absichern.  
3. **`/lokale-seo` @ 320 px:** minimale Hero-Breitenabweichung.  
4. **Seitenlänge** auf Service- und SEO-Landings – Conversion-Pfad bis Formular weit unten.  
5. **`/design-system` @ 320 px:** kleiner Overflow (interne Seite).

### P3 – Visueller Feinschliff

1. Eyebrow-Tracking / Silbentrennung bei sehr schmalen Displays.  
2. Einheitliche vertikale Rhythmen zwischen Sektionen.  
3. Optional Sticky-Kontaktleiste (Konzept, keine Umsetzung in 6.7.1).

---

## 12. Implementierungsplan Phase 6.7.2 – 6.7.8

| Phase | Fokus | Inhalte |
| --- | --- | --- |
| **6.7.2** | P1 Overflow | SEO Darmstadt breite Elemente; Marquee-Isolierung (`overflow-x-clip`); Tablet-Hero-Mockups |
| **6.7.3** | Navigation | Fokusfalle, Menü-Link-Audit, Cookie-Z-Index, `scroll-padding-top` für Anker |
| **6.7.4** | Heroes Mobile | Mockup-Sichtbarkeit `< md`, Startseiten-Hero-Höhe, LCP-Bilder |
| **6.7.5** | Typo & Spacing | Mobile Type-Scale, `site-container`-Padding, Sektions-`py` harmonisieren |
| **6.7.6** | Komponenten | Tabellen responsiv, FAQ/Preiskarten Touch, Formular-Chips, Ratgeber-TOC |
| **6.7.7** | Nutzerführung | Ads-Landing Pfade, CTA-Platzierung, optional Sticky-Kontakt (Freigabe) |
| **6.7.8** | QA & Retest | Playwright-Suite erneut, Lighthouse Mobile, echte Geräte-Stichprobe |

---

## 13. Wiederholung des Audits

```bash
npm run build
$env:PORT=3001; npm run start
# zweites Terminal:
$env:AUDIT_BASE_URL="http://127.0.0.1:3001"
node scripts/mobile-audit.mjs
```

Abhängigkeit: `playwright` (lokal installiert für diese Phase).

**Kein Commit, kein Deployment** (Vorgabe Phase 6.7.1).