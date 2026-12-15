# Monitoring: Content-SEO-Optimierung

Zweck: Die Wirkung der Content-Optimierung (siehe `docs/content-seo-geo-optimierung.md`) messen und sie von der vorherigen Linkoptimierung trennen.

## 1. Zwei Änderungen, getrennt messen

| | Linkoptimierung | Content-Optimierung |
|---|---|---|
| Commit | `7191daf` (gepusht am 15.12.2026) | noch nicht committet |
| Livegang | Datum des Deployments von `7191daf`: **____** | **____** (geplant) |
| Art | Interne Links, Footer-Block, Titel | Neue Inhalte, neue URLs, Ratgeber, JSON-LD |
| Doku | `docs/seo-optimierung.md` | `docs/content-seo-geo-optimierung.md` |

**Empfehlung:** Die Content-Optimierung frühestens 14 Tage nach dem Livegang der Linkoptimierung veröffentlichen. Sonst überlagern sich die Effekte im 14-Tage-Fenster. Ist das nicht möglich, beide Daten eintragen und Veränderungen vorrangig über **neue URLs** und **neue Suchanfragen** zuordnen. Diese können nur aus der Content-Optimierung stammen.

Zuordnung von Effekten:
- **Nur Content-Optimierung:** `/ratgeber`, die drei Artikel, `/immobilienmakler-webdesign` (vorher Redirect).
- **Beide Änderungen:** `/website-relaunch`, `/seo-darmstadt`, `/webdesign-handwerker`, `/leistungen/google-unternehmensprofil`. Hier vergleichst du Suchanfragen, die zu den neuen Abschnitten passen (zum Beispiel „wie lange dauert SEO“ oder „Relaunch SEO“), getrennt von Markenanfragen.
- **Nur Linkoptimierung:** alle Seiten, deren Inhalt nicht verändert wurde, etwa `/webdesign/darmstadt` und `/lokale-seo` (dort nur ein Ratgeber-Link ergänzt).

In der Search Console unter „Leistung“ für beide Livegänge jeweils eine Anmerkung setzen, bzw. die Daten in diesem Dokument festhalten.

## 2. Veröffentlichung

| Feld | Wert |
|---|---|
| Veröffentlichungsdatum | **____** (am selben Tag `publishedAt` der 3 Artikel und `LAST_MODIFIED` in `src/app/sitemap.ts` anpassen) |
| Commit | **____** |
| Sitemap in GSC neu eingereicht | ☐ |
| URL-Prüfung und Indexierung beantragt (neue URLs) | ☐ |

Google weist darauf hin, dass das Crawlen einige Tage bis mehrere Wochen dauern kann. Mehrfache Anträge beschleunigen nichts ([Google](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=de)).

## 3. Neue und geänderte URLs

| URL | Status | Primäre Suchintention | Typ |
|---|---|---|---|
| `/ratgeber` | neu | Informativ, Themenübersicht | Hub |
| `/ratgeber/wie-lange-dauert-seo` | neu | Informativ: Wie lange dauert SEO? | Ratgeber |
| `/ratgeber/website-relaunch-ohne-seo-verluste` | neu | Informativ, Anleitung: Relaunch ohne Rankingverlust | Ratgeber |
| `/ratgeber/was-braucht-eine-handwerker-website` | neu | Informativ, Checkliste: Inhalte einer Handwerker-Website | Ratgeber |
| `/immobilienmakler-webdesign` | neu (vorher 301 auf `/webdesign`) | Kommerziell: Webdesign für Makler | Leistung |
| `/website-relaunch` | stark erweitert, neuer Titel | Kommerziell: Relaunch-Agentur, Relaunch mit SEO | Leistung |
| `/seo-darmstadt` | stark erweitert | Kommerziell, lokal: SEO-Agentur Darmstadt | Leistung |
| `/webdesign-handwerker` | stark erweitert | Kommerziell: Homepage für Handwerker | Leistung |
| `/leistungen/google-unternehmensprofil` | stark erweitert | Kommerziell: GBP optimieren lassen | Leistung |
| `/blog` | entfernt, 308 auf `/ratgeber` | – | Redirect |
| `/lokale-seo`, `/webdesign` | kleiner Link-Zusatz | unverändert | Leistung |

## 4. Suchanfragen in der Search Console

Unter „Leistung > Suchergebnisse“ als Filter „Suchanfrage enthält“ verwenden:

