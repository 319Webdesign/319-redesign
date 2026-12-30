# Datenschutz – Textvorschläge (Archiv Phase 6.6)

**Stand nach Bereinigung:** Die technisch bestätigten Inhalte sind in `src/data/legal.ts` (Datenschutz) und im Cookie-Banner umgesetzt. **Pirsch wurde entfernt** – Abschnitt 1 und Banner-Verweise auf Pirsch sind obsolet.

Die folgenden Entwürfe dienten der Vorbereitung und **ersetzen keine Rechtsberatung**. Für offene juristische Punkte siehe `docs/datenschutz-audit.md` Abschnitt 9.

---

## 1. Pirsch Analytics (fehlender Abschnitt)

**Empfohlener Ort:** Abschnitt 3 „Datenerfassung“, nach GA4/Ads oder als Unterpunkt „Webbstatistik“.

```text
### Pirsch Analytics (optional)

Wenn Sie im Cookie-Banner der Analyse zugestimmt haben, können wir zusätzlich den Dienst Pirsch Analytics (Pirsch Labs GmbH) einsetzen, um aggregierte Nutzungsstatistiken zu erfassen. Das Skript wird erst nach Ihrer Einwilligung geladen.

Verarbeitete Daten können u. a. sein: gekürzte oder pseudonymisierte IP-Adresse, aufgerufene Seiten, Verweildauer, Browsertyp, Betriebssystem, Bildschirmauflösung sowie technische Zugriffsparameter, soweit der Anbieter diese verarbeitet.

Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO, sofern Sie eingewilligt haben.

Weitere Informationen: [Datenschutzerklärung des Anbieters](https://pirsch.io/privacy) – Bitte Speicherfristen und Auftragsverarbeitung dort bzw. im Vertrag prüfen, bevor dieser Text live geht.
```

**Technischer Anlass:** `loadPirsch()` in `src/lib/analytics.ts` nach Consent; kein eigener DSE-Abschnitt bisher. Cookie-Banner erwähnt Pirsch nicht → parallel Banner-Text anpassen.

---

## 2. Google-Unternehmensprofil / Bewertungen

**Empfohlener Ort:** Neuer Unterpunkt in Abschnitt 3 oder eigener Kurzabschnitt „Google-Dienste (Inhalte)“.

```text
### Darstellung von Google-Bewertungen

Auf dieser Website können Kundenbewertungen aus dem Google-Unternehmensprofil angezeigt werden. Dazu ruft unser Server die Bewertungsdaten über die Google Places API ab. Dabei werden serverseitig u. a. Bewertungstexte, Bewertungssterne, Autorennamen und Zeitangaben verarbeitet und auf unserer Website ausgegeben. Profilbilder der Rezensenten können von Googles Servern (googleusercontent.com) in Ihrem Browser geladen werden.

Die Abfrage erfolgt ohne Ihre Einwilligung über das Analytics-Banner, soweit sie für die Darstellung des Inhalts erforderlich ist. [Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an vertrauensbildender Darstellung – bitte juristisch bestätigen.]

Sofern wir Bewertungstexte per Google Cloud Translation API ins Deutsche übersetzen, werden die Texte dafür serverseitig an Google übermittelt.

Anbieter: Google Ireland Limited / Google LLC. Informationen: [Google-Datenschutzhinweise](https://policies.google.com/privacy).
```

**Technischer Anlass:** `src/lib/google-reviews.ts`, Client-Avatare über `next/image`.

---

## 3. Hosting (Vercel)

**Empfohlener Ort:** Ergänzung bei „Server-Log-Dateien“.

```text
Unsere Website wird bei Vercel Inc. bzw. verbundenen Rechenzentren in der EU/USA gehostet. Der Hoster speichert Zugriffs- und Protokolldaten (Server-Logs), um den Betrieb und die Sicherheit der Website zu gewährleisten. Welche Daten verarbeitet werden und wie lange sie gespeichert werden, ergibt sich aus der Datenschutzerklärung und den Vereinbarungen mit dem Hoster – bitte nur nach vorliegendem Auftragsverarbeitungsvertrag formulieren.
```

---

## 4. Kontaktformular (Präzisierung Speicherort)

**Ergänzung zu Abschnitt 4** (bestehenden Text nicht vollständig ersetzen):

```text
Technisch werden Ihre Angaben nach dem Absenden per E-Mail an uns übermittelt und in unserem E-Mail-Postfach bearbeitet. Für das Kontaktformular betreiben wir keine separate Datenbank auf dieser Website.

Zusätzlich können wir technische Schutzmaßnahmen einsetzen (z. B. Begrenzung der Anzahl von Anfragen pro IP-Adresse über einen kurzzeitigen Speicher im Arbeitsspeicher des Servers). Diese Daten werden nicht mit dem Inhalt Ihrer Nachricht zusammengeführt.

Die Löschung der E-Mail-Korrespondenz erfolgt [Speicherfrist / Geschäftsprozess – ungeklärt, vom Betreiber festzulegen].
```

**Felder, die in der E-Mail landen, aber in der DSE nicht einzeln genannt sind:** Leistung/Paket, Herkunft (`quelle`), Kampagnen-Hinweis (`campaignDetail`), Auswahl mehrerer Leistungs-Chips, Angabe „bestehende Website“.

Optionaler Satz:

```text
Wenn Sie uns über einen Link mit Werbe-Parametern (z. B. utm_-Parameter oder gclid) erreichen, können diese Parameter in der Adresszeile Ihres Browsers sichtbar sein. Sie werden derzeit nicht automatisch an unser Kontaktformular übermittelt, es sei denn, wir erweitern das Formular entsprechend.
```

---

## 5. Externe Links (WhatsApp, soziale Netzwerke)

```text
### Links zu externen Diensten

Auf unserer Website finden sich Links zu Diensten Dritter, z. B. WhatsApp, Instagram und Facebook. Beim Anklicken verlassen Sie unsere Website. Für die Datenverarbeitung auf den Seiten der Anbieter sind deren Datenschutzhinweise maßgeblich.

Wenn Sie Analytics-Cookies akzeptiert haben, können wir Klicks auf Telefon-, E-Mail- und WhatsApp-Links statistisch erfassen (ohne Inhalt Ihrer Nachricht).
```

---

## 6. Cookie-Banner (kein DSE, aber konsistent halten)

Vorschlag Ergänzung im Banner (`CookieConsent.tsx`) – **nur nach Freigabe**:

```text
Wir verwenden optionale Analyse-Dienste (Google Analytics und ggf. Pirsch), um die Website zu verbessern und erfolgreiche Anfragen zu messen.
```

---

## 7. Impressum – keine Textvorschläge für USt-IdNr.

Im Repository liegen **keine** bestätigten Werte für Umsatzsteuer- oder Wirtschafts-Identifikationsnummer. Erst nach offiziellem Nachweis ergänzen – nicht in dieser Datei erfinden.

---

## 8. Checkliste vor Übernahme in `legal.ts`

- [ ] Rechtsgrundlagen und Empfänger mit Anwalt/Checker abgestimmt
- [ ] AV-Verträge (Vercel, Google, Pirsch, E-Mail-Provider) vorhanden
- [ ] Speicherfristen Postfach definiert
- [ ] Banner und DSE verwenden dieselben Dienstnamen
- [ ] Stand-Datum bewusst aktualisieren (nicht in 6.6 erfolgt)