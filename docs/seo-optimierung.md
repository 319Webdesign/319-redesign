# SEO-Optimierung und interne Verlinkung

Stand: 15. Dezember 2026. Die Änderungen liegen lokal zur Prüfung bereit. Es gab keinen Git-Push und kein Produktionsdeployment.

## 1. Ausgangssituation

Die Website 319webdesign.de läuft auf Next.js (App Router) mit Tailwind CSS. Leistungsseiten erzeugen in der Google Search Console Impressionen, aber noch zu wenige Klicks. Regionale Landingpages waren im internen Linkreport schwach sichtbar.

Priorität aus den letzten drei Monaten:

| Zielseite | Impressionen | Ø Position | Priorität |
|---|---:|---:|---|
| /webdesign-handwerker | 2.793 | 19,16 | Sehr hoch |
| /webdesign/darmstadt | 35 | 37,17 | Sehr hoch |
| /seo-darmstadt | 396 | 32,85 | Sehr hoch |
| /leistungen/google-unternehmensprofil | 1.527 | 39,19 | Hoch |
| /lokale-seo | 5.424 | 63,45 | Hoch |
| /website-relaunch | 546 | 41,29 | Mittel |
| /website-optimierung | 11 | 55,18 | Mittel |

Die im Auftrag genannten Ortsseiten `/webdesign/pfungstadt`, `/webdesign/trebur`, `/webdesign/weiterstadt` und `/webdesign/griesheim` sowie `/immobilienmakler-webdesign` existieren im Projekt nicht. Es wurden keine neuen, dünnen Ortsseiten angelegt.

## 2. Festgestellte SEO-Probleme

- `/webdesign/darmstadt` und `/seo-darmstadt` waren nicht im Footer und auf der Startseite kaum kontextuell verlinkt. Erreichbar waren sie über die Leistungsübersicht, einzelne Projektseiten und einzelne Textlinks.
- Die Startseite und der Standardtitel im Layout hießen „Webdesign Darmstadt“. Das bedient dieselbe Suchintention wie `/webdesign/darmstadt`.
- Der Seitentitel der Leistungsübersicht enthielt ebenfalls „in Darmstadt“, obwohl die Seite das gesamte Angebot erklärt.
- Beim Google Unternehmensprofil stand der Button „SEO Darmstadt“, der Link führte aber auf `/lokale-seo`. Der Titel nannte Darmstadt, obwohl die Seite das Profil allgemein beschreibt.
- Auf `/lokale-seo` wurden die Pfade `/webdesign/trebur` und `/webdesign/gross-gerau` als Beispielstruktur gezeigt, obwohl diese URLs nicht existieren. Sie waren kein anklickbarer Link, legten aber nicht vorhandene Seiten nahe.
- Mehrere Referenzseiten verlinkten „Webdesign Darmstadt“, obwohl der belegte Kundenstandort nicht Darmstadt ist (HE Immologis: Weinheim; Hofmann, 1klang und Tierhotel: Rhein-Main). Elektrotechnik Mager (Groß-Gerau) verlinkte „SEO Darmstadt“, obwohl nur SEO-Grundlagen im Projekt belegt sind.
- `/webdesign-handwerker` war bereits im Footer, in der Leistungsübersicht, im Portfolio-Text und auf den Handwerker-Referenzen verlinkt, aber nicht von der Startseite, von `/webdesign/darmstadt` und von `/lokale-seo`.

## 3. Durchgeführte Änderungen

