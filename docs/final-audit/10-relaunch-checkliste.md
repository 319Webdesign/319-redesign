# Relaunch- und Rollback-Checkliste

Stand: 30.12.2026  
Kein Deployment, kein Rollback, kein Commit in diesem Auftrag. Freigabe durch Maik.

Aktueller Live-Stand zum Prüfzeitpunkt: `https://www.319webdesign.de`, Vercel-Request-IDs u. a. `fra1::iad1::2pj7g-1798647516636-fff67c06029d`. Die konkrete Production-Deployment-ID vor dem nächsten Deploy im Vercel-Dashboard notieren.

## Vor dem Deployment

- [ ] Uncommitteten Arbeitsstand sichern
- [ ] Git-Status prüfen, keine Secrets committen
- [ ] Next.js- und Nodemailer-Advisories gesondert prüfen und entscheiden
- [ ] Vercel Environment Variables laut `09-vercel-environment.md` prüfen
- [ ] `NEXT_PUBLIC_PIRSCH_CODE` entfernen, falls noch gesetzt
- [ ] Production-Build lokal bestätigen
- [ ] Domain www, Apex-Redirect und bestehende Pfad-Redirects kontrollieren
- [ ] Sitemap und robots.txt des Release-Kandidaten prüfen
- [ ] Kontaktformular mit eigener Testanfrage gegen die echte Mail-Konfiguration
- [ ] Consent und Tracking mit Produktions-IDs, ohne echte Ads-Conversion durch Fremdklicks
- [ ] Aktuelle funktionierende Deployment-ID notieren

## Direkt nach dem Deployment

- [ ] `https://www.319webdesign.de` öffnen
- [ ] HTTPS und HSTS prüfen
- [ ] Startseite, Leistungen, Webdesign, Lokale SEO, Kontakt, Portfolio, Ratgeber, Impressum, Datenschutz aufrufen
- [ ] `/lokale-seo` Title ohne doppelte Marke
- [ ] OG-Image und Twitter Card prüfen
- [ ] Alte URLs aus `03-url-mapping.md` stichprobenartig prüfen
- [ ] Canonicals auf www
- [ ] `/sitemap.xml` und `/robots.txt` abrufen
- [ ] Eigene Kontakt-Testanfrage senden und Empfang bestätigen
- [ ] Google-Bewertungen prüfen
- [ ] Cookie-Banner: ablehnen, akzeptieren, Einstellungen, Widerruf
- [ ] Google Tag Assistant
- [ ] GA4 DebugView
- [ ] Google-Ads-Conversions nur über die eigene Testanfrage kontrollieren
- [ ] Vercel-Logs auf echte Fehler prüfen

## Nach 24 Stunden

- [ ] Search Console
- [ ] Sitemap-Status
- [ ] Indexierungsfehler
- [ ] 404-Fehler
- [ ] Formularzustellung
- [ ] Performance / Core Web Vitals, sobald Felddaten da sind

## Nach 7 bis 14 Tagen

- [ ] Suchanfragen, Impressionen, Klicks vergleichen
- [ ] Indexierungsentwicklung
- [ ] Ads-Conversions
- [ ] Reale Fehler und Nutzerfeedback

## Rollback

Ein Rollback ist sinnvoll bei:

- Formular nimmt Anfragen an, Mails kommen nicht an
- Wichtige Seiten 404 oder Redirect-Schleifen
- Canonicals oder robots auf noindex in Production
- Tracking feuert vor Consent oder Conversions doppelt
- Deutliche Layout- oder Navigationsfehler auf der Live-Domain

Wiederherstellung: im Vercel-Dashboard das zuvor notierte funktionierende Production-Deployment erneut als Production setzen. Domain und Environment Variables dabei nicht ungeprüft ändern. Danach Startseite, Kontaktformular, Redirects, Sitemap und robots erneut prüfen.

Diesen Rollback in diesem Auftrag nicht ausführen.
