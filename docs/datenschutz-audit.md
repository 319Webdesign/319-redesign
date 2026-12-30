# Datenschutz-Audit – Abschlussbericht (Phase 6.6 Bereinigung)

**Stand:** 30. Dezember 2025  
**Basis:** Technische Code-Prüfung, Produktionsbuild, Browser-Tests (lokal, `next dev`)

---

## 1. Durchgeführte Maßnahmen

| Bereich | Ergebnis |
| --- | --- |
| **E-Mail vereinheitlicht** | `maik.schmidt@319webdesign.de` zentral in `siteConfig.email`; Impressum, DSE, Footer, JSON-LD, `offers.inquiryEmail` daran angebunden. SMTP/Resend-Env **nicht** geändert. |
| **Pirsch entfernt** | Keine Referenzen mehr in `src/`; `NEXT_PUBLIC_PIRSCH_CODE` aus `.env.example` entfernt. **Manuell in Vercel löschen**, falls noch gesetzt. |
| **Datenschutzerklärung** | An tatsächliche Technik angeglichen (Vercel, Consent v2, getrennte Kategorien, GA4/Ads, Google-Bewertungen, Kontaktformular per E-Mail, WhatsApp/Social, URL-Parameter). Stand: Dezember 2025. |
| **Cookie-Banner** | Neues UI (weiß, abgerundet, drei Aktionen, Kategorien Statistik/Marketing), Local Storage `319-consent` Version 2. |
| **Consent Mode v2** | Granular: `analytics_storage` ↔ Statistik, `ad_*` ↔ Marketing. |
| **Build** | `npm run build` erfolgreich. |
| **ESLint (geänderte Dateien)** | Keine neuen Fehler in `consent.ts`, `analytics.ts`, `Analytics.tsx`, `legal.ts`, `site.ts`. |

---

## 2. E-Mail (öffentlich)

| Ort | Adresse |
| --- | --- |
| `src/data/site.ts` | `maik.schmidt@319webdesign.de` |
| Impressum / DSE | über `legalContact.email` → `siteConfig` |
| JSON-LD | `legalContact.email` |
| Footer / Kontakt / Mailto | `siteConfig.email` bzw. `inquiryEmail` |

Versand (`SMTP_FROM`, `CONTACT_TO_EMAIL`, `replyTo` des Nutzers) bleibt unverändert in der Umgebungskonfiguration.

---

## 3. Pirsch – Entfernung

- Code: `loadPirsch`, `PIRSCH_SCRIPT_ID`, `ANALYTICS.pirschCode` entfernt.
- Dokumentation: `TRACKING.md` angepasst; Hinweis auf manuelles Entfernen in Vercel.
- `docs/datenschutz-textvorschlaege.md`: Pirsch-Abschnitte sind **historisch** (Phase 6.6 vor Bereinigung).

**Vercel:** Variable `NEXT_PUBLIC_PIRSCH_CODE` in Production/Preview/Development manuell entfernen.

---

## 4. Cookie- und Tracking-Tests (Browser, lokal)

**Umgebung:** `http://localhost:3000`, Consent-Key gelöscht, Dev-Server ohne `NEXT_PUBLIC_GA_DEBUG` / ohne `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` (nur Google Places-Keys).

### 4.1 Erstbesuch (vor Entscheidung)

| Prüfpunkt | Ergebnis |
| --- | --- |
| Banner | Sichtbar mit „Ihre Privatsphäre ist mir wichtig“, Alle akzeptieren / Alle ablehnen / Einstellungen |
| `localStorage` | leer |
| `gtag.js` | nicht geladen |
| `dataLayer` | nur `consent default` (alle vier Signale **denied**) |
| Netzwerk Google Tag | keine Requests zu `googletagmanager.com/gtag/js` |
| Pirsch | keine Requests |
| Google-Bewertungsbilder | weiterhin `lh3.googleusercontent.com` über `next/image` (unabhängig vom Analytics-Banner) |

### 4.2 Alle ablehnen

| Prüfpunkt | Ergebnis |
| --- | --- |
| `319-consent` | `{"version":2,"statistics":false,"marketing":false}` |
| `gtag.js` | nicht geladen |
| Consent Mode | bleibt **denied** |

### 4.3 Alle akzeptieren / Nur Statistik / Nur Marketing / Widerruf

| Szenario | Erwartetes Verhalten (Code) | Netzwerk mit GA-Debug |
| --- | --- | --- |
| Alle akzeptieren | Beide Kategorien true; `consent update` granted für alle vier Signale; gtag laden | **Nicht lokal verifiziert** (fehlende GA-Env) |
| Nur Statistik | `analytics_storage` granted, `ad_*` denied; Pageviews/Klicks ja, Conversions nein | Wie oben |
| Nur Marketing | `analytics_storage` denied, `ad_*` granted; Conversions ja, Pageviews nein | Wie oben |
| Widerruf / Alle ablehnen | Signale denied, keine neuen Events | Consent-Storage verifiziert |
| Erneuter Besuch | Entscheidung aus Local Storage, kein Banner bis Footer „Cookie-Einstellungen“ | Footer öffnet Einstellungsdialog |

