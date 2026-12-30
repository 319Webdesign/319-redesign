# Content-SEO- und GEO-Optimierung 319Webdesign

Stand: 15.12.2026 · Status: umgesetzt, **nicht committet, nicht deployt** · Bearbeitung: Agent, Prüfung durch Maik Schmidt ausstehend

Dieser Bericht ergänzt `docs/seo-optimierung.md` (interne Verlinkung, Commit `7191daf`). Die dort umgesetzten Optimierungen (Komponente `RelatedLinks`, Footer-Block „Webdesign in deiner Region“, Themencluster, Titel) sind unverändert erhalten.

---

## 1. Zusammenfassung

- Vier bestehende Leistungsseiten wurden inhaltlich ausgebaut: Website-Relaunch, SEO Darmstadt, Webdesign für Handwerker und Google Unternehmensprofil.
- `/immobilienmakler-webdesign` ist wieder eine eigene Leistungsseite. Bisher leitete die URL per 301 auf `/webdesign` weiter, obwohl Google sie weiter mit Impressionen gezeigt hat. Die Seite stützt sich auf die echte Referenz HE Immologis.
- Neuer Bereich `/ratgeber` mit typisiertem Datenmodell, Übersichtsseite und Artikeltemplate. Der bisherige `/blog`-Platzhalter (noindex, nirgends verlinkt) wurde entfernt und leitet dauerhaft auf `/ratgeber` weiter.
- Drei vollständige Ratgeberartikel sind veröffentlicht, sieben weitere sind nur geplant (siehe Abschnitt 18).
- Strukturierte Daten nutzen jetzt konsistente `@id`s (Unternehmen, Person, Website), dazu kommen `Service` und `BlogPosting`.
- Die Sitemap enthält Ratgeber und Artikel. `lastModified` steht nur bei wesentlich überarbeiteten Seiten.
- Keine neuen Abhängigkeiten. Formulare, Tracking und Consent sind unverändert.

## 2. Ausgangslage und Search-Console-Signale

Aus dem GSC-Export (12 Monate) stammen unter anderem:

| Suchanfrage | Impressionen | Ø Position | Einordnung |
|---|---|---|---|
| „Wie lange dauert SEO Darmstadt?“ | 41 | 73,95 | Informative Frage, keine passende Seite vorhanden |
| Fragen zu Relaunch-Agenturen | – | ca. 5,5 | Kommerziell, gute Ausgangsposition |

**Wichtig:** Das sind Signale auf Domainebene. Sie belegen nicht, dass eine bestimmte URL für diese Anfrage rankt. Die Ausgangswerte pro URL werden vor dem Livegang in `docs/seo-content-monitoring.md` eingetragen.

## 3. Strategie: Leistungsseite und Ratgeber trennen

| Seitentyp | Suchintention | Inhalt | Beispiel |
|---|---|---|---|
| Leistungsseite | Kommerziell („Agentur“, „lassen“, „Darmstadt“) | Angebot, Ablauf, Referenzen, kurze Antwort, CTA | `/website-relaunch` |
| Ratgeber | Informativ („wie lange“, „was braucht“, „Checkliste“) | Ausführliche Erklärung, Quellen, Tabellen | `/ratgeber/website-relaunch-ohne-seo-verluste` |

Regeln gegen Kannibalisierung:
- Leistungsseiten beantworten Fragen kurz und verlinken für Details auf den Ratgeber.
- Ratgeber verlinken am Ende auf die passende Leistung. Sie wiederholen keine Angebotstexte.
- Ähnliche Themen sind bewusst unterschiedlich formuliert. Die SEO-Timeline auf `/seo-darmstadt` ist zum Beispiel kurz und angebotsbezogen, der Ratgeber erklärt die Phasen ausführlich. Kein Textabschnitt ist identisch übernommen.
- Keine neuen regionalen Seiten: Relaunch Darmstadt, GBP Frankfurt und Webdesign Crailsheim wurden **nicht** angelegt.

## 4. Website-Relaunch (`/website-relaunch`)