- Neue, konfigurierbare Sektion `RelatedLinks` im bestehenden Raster (Überschrift, Kurztext, Pfeil). Jede Seite bekommt eine eigene Auswahl.
- Footer-Bereich „Webdesign in deiner Region“ mit den beiden vorhandenen regionalen Seiten.
- Themencluster zwischen Webdesign, Handwerker, Relaunch, lokaler SEO, SEO Darmstadt, Website-Optimierung und Google Unternehmensprofil. Links stehen in bestehenden Texten oder in der neuen Sektion.
- Regionale Sektion auf `/webdesign`: Sitz Trebur, Betreuung von Unternehmen aus Trebur, Darmstadt und dem Rhein-Main-Gebiet, Links nur auf vorhandene Seiten.
- Auf `/lokale-seo` ist `/webdesign/darmstadt` ein echter Link. Trebur und Groß-Gerau bleiben als Einordnung ohne URL.
- Referenzlinks folgen dem belegten Standort und den belegten Leistungen.
- Titel und Beschreibungen wurden dort geschärft, wo Suchintentionen ineinanderliefen. Keine Weiterleitungen, keine Zusammenführungen, keine gelöschten Seiten.
- Formulare, Tracking und Consent wurden nicht verändert.

### Primäre Suchintentionen

| Seite | Intention |
|---|---|
| / | 319Webdesign als persönlicher Anbieter für regionale Unternehmen |
| /webdesign | Die Dienstleistung Webdesign, ohne Orts-Keyword als Titel |
| /webdesign/darmstadt | Webdesign für Unternehmen in Darmstadt |
| /webdesign-handwerker | Websites für Handwerksbetriebe |
| /lokale-seo | Lokale SEO als Leistung, ohne Festlegung auf eine Stadt |
| /seo-darmstadt | Suchmaschinenoptimierung für Betriebe in Darmstadt |
| /leistungen/google-unternehmensprofil | Einrichtung und Pflege des Google Unternehmensprofils |
| /website-optimierung | Gezielte Verbesserung einer bestehenden Website |
| /website-relaunch | Kompletter Neuaufbau einer bestehenden Website |

Die Handwerker-Seite behandelt Kundengewinnung, Einsatzgebiet, Leistungen, Referenzen (Mager und Hofmann), Mitarbeitergewinnung, mobile Erreichbarkeit, Kontaktwege, Google-Unternehmensprofil und lokale SEO bereits. Ergänzt wurde ein kurzer Absatz mit Verweisen auf das allgemeine Webdesign und auf Darmstadt, wenn das Einsatzgebiet dort liegt. Es wurde kein zusätzlicher SEO-Fließtext geschrieben.

## 4. Geänderte Dateien

- `src/components/ui/RelatedLinks.tsx` (neu)
- `src/components/ui/index.ts`
- `src/components/layout/SiteFooter.tsx`
- `src/components/services/ServiceLandingPage.tsx`
- `src/components/services/WebdesignPage.tsx`
- `src/components/services/HandwerkerPage.tsx`
- `src/components/services/LokaleSeoPage.tsx`
- `src/components/services/WebsiteOptimierungPage.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/leistungen/page.tsx`
- `src/data/services.ts`
- `src/data/webdesign.ts`
- `src/data/handwerker.ts`
- `src/data/lokale-seo.ts`
- `src/data/website-optimierung.ts`
- `src/data/site.ts`
- `src/data/ueber-mich.ts`
- `src/data/projects.ts`
- `docs/seo-optimierung.md`

## 5. und 6. Neue und geänderte interne Links

Globale Navigation (Footer, neu, auf jeder Seite):

| Ausgang | Ziel | Ankertext |
|---|---|---|
| Footer | /webdesign/darmstadt | Professionelles Webdesign in Darmstadt |
| Footer | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |

Kontextlinks:

