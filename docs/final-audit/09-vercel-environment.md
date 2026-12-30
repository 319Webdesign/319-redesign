# Phase 6.11 – Vercel und Umgebungsvariablen

Stand: 30.12.2026  
Keine Änderung im Vercel-Dashboard. Keine Secret-Werte in diesem Bericht.

Lokale Laufzeit der Prüfung: Node v24.14.1, npm 11.11.0, Next.js 16.3.0.  
`package.json` enthält kein `engines`-Feld. Build Command im Projekt: `next build`.  
Kein `vercel.json`. Redirects und Header liegen in `next.config.ts`.

Live-Domain: www, Apex 308 auf www, HTTPS mit HSTS.

## Variablen

| Name | Zweck | Pflicht | Ort | Lokal | Production | Preview |
| --- | --- | --- | --- | --- | --- | --- |
| `GOOGLE_PLACES_API_KEY` | Google-Bewertungen | ja, für Live-Bewertungen | Server | gesetzt | erforderlich | optional |
| `GOOGLE_PLACE_ID` | Place-Zuordnung | ja, für Live-Bewertungen | Server | gesetzt | erforderlich | optional |
| `GOOGLE_TRANSLATE_API_KEY` | Übersetzung der Bewertungstexte | optional | Server | fehlend | optional | optional |
| `SMTP_HOST` | Mailversand | ja, wenn kein Resend | Server | fehlend | erforderlich, falls SMTP | für echte Preview-Mails |
| `SMTP_PORT` | Mailversand | ja, wenn SMTP | Server | fehlend | erforderlich, falls SMTP | wie Production |
| `SMTP_USER` | Mailversand | ja, wenn SMTP | Server | fehlend | erforderlich, falls SMTP | wie Production |
| `SMTP_PASSWORD` | Mailversand | ja, wenn SMTP | Server | fehlend | erforderlich, falls SMTP | wie Production |
| `SMTP_FROM` | Absender | ja, wenn SMTP | Server | fehlend | erforderlich, falls SMTP | wie Production |
| `CONTACT_TO_EMAIL` | Empfänger | empfohlen | Server | fehlend | erforderlich | wie Production |
| `RESEND_API_KEY` | alternativer Versand | nur ohne SMTP | Server | fehlend | Alternative | Alternative |
| `CONTACT_FROM_EMAIL` | Resend-Absender | nur mit Resend | Server | fehlend | Alternative | Alternative |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 | ja für Tracking | Client, Build-Zeit | fehlend | erforderlich | nur wenn Preview tracken soll |
| `NEXT_PUBLIC_GA_DEBUG` | GA außerhalb Vercel Production | nein | Client | fehlend | nicht setzen | nicht setzen |
| `NEXT_PUBLIC_PIRSCH_CODE` | veraltet | nein | – | fehlend, nicht in `.env.example` | in Vercel löschen, falls noch vorhanden | löschen, falls vorhanden |

Ohne Places-Konfiguration liefert die Bewertungs-API einen Fehlerzustand. Es werden keine erfundenen Fallback-Zitate mehr angezeigt. Die zuvor ungenutzte `TestimonialsSection` bleibt ohne erfundene Texte.

## Deployment-Hinweise

- `NEXT_PUBLIC_*` wird beim Build eingebacken. Nach dem Setzen der GA-ID neu bauen.
- SMTP wird zur Laufzeit gelesen.
- Lokaler Production-Build ohne `VERCEL_ENV` ist indexierbar. Vercel Preview setzt noindex.
- Audit-Berichte und Screenshots liegen unter `docs/` und gehören nicht ins öffentliche `public/`-Paket.
- Node-Version auf Vercel im Dashboard gegen die lokale Prüfung abgleichen. Nicht geändert.

## Vor dem Deploy manuell in Vercel prüfen

1. SMTP oder Resend vollständig
2. `CONTACT_TO_EMAIL`
3. Places-Key und Place-ID
4. GA Measurement ID
5. `NEXT_PUBLIC_PIRSCH_CODE` entfernen
6. `NEXT_PUBLIC_GA_DEBUG` in Production nicht setzen
7. Aktuelle Production-Deployment-ID notieren