- **Neu: „SEO-bewusster Relaunch“** (`#seo-relaunch`) mit zweispaltigem Layout. Links steht die Erklärung, rechts eine vertikale Checkliste in drei Phasen: Analyse und Rankings, erfolgreiche Unterseiten, Backlinks, URL-Plan, 301-Weiterleitungen, Canonicals, Sitemap, Indexierung, Monitoring. Ein Hinweis stellt klar, dass es keine Garantie gibt, und verlinkt die Google-Quelle.
- **Neu: Relaunch-Prozess mit 7 Phasen**: Bestandsaufnahme, Strategie, Design, Entwicklung, SEO-Migration, QA/Livegang, Monitoring.
- **Neu: Regionale Sektion** „Raum Darmstadt“ mit Sitz Trebur und Links zu `/webdesign/darmstadt`, `/seo-darmstadt`, `/webdesign` und `/website-optimierung`.
- **FAQ von 3 auf 10 Fragen erweitert**, jeweils mit der Antwort im ersten Satz (Answer-First), teilweise mit Links.
- **CTA:** „Deine Website ist nicht mehr auf dem aktuellen Stand?“ mit dem Button „Website-Relaunch besprechen“.
- Der Benefit „SEO-sichere Migration“ heißt jetzt „SEO-bewusste Migration“. „Sicher“ wäre ein Versprechen, das sich nicht halten lässt.
- Der Ratgeber-Link steht im FAQ, im Hinweis und in den verwandten Links.

## 5. SEO Darmstadt (`/seo-darmstadt`)

- **Neu: Timeline „Wie lange dauert SEO?“** (`#seo-dauer`) mit 4 Phasen über 1–12 Monate und dem Kennzeichen „unverbindliche Richtwerte“. Jede Phase trennt, was getan wird und was realistisch zu erwarten ist.
- **Neu: „Individuelle SEO statt Standardrezepte“** mit sechs Einflussfaktoren.
- **Neu: „Woran erkennt man eine gute SEO-Agentur?“** mit 10 objektiven Kriterien, ohne Superlative wie „beste Agentur“. Dazu kommen Googles Fragenliste und der Hinweis, die Search Console anfangs nur mit Lesezugriff freizugeben.
- **Neu: „Wie misst man SEO-Erfolg?“** stellt Sichtbarkeit (Impressionen, Klicks, Position, CTR) und geschäftlichen Nutzen (Leistungsseiten, Anfragen, lokale Auffindbarkeit, Conversions) gegenüber.
- **FAQ von 3 auf 10 Fragen erweitert.**
- Der allgemeine Webprojekt-Ablauf (Design, Entwicklung, Launch) ist hier ausgeblendet (`hideProcess`), weil er zu SEO nicht passt.
- Links gehen zu `/lokale-seo`, `/leistungen/google-unternehmensprofil`, `/website-optimierung`, `/website-relaunch`, `/webdesign/darmstadt` und zum SEO-Dauer-Ratgeber.
- Der Titel ist unverändert.

## 6. Webdesign für Handwerker (`/webdesign-handwerker`)

- **Neu: „Eine Handwerker-Website muss mehr können, als nur gut auszusehen.“** Links steht eine fixierte Überschrift, rechts eine nummerierte Liste mit sechs Aufgaben.
- **Neu: „Deine Website arbeitet für dich – auch wenn du auf der Baustelle bist.“** zeigt einen Tagesablauf als Zeitleiste und ist als „Beispielhafter Ablauf“ gekennzeichnet.
- **Neu: Mitarbeitergewinnung** mit Karrierebereich und Verweis auf den echten Karrierebereich bei Elektrotechnik Mager.
- **Referenzen erweitert:**
  - Mager: umgesetzte Leistungen und Funktionen der Website.
  - Hofmann: Branche, Region, Projektart, Laufzeit und Leistungen.
  - Alle Angaben stammen aus `src/data/projects.ts`, nichts ist ergänzt.
- **Ablauf von 4 auf 7 Schritte erweitert**: Erstgespräch, Analyse, Struktur/Inhalte, Design, Umsetzung, Test/Veröffentlichung, Übergabe/Betreuung.
- **FAQ von 8 auf 11 Fragen erweitert.**
- **Neu: verwandte Links** zum Ratgeber, zu Lokale SEO, GBP, Relaunch, SEO Darmstadt und dem Portfolio.
- Titel und Beschreibung sind unverändert.

## 7. Google Unternehmensprofil (`/leistungen/google-unternehmensprofil`)

