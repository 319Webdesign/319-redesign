# Phase 6.11 – Defensive Sicherheitsprüfung

Stand: 30.12.2026  
Keine offensiven Tests gegen öffentliche Systeme.  
`npm audit` ohne `fix --force`. Rohdaten: `docs/final-audit/npm-audit.json`

## Anwendung

- Keine Secrets im Client-Code gefunden.
- `.env.local` existiert lokal, ist gitignored, nicht im Diff.
- `.env.example` enthält nur Platzhalter.
- Kontaktformular: serverseitige Validierung, Längenlimits, Honeypot, Rate-Limit 5 / 15 Minuten.
- HTML der Benachrichtigung wird escaped.
- Besucher erhalten allgemeine Fehlertexte, keine Stacktraces.
- Versandfehler werden serverseitig ohne Formulardaten geloggt.
- Google-Reviews-Fehler loggen nur die Fehlermeldung.
- Keine `console.log`-Ausgaben in `src/`.

## Header lokal, Production-Build

| Header | Wert |
| --- | --- |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| X-Frame-Options | SAMEORIGIN |
| Permissions-Policy | camera=(), microphone=(), geolocation=(), payment=() |
| Content-Security-Policy | nicht gesetzt |
| Strict-Transport-Security | lokal nicht gesetzt, live `max-age=63072000` |
| X-Powered-By | durch `poweredByHeader: false` unterdrückt |

CSP wurde nicht blind ergänzt, weil Consent, gtag und Inline-Consent-Skript sonst ausfallen könnten.

## npm audit

18 Meldungen: 2 critical, 8 high, 8 moderate.

Direkt relevant:

- `next@16.3.0`, Severity critical. npm nennt als Fix `next@16.5.3`. Enthalten sind u. a. RCE-Hinweise zur Image Optimization mit AVIF und weitere App-Router-Themen. AVIF ist in `next.config.ts` aktiv. Upgrade nur nach gesonderter Prüfung, kein Force-Fix in diesem Auftrag.
- `nodemailer@9.0.5`, Severity high. Fix laut Audit ohne SemVer-Major-Flag `true`, der betroffene Bereich reicht bis einschließlich 10.1.3. Ebenfalls gesondert prüfen.
- `playwright` als Dev-Abhängigkeit, high, betrifft die lokale Browser-Installation, nicht die ausgelieferte Website.

Keine automatische Aktualisierung durchgeführt.

## Bewertung

Die App-Konfiguration ist für den bestehenden Funktionsumfang stimmig. Die bekannten Framework- und Mail-Advisories bleiben vor der Veröffentlichung zu prüfen. Das ist kein Nachweis einer vollständigen Penetration.