| Gruppe | Filter | Ziel-URL |
|---|---|---|
| SEO-Dauer | `wie lange dauert seo`, `seo dauer`, `seo ergebnisse` | Ratgeber SEO-Dauer, `/seo-darmstadt` |
| SEO lokal | `seo darmstadt`, `seo agentur darmstadt`, `suchmaschinenoptimierung darmstadt` | `/seo-darmstadt` |
| Relaunch | `relaunch`, `website relaunch agentur`, `relaunch seo` | `/website-relaunch`, Ratgeber Relaunch |
| Handwerker | `handwerker website`, `homepage handwerker`, `webdesign handwerker` | `/webdesign-handwerker`, Ratgeber Handwerker |
| Makler | `immobilienmakler website`, `webdesign makler`, `makler homepage` | `/immobilienmakler-webdesign` |
| GBP | `google unternehmensprofil`, `google my business`, `google maps eintrag` | `/leistungen/google-unternehmensprofil` |
| Marke | `319webdesign`, `319 webdesign`, `maik schmidt webdesign` | Startseite (Kontrollgruppe) |

Zusätzlich unter „Seiten“ die URLs aus Abschnitt 3 einzeln filtern.

## 5. Ausgangswerte

Wenige Tage vor dem Livegang den Zeitraum „letzte 3 Monate“ exportieren und eintragen. Zum Vergleich den Zeitraum „letzte 12 Monate“ hinzuziehen.

Bekannte Signale aus dem 12-Monats-Export (Domainebene, nicht pro URL):

| Suchanfrage | Impressionen | Klicks | Ø Position |
|---|---|---|---|
| „Wie lange dauert SEO Darmstadt?“ | 41 | – | 73,95 |
| Anfragen zu Relaunch-Agenturen | – | – | ca. 5,5 |

Ausgangswerte pro URL (3 Monate vor dem Livegang):

| URL / Gruppe | Impressionen | Klicks | CTR | Ø Position | Indexiert |
|---|---|---|---|---|---|
| `/website-relaunch` | | | | | ☐ |
| `/seo-darmstadt` | | | | | ☐ |
| `/webdesign-handwerker` | | | | | ☐ |
| `/leistungen/google-unternehmensprofil` | | | | | ☐ |
| `/immobilienmakler-webdesign` (Redirect) | | | | | – |
| Gruppe SEO-Dauer | | | | | – |
| Gruppe Relaunch | | | | | – |
| Gruppe Makler | | | | | – |
| Marke (Kontrolle) | | | | | – |
| Kontaktanfragen pro Monat (Formular, Telefon, WhatsApp) | | | | | – |

## 6. Messplan

| Zeitpunkt | Was prüfen | Erwartung (keine Garantie) |
|---|---|---|
| **Tag 1–3** | 200-Status aller URLs aus Abschnitt 3; `/blog` liefert 308; Sitemap in GSC „Erfolgreich“; keine 404 im Crawling-Bericht | Technisch sauber |
| **Tag 14** | Indexierungsstatus der neuen URLs (URL-Prüfung); erste Impressionen für Ratgeber und Makler-Seite; Rich-Results-Test für Artikel (Breadcrumb, Artikel) | Neue URLs indexiert oder entdeckt, erste Impressionen möglich |
| **Tag 30** | Impressionen und Position je Gruppe gegenüber dem Ausgangswert; neue Suchanfragen, die vorher nicht auftauchten; CTR der Leistungsseiten mit neuem Titel (`/website-relaunch`) | Mehr unterschiedliche Suchanfragen, Positionen schwanken noch |
| **Tag 60** | Entwicklung der Positionen; Klicks auf Ratgeber; Klicks vom Ratgeber auf Leistungsseiten (falls Analytics freigegeben); Kannibalisierung: ranken Ratgeber und Leistungsseite für dieselbe Anfrage? | Positionen stabilisieren sich |
| **Tag 90** | Gesamtvergleich zu den Ausgangswerten; Anfragen pro Monat; Entscheidung über die nächsten Artikel aus dem Redaktionsplan | Bewertung, ob die Strategie fortgesetzt wird |

**Kannibalisierung prüfen:** In der GSC nach einer Suchanfrage filtern (zum Beispiel „relaunch seo“) und auf „Seiten“ wechseln. Wechseln sich zwei eigene URLs ab, die Rollenverteilung schärfen: Die Leistungsseite verweist kürzer auf den Ratgeber, der Ratgeber verweist deutlicher auf die Leistung.

**Bewertungsregeln:**
- Schwankungen in den ersten Wochen sind normal ([Google zum Websiteumzug](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=de)).
- Immer gleich lange Zeiträume vergleichen (28 Tage gegen 28 Tage), keine Feiertagszeiträume gegen normale Wochen. Die Veröffentlichung im Dezember fällt in die Feiertagszeit, daher zusätzlich mit dem Vorjahreszeitraum vergleichen.
- Die Durchschnittsposition bei wenigen Impressionen nicht überbewerten.
- Den Erfolg am Ende an Anfragen messen, nicht an Rankings allein.

## 7. Protokoll

| Datum | Zeitpunkt | Beobachtung | Maßnahme |
|---|---|---|---|
| | Tag 14 | | |
| | Tag 30 | | |
| | Tag 60 | | |
| | Tag 90 | | |