- **Neu: „Was wird optimiert?“** listet 12 Felder auf. Daneben steht eine illustrative Profilansicht mit der Bildunterschrift „Beispielhafte Darstellung, kein echtes Unternehmensprofil“. Sie zeigt keine Bewertungszahl.
- **Neu: „Mehr lokale Sichtbarkeit bei Google Maps“** erklärt Relevanz, Entfernung und Bekanntheit nach der Google-Hilfe 7091, ohne Garantie.
- **Neu: regionale Betreuung im Rhein-Main-Gebiet.** Sitz Trebur; Darmstadt, Kreis Groß-Gerau und Rhein-Main. **Frankfurt wird nicht genannt** und hat keine eigene Seite.
- Der Ablauf ist jetzt GBP-spezifisch in 4 Schritten, statt des allgemeinen Webprojekt-Ablaufs.
- **FAQ von 3 auf 9 Fragen erweitert.**
- Links gehen zu `/lokale-seo`, `/seo-darmstadt`, `/website-optimierung` und `/webdesign-handwerker`.

## 8. Webdesign für Immobilienmakler (`/immobilienmakler-webdesign`, neu)

- Der Redirect `/immobilienmakler-webdesign → /webdesign` wurde aus `next.config.ts` entfernt.
- Die Seite basiert auf `ServiceLandingPage` und dem Eintrag `immobilienmakler-webdesign` in `src/data/services.ts`.
- **Funktionen getrennt nach Standard, Optional und Technisch zu prüfen.** Die Anbindung an die Maklersoftware ist ausdrücklich unter „zu prüfen“ eingeordnet.
- **„Verkäufer und Eigentümer erreichen“** stellt Kaufinteressenten und Eigentümer als zwei Zielgruppen gegenüber.
- **Echte Referenz HE Immologis** mit Bild, Fakten, Projektlink und Live-Link (`#referenz-immobilien`).
- FAQ mit 7 Fragen.
- Links gehen zu `/webdesign`, `/website-relaunch`, `/lokale-seo` und `/website-optimierung`.
- Die Seite erscheint in der Leistungsübersicht (Icon `Building2`), im Footer unter „Leistungen“, auf `/webdesign` (Zielgruppen-Hinweis) und auf `/portfolio/he-immologis` (relatedServices).

## 9. Ratgeber-Infrastruktur

| Datei | Zweck |
|---|---|
| `src/data/ratgeber/types.ts` | Datenmodell (`RatgeberArticle`, Blöcke, Kategorien) |
| `src/data/ratgeber/index.ts` | Kategorien, `getPublishedArticles`, Lesezeit, Datumsformat |
| `src/data/ratgeber/artikel/*.ts` | Ein Artikel pro Datei |
| `src/components/ratgeber/*` | Übersicht, Artikeltemplate, Block-Renderer |
| `src/app/ratgeber/page.tsx`, `[slug]/page.tsx` | Routen (statisch, `dynamicParams = false`) |
| `src/components/ui/RichText.tsx` | `[Text](/pfad)` und `**fett**` in Fließtexten |

**Felder pro Artikel:**
- title (H1), slug, description, category
- publishedAt, updatedAt, author, optionales image
- seoTitle, metaDescription, optionales canonical
- intro, shortAnswer, keyTakeaways, sections (Inhaltsverzeichnis)
- faq, sources, relatedServices, relatedArticles, cta, status

**Entwürfe:** Mit `status: "draft"` erscheint ein Artikel nicht in `getPublishedArticles()`. Er wird damit weder gerendert (404) noch verlinkt und taucht nicht in der Sitemap auf.

**Blocktypen:** Absatz, Zwischenüberschrift, Liste, Checkliste, Tabelle, Hinweis (info/tip/warning), Timeline, Beispiel.

**Übersicht `/ratgeber`:**
- Hero mit Eyebrow und H1 nach Vorgabe.
- Hervorgehobener Artikel mit „Das Wichtigste in Kürze“.
- Themen-Chips, nur für Kategorien mit Artikeln (aktuell SEO, Website-Relaunch, Webdesign).
- Artikelliste nach Thema gruppiert, als redaktionelle Liste statt Kartenraster.
- CTA nach Vorgabe.

**Artikeltemplate:**
- Breadcrumb, Kategorie, H1, Intro.
- Autor mit Foto und Link auf `/uber-mich`, Datum, Aktualisierungsdatum (wenn abweichend), Lesezeit.
- Box „Die kurze Antwort“, dann „Das Wichtigste in Kürze“.
- Inhaltsverzeichnis: auf dem Desktop seitlich und fixiert, mobil als `<details>` ohne JavaScript.
- Abschnitte, FAQ, Quellen, Autorenzeile, passende Leistungen, weitere Ratgeber, CTA.