**Empfehlung vor Ads-Start:** Lokal `NEXT_PUBLIC_GA_MEASUREMENT_ID` (Test-Property) + `NEXT_PUBLIC_GA_DEBUG=true`, dann Netzwerk-Tab für alle Szenarien wiederholen (siehe `TRACKING.md`).

---

## 5. Google-Bewertungen und Profilbilder

| Schritt | Verarbeitung |
| --- | --- |
| Server | `getGoogleReviews()` → Google Places API (API-Key serverseitig), Cache `revalidate: 3600` |
| Antwort | Name, Text, Sterne, Zeit, optional `profile_photo_url` |
| Browser | Text aus HTML; Avatare über `next/image` → Request an **googleusercontent.com** (Drittanbieter-Verbindung, u. a. IP an Google) |
| Einwilligung | Kein Analytics-Banner erforderlich für Anzeige; DSE Abschnitt 5 dokumentiert |

**Datensparsame Alternative (nicht umgesetzt):** Profilbilder weglassen, nur Initialen/Name anzeigen – optisch schwächer, weniger Google-Requests. **Google-Nutzungsbedingungen** für öffentliche Bewertungsdarstellung vor Änderung prüfen. Aktuell: unveränderte Darstellung mit Fotos.

---

## 6. Dienste-Inventory (nach Bereinigung)

| Dienst | Status |
| --- | --- |
| Pirsch | **Entfernt** |
| GA4 + Consent Mode v2 | Aktiv nach Kategorie „Statistik“ (bzw. Tag-Ladung bei Statistik oder Marketing) |
| Google Ads Conversion | Nach Kategorie „Marketing“ |
| Vercel Hosting | DSE Abschnitt 3 |
| Google Places / Translation | DSE Abschnitt 5 |
| Geist (`next/font`) | Self-hosted, kein Fonts-CDN |

---

## 7. Kontaktformular (unverändert funktional)

- `POST /api/kontakt` → E-Mail (SMTP/Resend), keine DB.
- UTM/gclid: nur in URL (`buildContactUrl`), nicht im API-Body.
- DSE Abschnitt 6 beschreibt Felder, Honeypot, Rate-Limit, E-Mail-Weg.

---

## 8. Verbleibende technische Prüfpunkte

1. **GA-Debug-Retest** mit gesetzter Measurement-ID und allen Consent-Szenarien (Netzwerk, Cookies nach Widerruf).
2. **Vercel:** `NEXT_PUBLIC_PIRSCH_CODE` löschen.
3. **Widerruf:** Bereits geladene Google-Cookies werden im Code nicht automatisch gelöscht (typisches CMP-Thema; optional Phase 6.10).
4. **Produktion:** Einmalig Consent-Banner und Footer auf Live-Domain nach Deployment prüfen.

---

## 9. Rechtlich zu prüfen (nicht durch Technik belegt)

Diese Punkte sind in der DSE **bewusst allgemein** oder **ohne Speicherfristen** formuliert – juristische Freigabe empfohlen:

| Thema | Hinweis |
| --- | --- |
| Rechtsgrundlagen | Art. 6 DSGVO in GA-/Bewertungsabschnitten – Formulierungen anwaltlich prüfen |
| Vercel / Google AVV | Auftragsverarbeitung und Drittland nur mit Vertragsnachweis konkretisieren |
| Speicherfristen | E-Mail-Postfach, Server-Logs Vercel, GA-Retention in Google-Konto |
| Google-Bewertungen | Ob Darstellung (inkl. Fotos) auf Art. 6 Abs. 1 lit. f DSGVO gestützt werden soll |
| VSBG-Hinweis Impressum | Unverändert; ggf. anwaltlich bestätigen |
| Webdesign-Mailto-Conversion | `WebdesignQuoteConversion` feuert Marketing-Events ohne Formular – mit Ads-Definition abgleichen |

---

## 10. Geänderte Kern-Dateien

- `src/data/site.ts`, `src/data/legal.ts`, `src/data/offers.ts`
- `src/lib/consent.ts`, `src/lib/analytics.ts`, `src/lib/seo.ts`
- `src/components/legal/CookieConsent.tsx`, `CookieSettingsButton.tsx`
- `src/components/analytics/Analytics.tsx`, `WebdesignQuoteConversion.tsx`
- `TRACKING.md`, `.env.example`, dieses Dokument

**Kein Commit, kein Deployment** (Vorgabe eingehalten).