| Ausgang | Ziel | Ankertext |
|---|---|---|
| / | /webdesign-handwerker | Webdesign für Handwerker |
| / | /webdesign/darmstadt | Professionelles Webdesign in Darmstadt |
| / | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| / | /lokale-seo | Lokale Sichtbarkeit bei Google |
| / FAQ | /lokale-seo | Lokale Suchmaschinenoptimierung |
| / FAQ | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| / FAQ | /website-relaunch | Website neu aufbauen |
| / FAQ | /webdesign-handwerker | Webdesign für Handwerker |
| /leistungen | /webdesign/darmstadt | professionelles Webdesign in Darmstadt |
| /leistungen | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| /leistungen | /webdesign-handwerker | Webdesign für Handwerker |
| /uber-mich | /webdesign | Webdesign für Unternehmen |
| /uber-mich | /webdesign-handwerker | Webdesign für Handwerker |
| /uber-mich | /webdesign/darmstadt | Professionelles Webdesign in Darmstadt |
| /uber-mich | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| /webdesign | /webdesign/darmstadt | Professionelles Webdesign in Darmstadt |
| /webdesign | /webdesign-handwerker | Websites für Handwerksbetriebe |
| /webdesign | /website-relaunch | Website neu aufbauen |
| /webdesign | /lokale-seo | Lokale Suchmaschinenoptimierung |
| /webdesign-handwerker | /webdesign | Webdesign für Unternehmen |
| /webdesign-handwerker | /webdesign/darmstadt | individuelle Websites für Unternehmen in Darmstadt |
| /webdesign/darmstadt | /webdesign | Webdesign für Unternehmen |
| /webdesign/darmstadt | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| /webdesign/darmstadt | /webdesign-handwerker | Webdesign für Handwerker |
| /webdesign/darmstadt | /website-relaunch | Website neu aufbauen |
| /webdesign/darmstadt | /portfolio | Projekte aus der Praxis |
| /seo-darmstadt | /lokale-seo | lokale Suchmaschinenoptimierung |
| /seo-darmstadt | /webdesign/darmstadt | Website erstellen lassen in Darmstadt |
| /seo-darmstadt | /leistungen/google-unternehmensprofil | Google Unternehmensprofil |
| /seo-darmstadt | /website-optimierung | Bestehende Website verbessern |
| /seo-darmstadt | /webdesign | Webdesign für Unternehmen |
| /lokale-seo | /webdesign/darmstadt | Webdesign für Darmstädter Unternehmen |
| /lokale-seo | /webdesign/darmstadt | Darmstadt |
| /lokale-seo | /webdesign-handwerker | Webdesign für Handwerker |
| /lokale-seo | /seo-darmstadt | Suchmaschinenoptimierung in Darmstadt |
| /lokale-seo | /leistungen/google-unternehmensprofil | Google Unternehmensprofil |
| /lokale-seo | /website-optimierung | Bestehende Website verbessern |
| /lokale-seo | /webdesign-handwerker | Websites für Handwerksbetriebe |
| /website-relaunch | /webdesign | Webdesign für Unternehmen |
| /website-relaunch | /webdesign/darmstadt | Professionelles Webdesign in Darmstadt |
| /website-relaunch | /lokale-seo | Lokale Sichtbarkeit bei Google |
| /leistungen/google-unternehmensprofil | /lokale-seo | Lokale SEO |
| /leistungen/google-unternehmensprofil | /lokale-seo | lokalen Suchmaschinenoptimierung |
| /leistungen/google-unternehmensprofil | /seo-darmstadt | SEO-Betreuung in Darmstadt |
| /leistungen/google-unternehmensprofil | /webdesign | Webdesign für Unternehmen |
| /leistungen/google-unternehmensprofil | /webdesign-handwerker | Websites für Handwerksbetriebe |
| /website-optimierung | /lokale-seo | Lokale Suchmaschinenoptimierung |
| /website-optimierung | /seo-darmstadt | SEO-Betreuung in Darmstadt |
| /website-optimierung | /webdesign-handwerker | Websites für Handwerksbetriebe |

Bestehende Links, die bleiben: Handwerker-Seite zu Relaunch, Website-Optimierung, lokaler SEO, Google-Unternehmensprofil, Betreuung und den Projekten Mager und Hofmann. Relaunch-Seite zum Handwerker-Angebot. Portfolio-Einleitung zu Webdesign, Relaunch und Handwerker-Homepages. Heinerfilm weiterhin nach `/webdesign/darmstadt`.