**Navigation:** „Ratgeber“ steht im Header (vor Kontakt) und im Footer unter „Unternehmen“. Die regionalen Footer-Links sind unverändert.

## 10. Veröffentlichte Artikel

| URL | Thema | Abschnitte |
|---|---|---|
| `/ratgeber/wie-lange-dauert-seo` | Dauer von SEO, Zeitrahmen für erste Ergebnisse | 12 (Kurzantwort + 11) |
| `/ratgeber/website-relaunch-ohne-seo-verluste` | Relaunch ohne Verlust der Sichtbarkeit, mit Checkliste | 14 (Kurzantwort + 13) |
| `/ratgeber/was-braucht-eine-handwerker-website` | Checkliste für Handwerker-Websites | 15 (Kurzantwort + 14) |

Die Lesezeit wird automatisch aus der Wortzahl berechnet (200 Wörter pro Minute, `getReadingTime`).

Inhalte der Artikel:
- **SEO-Dauer:** unterscheidet Crawling, Indexierung, Rankings, Impressionen, Klicks und Anfragen in einer Tabelle, mit Timeline.
- **Relaunch:** enthält eine ausführliche Checkliste und sagt klar, dass Verluste trotz Planung nicht ausgeschlossen sind.
- **Handwerker:** bringt Beispiele für Elektriker, GaLaBau, Bau, Maler und SHK sowie die echten Referenzen Mager und Hofmann.

Die SEO-Titel werden mit `title.absolute` ausgegeben, also ohne Markenzusatz, damit Google sie nicht abschneidet.

Alle Google-Aussagen sind mit deutschsprachigen Google-Quellen belegt, die am 15.12.2026 abgerufen wurden:
- SEO-Startleitfaden
- „Brauchst du einen SEO?“
- Websiteumzug mit URL-Änderungen
- Weiterleitungen
- Erneutes Crawlen
- Leistungsbericht der Search Console
- Google-Unternehmensprofil-Hilfe 7091

## 11. Interne Verlinkung (neu hinzugekommen)

| Von | Nach |
|---|---|
| `/website-relaunch` | Relaunch-Ratgeber, `/webdesign/darmstadt`, `/seo-darmstadt`, `/webdesign`, `/website-optimierung`, `/portfolio`, `/betreuung`, `/webdesign-handwerker`, `/lokale-seo` |
| `/seo-darmstadt` | SEO-Dauer-Ratgeber, `/lokale-seo`, GBP, `/website-optimierung`, `/website-relaunch`, `/webdesign/darmstadt` |
| `/webdesign-handwerker` | Handwerker-Ratgeber, `/lokale-seo`, GBP, `/website-relaunch`, `/seo-darmstadt`, `/portfolio` |
| GBP | `/lokale-seo`, `/seo-darmstadt`, `/website-optimierung`, `/webdesign-handwerker` |
| `/immobilienmakler-webdesign` | `/webdesign`, `/website-relaunch`, `/lokale-seo`, `/website-optimierung`, GBP, `/portfolio/he-immologis` |
| `/lokale-seo` | SEO-Dauer-Ratgeber (Sektion „SEO ist kein Sprint“) |
| `/webdesign` | `/webdesign-handwerker`, `/immobilienmakler-webdesign` (Zielgruppen) |
| `/portfolio/he-immologis` | `/immobilienmakler-webdesign` |
| Ratgeber (alle) | jeweils 4 Leistungsseiten und 2 weitere Ratgeber |
| Header/Footer | `/ratgeber`, Footer zusätzlich `/immobilienmakler-webdesign` |

Alle Links sind normale `<a href>`-Links im Server-HTML und damit crawlbar. FAQ-Antworten liegen per `hidden` ebenfalls im HTML.

## 12. Metadaten und Titel

| Seite | Vorher | Nachher | Grund |
|---|---|---|---|
| `/website-relaunch` | Website Relaunch · Von veraltet zu anfrageorientiert | Website-Relaunch mit SEO-Migration · 319Webdesign | Der Titel nennt jetzt Hauptbegriff und Alleinstellung (SEO-Migration). Der alte Titel enthielt kein Suchwort außer „Website Relaunch“ |
| `/website-relaunch` (Description) | Relaunch für Handwerk … | Relaunch im Raum Darmstadt … SEO-Migration … Trebur | Regionaler Bezug, passend zu den GSC-Relaunch-Anfragen |
| `/immobilienmakler-webdesign` | (Redirect) | Webdesign für Immobilienmakler · 319Webdesign | Neue Seite |
| `/ratgeber` | – | Ratgeber: Webdesign, SEO und lokale Sichtbarkeit · 319Webdesign | Neue Seite |
| SEO Darmstadt, Handwerker, GBP | – | **unverändert** | Kein Anlass für eine Änderung |

