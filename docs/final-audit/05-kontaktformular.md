# Phase 6.10 – Kontaktformular und Kontaktverknüpfungen

Stand: 30.12.2026  
Keine echte Kundenanfrage. Versand gegen isolierten SMTP-Mock auf `127.0.0.1:2525`.  
Rohdaten: `docs/final-audit/contact-api.json`, `docs/final-audit/contact-ui.json`, `docs/final-audit/smtp-mock-inbox.json`

## API

10 von 10 Fällen bestanden:

- fehlender Name → 400
- fehlende Nachricht → 400
- fehlerhafte E-Mail → 400
- ungültige Website → 400
- ungültiges Paket → 400
- ungültige Leistung wird ignoriert, Anfrage bleibt prüfbar
- Honeypot → 200 mit `ignored: true`, keine Mail
- nur Pflichtfelder → 200
- vollständige Anfrage mit Paket → 200
- Rate-Limit nach 5 Anfragen → 429

Ohne Mail-Konfiguration antwortet die API mit 503 und einer allgemeinen Besuchermeldung. Das ist lokal ohne SMTP der erwartete Zustand.

## UI

- genau eine H1
- Paketbanner Firmenwebsite sichtbar
- Paketauswahl entfernbar
- ungültige Query-Parameter führen nicht zum Absturz
- leeres Formular zeigt Pflichtfeldfehler
- fehlerhafte E-Mail sichtbar
- vollständige UI-Anfrage zeigt Erfolg
- Doppelklick erzeugt einen POST

Weitere Fälle wie optionale Telefonnummer, optionale Website, mehrere Leistungs-Chips und geänderte Leistungsauswahl sind über API und UI-Paketfluss abgedeckt. Ein simulierter Verbindungsfehler zeigt die vorhandene Fehlermeldung im Formularcode; ein echter Netzabbruch im Browser wurde nicht separat erzwungen.

## Mock-E-Mail

Die erzeugte Nachricht enthält Name, E-Mail, Telefon, Website, Nachricht, Leistung, Paket, Einstiegspreis und Herkunft.  
Reply-To ist die Absenderadresse des Formulars.  
Preis kommt serverseitig aus den Paketdaten, Beispiel Firmenwebsite `ab 1.340 €`.  
HTML wird escaped.

## Preise und Kontaktlinks

Zentrale Werte in `src/data/offers.ts`:

- Landingpage ab 890 €
- Firmenwebsite ab 1.340 €
- Business-Website auf Anfrage
- Betreuung Business 89 € / Monat
- Betreuung Premium 149 € / Monat

Weitere dokumentierte Einstiege: SEO Start ab 490 €, SEO Basis 99 € monatlich, Google-Profil 199 €, Leistungsseite ab 329 €.  
Kein 50-€-Betreuungspaket gefunden.  
Kontakt-URLs folgen `leistung`, `paket`, `quelle` aus Phase 6.4.2. Preise kommen nicht aus der URL.

## Konfiguration

Lokal gesetzt: Google Places Key und Place ID.  
Lokal fehlend: SMTP und Resend.  
`.env.example` nennt `SMTP_PASSWORD`, `SMTP_FROM`, `CONTACT_TO_EMAIL`.  
Technischer Absender und Empfänger kommen zur Laufzeit aus der Umgebung.

## Offener echter End-to-End-Test

Vor oder unmittelbar nach dem Deployment eine eigene Testanfrage senden und den Empfang im echten Postfach bestätigen. Dieser Schritt wurde bewusst nicht gegen echte Zugangsdaten ausgeführt.