Korrigierte Referenzlinks:

| Projekt | Beleg | Änderung |
|---|---|---|
| Elektrotechnik Mager, Groß-Gerau | Handwerk, Relaunch, SEO-Grundlagen | „SEO Darmstadt“ ersetzt durch „Lokale Suchmaschinenoptimierung“ → `/lokale-seo` |
| Baudienstleistungen Hofmann, Rhein-Main | Handwerk, Webdesign | „Webdesign Darmstadt“ ersetzt durch „Webdesign für Unternehmen“ → `/webdesign` |
| HE Immologis, Weinheim | Immobilien, Relaunch | „Webdesign Darmstadt“ ersetzt durch „Webdesign für Unternehmen“. Eine Makler-Landingpage existiert nicht. |
| Heinerfilm, Darmstadt | Standort Darmstadt, Relaunch | Anker „Webdesign für Darmstädter Unternehmen“ |
| 1klang Massage, Rhein-Main | Webdesign, Seite ist verborgen | Link auf `/webdesign` statt Darmstadt |
| Tierhotel Rhein-Main | Relaunch, Region Rhein-Main | Link auf `/webdesign` statt Darmstadt |

Auf der Über-mich-Seite verweist der Absatz am Qualitätsblock jetzt auf Webdesign, Handwerker, Darmstadt und SEO Darmstadt. Betreuung und Portfolio bleiben über die Buttons weiter oben auf derselben Seite erreichbar.

## 7. Interne Links vor und nach der Umsetzung

Gezählt werden `href`-Vorkommen im Quellcode unter `src`, einmal pro Code-Stelle. Nicht mit der Anzahl der Seiten multipliziert. Die globale Navigation ist darin enthalten: ein Footer-Link zählt als eine Stelle, erscheint aber auf jeder Seite.

| Zielseite | Quell-Links vorher | Quell-Links nachher | Davon neu in der globalen Navigation |
|---|---:|---:|---|
| /webdesign-handwerker | 7 | 16 | 0 (war schon im Footer) |
| /webdesign/darmstadt | 6 | 11 | 1 (neuer Footer-Bereich) |
| /seo-darmstadt | 2 | 10 | 1 (neuer Footer-Bereich) |
| /leistungen/google-unternehmensprofil | 4 | 6 | 0 (war schon im Footer) |
| /lokale-seo | 7 | 14 | 0 (Mega-Menü und Footer bestanden) |
| /webdesign | 9 | 17 | 0 |
| /website-relaunch | 10 | 13 | 0 |
| /website-optimierung | 4 | 6 | 0 |

Der Rückgang einzelner Darmstadt-Links auf Referenzseiten ist in der Nettozahl schon enthalten. Die verbleibenden Darmstadt-Links sind Footer, Startseite, Leistungsseiten und Heinerfilm.

Im gerenderten HTML der Startseite (Footer plus Inhalt) liegen danach unter anderem drei Links auf `/webdesign-handwerker`, zwei auf `/webdesign/darmstadt` und drei auf `/seo-darmstadt`. Jede geprüfte Seite hat eine H1.

## 8. Titel und Meta-Descriptions

Das Titel-Template hängt `· 319Webdesign` an, außer der Titel ist als `absolute` gesetzt.