- Open Graph ist auf allen Seiten gesetzt. Artikel nutzen `og:type=article` mit `publishedTime`, `modifiedTime` und `authors`.
- Twitter-Card-Daten erzeugt Next.js automatisch aus den Open-Graph-Daten (`summary`). Das ist im Code von `resolve-metadata.js` geprüft und im HTML bestätigt.
- Jede Seite hat genau eine H1 und ein Canonical auf `https://www.319webdesign.de/...`.

## 13. Strukturierte Daten

| Typ | `@id` / Verknüpfung | Wo |
|---|---|---|
| LocalBusiness + ProfessionalService | `https://www.319webdesign.de/#business`, `founder → Person` | global |
| WebSite | `https://www.319webdesign.de/#website`, `publisher → #business` | global |
| Person (Maik Schmidt) | `https://www.319webdesign.de/uber-mich#maik-schmidt`, `worksFor → #business` | `/uber-mich` |
| Service | `provider → #business`, gleiche `areaServed` | alle Leistungsseiten inkl. Handwerker |
| BlogPosting | `author → Person`, `publisher → #business`, `isPartOf → #website` | Ratgeberartikel |
| BreadcrumbList | – | alle Unterseiten |
| FAQPage | – | Seiten mit FAQ |

- `areaServed` ist vereinheitlicht: Darmstadt, Trebur, Pfungstadt, Kreis Groß-Gerau, Südhessen, Rhein-Main-Gebiet.
- Es gibt keine Bewertungen oder Ratings im Markup.
- **FAQ-Rich-Results sind nicht zu erwarten.** Google zeigt sie seit August 2023 nur noch für bekannte Behörden- und Gesundheitswebsites ([Google Search Central Blog](https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=de)). Das FAQ-Markup bleibt trotzdem als maschinenlesbare Struktur sinnvoll.

## 14. Sitemap, Robots und Crawlbarkeit

- **Sitemap:** 28 URLs, darunter `/ratgeber` und die 3 Artikel. `/immobilienmakler-webdesign` kommt automatisch über `serviceLandings` hinzu.
- **`lastModified`:**
  - nur für die 5 überarbeiteten Leistungsseiten (`2026-12-15`)
  - für `/ratgeber` (Datum des neuesten Artikels)
  - für die Artikel (`updatedAt ?? publishedAt`)
  - Alle anderen Seiten haben bewusst kein Datum, statt pauschal das Build-Datum.
- **Redirects:**
  - `/blog → /ratgeber` (308, dauerhaft)
  - `/immobilienmakler-webdesign` liefert jetzt 200
  - nicht veröffentlichte Artikel-Slugs liefern 404
- **robots.txt (Produktion):** `Allow: /`, `Disallow: /api/` und `/design-system`, Sitemap verlinkt. Auf Preview und lokal gilt `Disallow: /` und zusätzlich `X-Robots-Tag: noindex` über `src/proxy.ts`.
- **Bot-Regeln:**
  - Weder robots.txt noch `src/proxy.ts` sperren KI- oder Such-Crawler (zum Beispiel Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended). Alle fallen unter `User-agent: *`.
  - Daran wurde nichts geändert.
  - **Prüfen:** Im Vercel-Dashboard nachsehen, ob Firewall, „Bot Protection“ oder AI-Bot-Blocking aktiv sind. Diese Einstellungen liegen außerhalb des Codes.
- **Rendering:** Alle neuen Seiten werden statisch vorgerendert (SSG). Inhalte und Links stehen im HTML, auch Inhalte in Reveal-Animationen.

## 15. GEO und Answer-First

