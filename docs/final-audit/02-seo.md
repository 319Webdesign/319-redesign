# Phase 6.9 – SEO-Abschlusscheck

Stand: 30.12.2026  
Lokaler Production-Build: `http://127.0.0.1:3020`  
Live-Vergleich: `https://www.319webdesign.de`  
Hauptdomain laut Konfiguration und Live-Redirect: `https://www.319webdesign.de`  
Apex `https://319webdesign.de` antwortet live mit 308 auf www.

Rohdaten: `docs/final-audit/seo-verify.json`, `docs/final-audit/crawl.json`, `docs/final-audit/remaining.json`

## Titles und Descriptions

- Alle geprüften indexierbaren Seiten haben Title und Description.
- Keine doppelten Titles, keine doppelte Marke im lokalen Build.
- `/lokale-seo` lokal: `Lokale SEO · Suchmaschinenoptimierung für Handwerk & Unternehmen · 319Webdesign`
- Ursache des bekannten Fehlers: Title enthielt bereits `319Webdesign`, das Layout-Template `%s · 319Webdesign` hat die Marke erneut angehängt.
- Korrektur: `title: { absolute: lokaleSeoMeta.title }` auf `/lokale-seo`. Dieselbe Absicherung auf `/website-relaunch` und `/landingpage-erstellen-lassen`.
- Live `/lokale-seo` zeigt weiterhin die doppelte Marke. Der Fix ist lokal, noch nicht veröffentlicht.
- Ratgeberartikel nutzen bewusst absolute SEO-Titel ohne Markenzusatz.
- `/immobilienmakler-webdesign` Title `Webdesign für Immobilienmakler` ist kurz und ohne Marke. Bestehender Text, nicht neu generiert.

Einige Descriptions liegen über 160 Zeichen, z. B. Startseite 186 und Leistungen 217. Das ist dokumentiert, die freigegebenen Texte wurden nicht flächig neu geschrieben.

## Canonicals

- `metadataBase` und Canonicals zeigen auf `https://www.319webdesign.de`.
- Keine localhost-Canonicals.
- `/kontakt?leistung=webdesign&paket=firmenwebsite&quelle=webdesign` behält Canonical `https://www.319webdesign.de/kontakt`.
- Trailing Slash wird per 308 ohne Slash normalisiert.
- Lokaler `next start` ohne `VERCEL_ENV=preview` ist indexierbar, damit ein Livegang nicht versehentlich auf noindex hängt.
- Preview und Nicht-Production setzen `X-Robots-Tag: noindex, nofollow`.

## Sitemap und robots.txt

Lokale Sitemap: 30 absolute HTTPS-URLs, keine Query-Parameter, keine API-Routen, keine Duplikate, keine Redirect-Quellen.

Enthalten sind Startseite, Leistungen, Leistungs- und Regionalseiten, Portfolio inkl. Detailseiten, Ratgeber inkl. drei Artikel, Kontakt, Über mich, Impressum, Datenschutz.

`lastModified` nur für ausgewählte, inhaltlich datierte Seiten. Kein Build-Zeitstempel.

robots.txt lokal:

```
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /design-system
Host: https://www.319webdesign.de
Sitemap: https://www.319webdesign.de/sitemap.xml
```

`/design-system` ist zusätzlich `noindex, nofollow`.  
Live-Sitemap enthält ebenfalls 30 URLs und stimmt mit dem lokalen Routenbestand überein.

## Interne Links

Crawl: 85 URLs, 0 defekte interne Links, 0 fehlende Anker.  
Alte URLs lokal und live jeweils 308 auf die fachlich passende Zielseite.  
Kontaktlinks folgen der Logik aus Phase 6.4.2.

## Strukturierte Daten

Geprüfte Seiten liefern valides JSON-LD. Vorhanden je nach Seite:

- WebSite
- LocalBusiness + ProfessionalService
- BreadcrumbList
- FAQPage
- Person auf Über mich
- BlogPosting auf Ratgeberartikeln

Keine `aggregateRating`- oder Review-Markup-Auszeichnung.  
Unternehmenssitz Trebur, E-Mail `maik.schmidt@319webdesign.de`, Telefon `+49 177 3236454`.  
Pfungstadt erscheint als Einsatz- bzw. Markenbezug, nicht als aktueller Geschäftssitz.  
HE Immologis: Weinheim. Elektrotechnik Mager: Groß-Gerau.

Jede geprüfte Seite hat genau eine H1, `lang="de"`.

## Social Sharing

Lokal nach Korrektur:

- Open Graph Image `https://www.319webdesign.de/hero.png`
- Twitter Card `summary_large_image`
- Ratgeberartikel ohne eigenes Bild fallen auf dasselbe Default-Bild zurück
- Favicon und Apple-Icon: `/319-favicon.png`

Live-Startseite hatte zum Prüfzeitpunkt kein OG-Image. Der lokale Fix ist noch nicht veröffentlicht.

## Lokale Unternehmensdaten

| Angabe | Wert in der Implementierung |
| --- | --- |
| Unternehmen | 319Webdesign |
| Inhaber | Maik Schmidt |
| Standort | Trebur |
| Anschrift | Weserstrasse 4, 65468 Trebur |
| E-Mail | maik.schmidt@319webdesign.de |
| Telefon | +49 177 3236454 |

Die ASCII-Schreibweise `Weserstrasse` ist in Impressum, `siteConfig` und JSON-LD einheitlich. Eine Umstellung auf `Weserstraße` wurde nicht vorgenommen.

## Verbleibende SEO-Punkte

- Live-Website enthält noch den doppelten Title auf `/lokale-seo` und kein OG-Image. Das verschwindet erst mit dem nächsten Deployment dieses Stands.
- P3: einzelne Titles ohne Marke, bewusst belassen.
- P3: Description-Längen über 160 Zeichen, bestehende Texte.
- Search-Console-Felddaten wurden nicht eingesehen.