| Seite | Vorher | Nachher |
|---|---|---|
| / | Webdesign Darmstadt · 319Webdesign | 319Webdesign · Websites für regionale Unternehmen |
| Layout-Standardtitel | 319Webdesign · Webdesign Darmstadt | 319Webdesign · Websites für regionale Unternehmen |
| /leistungen | Leistungen · Webdesign, SEO & mehr in Darmstadt | Leistungen für Webdesign, SEO und Betreuung |
| /webdesign/darmstadt | Webdesign Darmstadt · Premium Websites für Betriebe | Webdesign Darmstadt \| Websites für Unternehmen |
| Beschreibung Darmstadt | Webdesign in Darmstadt für Handwerk und regionale Unternehmen. Individuell, schnell, SEO-stark — persönliche Betreuung statt Agentur-Anonymität. | Webdesign in Darmstadt für Unternehmen und Handwerk: individuelle Websites, klare Kontaktwege und persönliche Betreuung aus der Region. Unverbindlich sprechen. |
| /seo-darmstadt | SEO Darmstadt · Lokale Sichtbarkeit für Betriebe | SEO Darmstadt \| Suchmaschinenoptimierung |
| Beschreibung SEO Darmstadt | SEO in Darmstadt für Handwerk und regionale Unternehmen. Lokale Suchmaschinenoptimierung, die Anfragen bringt — persönlich und nachhaltig. | Suchmaschinenoptimierung in Darmstadt für regionale Unternehmen: Struktur, Inhalte und Google-Unternehmensprofil. Persönlich und ohne Ranking-Garantien. |
| /webdesign-handwerker | Webdesign für Handwerker \| 319Webdesign | Webdesign für Handwerker \| Professionelle Handwerker-Websites |
| Beschreibung Handwerker | Neue Website oder bestehende Handwerker-Homepage verbessern? Mit klaren Leistungsseiten, echten Projektbeispielen und einem einfachen Weg zur Anfrage. | Professionelle Websites für Handwerker und Handwerksbetriebe. Gewinne mehr Kundenanfragen und werde regional besser gefunden. Jetzt beraten lassen. |
| Google Unternehmensprofil | Google Unternehmensprofil optimieren · Darmstadt | Google Unternehmensprofil optimieren |
| Beschreibung Profil | Google Unternehmensprofil optimieren für mehr lokale Anfragen: Profil, Fotos, Kategorien, Bewertungen — klar und wirksam für Betriebe. | Google Unternehmensprofil einrichten und pflegen: Kategorien, Fotos, Leistungen und Bewertungen passend zur Website. Für regionale Betriebe, ohne Platz-Garantie. |

Canonical-Pfade sind unverändert und eindeutig.

## 9. Mögliche Keyword-Kannibalisierung

Eine Kannibalisierung lässt sich nur mit suchanfragenbezogenen Daten aus der Search Console bestätigen. Es wurden keine Redirects gesetzt.

Beobachtete Überschneidungen und die gesetzte Abgrenzung:

- Startseite und `/webdesign/darmstadt` teilten sich den Titel „Webdesign Darmstadt“. Die Startseite präsentiert jetzt das Unternehmen, die Ortsseite behält die lokale Suchintention. Die H1 der Startseite war bereits „Websites, die Vertrauen schaffen und Kunden gewinnen.“
- `/webdesign` erklärt die Leistung. `/webdesign/darmstadt` erklärt dasselbe Angebot für Darmstadt und verlinkt zurück.
- `/lokale-seo` erklärt die Leistung allgemein. `/seo-darmstadt` ist die regionale Seite und verlinkt auf die allgemeine Leistung.
- `/website-optimierung` bleibt die kleine, gezielte Verbesserung. `/website-relaunch` bleibt der Neuaufbau.
- `/webdesign-handwerker` bleibt die Branchenseite. Sie verlinkt das allgemeine Webdesign, ersetzt es nicht.
- Der Profil-Titel nennt Darmstadt nicht mehr, damit er nicht mit SEO Darmstadt um dieselbe regionale Formulierung konkurriert.

Offen bleibt die Auswertung, welche konkreten Suchanfragen heute noch auf mehreren URLs Impressionen erzeugen.

## 10. Technische Qualitätskontrolle