Die Inhalte sind so aufgebaut, dass Suchmaschinen und KI-Antwortsysteme sie korrekt zitieren können, ohne manipulative Tricks:
- **Antwort zuerst:** Jede FAQ-Antwort beginnt mit der direkten Antwort, jeder Artikel mit „Die kurze Antwort“.
- **Klare Entitäten:** 319Webdesign, Maik Schmidt und Sitz Trebur sind überall identisch und über JSON-LD-`@id`s verknüpft.
- **Belegte Aussagen:** Google-Aussagen sind verlinkt, Zeitangaben als Richtwerte gekennzeichnet, Beispiele als Beispiele markiert.
- **Strukturierte Inhalte:** Tabellen, Listen und Checklisten in semantischem HTML (`table`, `th scope`, `ol`/`ul`).
- **Autorenschaft:** Autor, Datum und Quellen sind sichtbar.
- Google schreibt in der Dokumentation zu KI-Funktionen, dass kein spezielles Markup nötig ist. Entscheidend sind hilfreiche, aktuelle Inhalte.

## 16. QA-Ergebnisse

| Prüfung | Ergebnis |
|---|---|
| `npx tsc --noEmit` | ✅ fehlerfrei |
| ESLint auf allen geänderten und neuen Dateien | ✅ fehlerfrei |
| ESLint auf ganz `src` | ⚠️ 3 bestehende Fehler (`react-hooks/set-state-in-effect`) in `Analytics.tsx`, `LeistungenMegaMenu.tsx` und `SiteHeader.tsx`. Diese Dateien wurden nicht verändert, die Fehler bestanden schon vorher |
| `npm run build` | ✅ 35 Seiten, Ratgeber und Artikel als SSG |
| Tests | Im Projekt ist kein Test-Setup vorhanden |
| HTTP-Status (13 Seiten, `next start`) | ✅ alle 200 |
| Interne Links auf geprüften Seiten (27 eindeutig) | ✅ alle 200 |
| H1 pro Seite | ✅ genau 1 |
| Canonical, OG, Twitter | ✅ auf allen geprüften Seiten |
| JSON-LD | ✅ alle Blöcke parsebar, Typen wie in Abschnitt 13 |
| Doppelte HTML-IDs | ✅ keine |
| Mobil 390 px | ✅ kein horizontaler Überlauf auf allen neuen und geänderten Seiten. Tabellen scrollen innerhalb ihres Containers |
| Desktop | ✅ visuell geprüft (Relaunch-Sektion, Artikel, Makler-Funktionen) |
| Barrierefreiheit | Breadcrumb mit `aria-label`, Inhaltsverzeichnis als `nav`, Abschnitte mit `aria-labelledby`, Tabellen mit `caption` und `scope`, dekorative Icons mit `aria-hidden`, `prefers-reduced-motion` über die bestehende `Reveal`-Logik |
| Ladezeit | Keine neuen Abhängigkeiten, kein neues Client-JavaScript außer bestehenden Komponenten (`Reveal`, `FaqAccordion`). Bilder über `next/image`, alle neuen Seiten statisch |

Noch offen nach dem Deployment: Lighthouse und PageSpeed auf der Preview-URL, Rich-Results-Test für die drei Artikel.

## 17. Redaktionelle Prüfung: Das muss Maik Schmidt bestätigen

**Preise und Kosten**
- [ ] Relaunch, SEO und GBP sind ohne Preis formuliert („transparentes Angebot nach dem Erstgespräch“). Stimmt das so?
- [ ] Unverändert übernommen: Wartung Business ab 89 €/Monat (45 Min.) / Premium ab 149 €/Monat (90 Min.), Optimierung „ab 229 €“, Festpreisangebot bei Handwerker-Websites.

**Leistungsversprechen**
- [ ] Relaunch: „In den Wochen nach dem Livegang behalte ich Fehlerseiten, Indexierung und Search Console im Blick.“ Ist dieses Monitoring Teil jedes Relaunch-Angebots?
- [ ] Relaunch-FAQ: „… zeigt umgesetzte Relaunches im Portfolio“. Mager und Tierhotel sind als Relaunch geführt, die anderen Projekte als Neuaufbau. Passt das?
- [ ] Relaunch: „Die neue Website entsteht in einer separaten Testumgebung, die alte bleibt online.“ Ist das immer so?
- [ ] Relaunch: Analyse der Search Console und Prüfung der Backlinks (über den Links-Bericht der Search Console). Wird das tatsächlich gemacht?
- [ ] SEO Darmstadt: „einmalige Optimierung oder laufende Betreuung“. Gibt es beide Modelle?
- [ ] GBP: Grundsetup „meist innerhalb weniger Tage“ und Ablauf in 4 Schritten.
- [ ] Handwerker: Analyse von Wettbewerbern und Suchbegriffen im neuen Schritt „Analyse“.
- [ ] Makler: „Bei onOffice habe ich das bereits umgesetzt, andere Systeme prüfe ich vor dem Angebot.“