- `npx tsc --noEmit`: ohne Fehler.
- ESLint auf den geänderten Dateien: ohne Befund.
- `npm run build`: erfolgreich, 31 statische Seiten. Ein Test-Skript ist in `package.json` nicht vorhanden.
- Canonicals der geprüften Seiten zeigen auf `https://www.319webdesign.de` plus Pfad. Genau eine H1 pro geprüfter Seite.
- Sitemap enthält die priorisierten Leistungsseiten, Darmstadt, SEO Darmstadt und die öffentlichen Projekte. Der Blog ist `noindex` und nicht in der Sitemap. `/design-system` ist `noindex` und in `robots.txt` gesperrt. `/api/` ist gesperrt.
- Im HTML von `/lokale-seo` kommen die nicht vorhandenen Orts-URLs nicht mehr vor.
- Interne Links sind Next.js-`Link`-Elemente und damit crawlbar. Neue Ziele sind bestehende Routen.
- Breadcrumbs bleiben auf den Leistungs- und Projektseiten.
- Strukturierte Daten (Website, LocalBusiness, Breadcrumbs, FAQ) wurden nicht dupliziert. FAQ-Links stehen im HTML, nicht zusätzlich im FAQ-JSON-LD.
- Inhalte und Links sind im serverseitigen HTML vorhanden (Produktionsbuild, `next start`).
- Darstellung: Die regionale Sektion auf `/webdesign` sitzt im bestehenden Raster und bleibt auf schmaler Breite untereinander lesbar. Der Footer-Bereich „Webdesign in deiner Region“ stapelt die beiden Links auf dem Smartphone unter den bestehenden Spalten. Das Cookie-Banner überdeckt unten weiterhin einen Streifen; das Verhalten bestand vorher und wurde nicht angefasst.

## 11. Offene Empfehlungen

- Eigene Seiten für Pfungstadt, Trebur, Weiterstadt oder Griesheim nur anlegen, wenn jede Seite eigene, belegbare Inhalte hat. Trebur ist der Firmensitz, aber keine Leistungs-URL.
- Eine Seite für Immobilienmakler nur anlegen, wenn das Angebot so beschrieben werden kann, ohne HE Immologis (Weinheim) als Darmstädter Referenz auszugeben.
- In der Search Console nach 30 Tagen prüfen, ob die Startseite und `/webdesign/darmstadt` noch dieselben Suchanfragen teilen.
- Den Blog erst veröffentlichen, wenn echte Artikel existieren. Die Platzhalterseite bleibt `noindex`.
- Titel der Handwerker- und Darmstadt-Seiten nach den ersten Wochen auf die tatsächliche CTR hin nachschärfen, nicht vorher erneut umschreiben.

## 12. Kennzahlen zur Erfolgskontrolle

Vergleichsbasis: die drei Monate vor dieser Änderung. Dieselbe Search Console, gleiche Geräte und Länder, markierte URL.

Nach 30 Tagen:

- Impressionen, Klicks, CTR und durchschnittliche Position für `/webdesign-handwerker`, `/webdesign/darmstadt`, `/seo-darmstadt`, `/lokale-seo` und `/leistungen/google-unternehmensprofil`.
- Ob die Startseite noch für „Webdesign Darmstadt“ Impressionen sammelt.
- Indexierung der verlinkten URLs und Anstieg der internen Links im Linkbericht für die beiden Darmstadt-Seiten.

Nach 60 Tagen:

- Entwicklung der Klicks auf der Handwerker-Seite (Ausgang nahe Position 19).
- Ob `/seo-darmstadt` und `/lokale-seo` getrennte Suchanfragen tragen.
- Anfragen über das Kontaktformular mit Bezug zu Handwerk, Darmstadt oder SEO, soweit das Formular das hergibt.

Nach 90 Tagen:

- Klicks und CTR gegen die Drei-Monats-Basis.
- Position von `/lokale-seo` (Ausgang 63) und `/webdesign/darmstadt` (Ausgang 37).
- Entscheidung, ob eine weitere Ortsseite einen eigenen, belegbaren Inhalt rechtfertigt.