**Regionen**
- [ ] Betreute Region „Darmstadt, Kreis Groß-Gerau, Rhein-Main-Gebiet“. Ist Rhein-Main in dieser Breite richtig?
- [ ] `areaServed` enthält weiterhin Pfungstadt. Soll das bleiben?
- [ ] Frankfurt wird bewusst nicht genannt. Falls Frankfurt tatsächlich betreut wird, kann es im GBP-Abschnitt ergänzt werden, aber ohne eigene Landingpage.

**Beispiele und Zahlen**
- [ ] SEO-Timelines (Seite und Ratgeber) sind als Richtwerte gekennzeichnet. Passen sie zur Erfahrung aus deinen Projekten?
- [ ] Handwerker-Tagesablauf (06:45 bis 17:30) ist als Beispiel gekennzeichnet.
- [ ] Musterprofil „Musterbetrieb Elektrotechnik“ auf der GBP-Seite ist als Beispiel gekennzeichnet.
- [ ] Fiktive Weiterleitungstabelle im Relaunch-Ratgeber ist als „fiktive Adressen“ gekennzeichnet.
- [ ] Handwerker-Ratgeber: „Für viele Betriebe sind das zwischen fünf und fünfzehn Seiten.“

**Referenzen**
- [ ] Mager: Karrierebereich mit Bewerbungsformular und getrennten Kontaktwegen (laut `projects.ts`).
- [ ] Hofmann: Region „Rhein-Main“, 4 Wochen, „Kompletter Neuaufbau“.
- [ ] HE Immologis: Freigabe für die prominente Nennung auf der Makler-Seite. Der Standort Weinheim wird korrekt genannt, die Referenz wird nicht als Darmstädter Projekt ausgegeben.

**Datum**
- [ ] `publishedAt` der Artikel und `LAST_MODIFIED` in `src/app/sitemap.ts` stehen auf `2026-12-15`. **Am Tag des tatsächlichen Livegangs anpassen.**

## 18. Redaktionsplan und nächste Schritte

Geplante Ratgeber (nur geplant, nicht angelegt):

| Slug | Kategorie | Primäre Intention | Ziel-Leistungsseite | Priorität |
|---|---|---|---|---|
| `wann-lohnt-sich-ein-website-relaunch` | Website-Relaunch | Informativ, Entscheidung | `/website-relaunch` | hoch (GSC-Relaunch-Signale) |
| `google-unternehmensprofil-optimieren` | Lokale Sichtbarkeit | Anleitung | `/leistungen/google-unternehmensprofil` | hoch |
| `was-braucht-eine-immobilienmakler-website` | Webdesign | Checkliste | `/immobilienmakler-webdesign` | hoch (stärkt neue Seite) |
| `seo-agentur-auswaehlen` | SEO | Vergleich, Kriterien | `/seo-darmstadt` | mittel |
| `was-ist-lokale-seo` | Lokale Sichtbarkeit | Definition | `/lokale-seo` | mittel |
| `was-kostet-eine-professionelle-website` | Webdesign | Kosten | `/webdesign` | mittel (Preisfreigabe nötig) |
| `was-ist-geo` | SEO | Definition | `/seo-darmstadt` | niedrig |

Vorgehen für neue Artikel:
1. Datei in `src/data/ratgeber/artikel/` anlegen, zuerst mit `status: "draft"`.
2. In `allArticles` in `src/data/ratgeber/index.ts` aufnehmen.
3. Nach der Freigabe `status: "published"` setzen, das Datum eintragen und den Artikel auf der Ziel-Leistungsseite verlinken.

Kategorien ohne Artikel (Lokale Sichtbarkeit, Digitalisierung) werden automatisch ausgeblendet.

Nächste Schritte:
1. Punkte aus Abschnitt 17 prüfen und Texte bei Bedarf anpassen.
2. Ausgangswerte in `docs/seo-content-monitoring.md` eintragen (GSC-Export vor dem Livegang).
3. Commit und Preview-Deployment, dort Lighthouse und Rich-Results-Test ausführen.
4. Livegang, danach Sitemap in der Search Console neu einreichen und die neuen URLs per URL-Prüftool anmelden.
5. Messplan aus der Monitoring-Doku abarbeiten (14, 30, 60, 90 Tage).
