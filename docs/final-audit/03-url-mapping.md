# URL-Mapping und Relaunch-Sicherheit

Stand: 30.12.2026  
Live: `https://www.319webdesign.de`  
Lokal: Production-Build auf Port 3020  
Live-Sitemap und lokale Sitemap: jeweils 30 URLs, gleicher Pfadbestand.

Es wurden keine neuen Redirects ergänzt. Die bestehenden Regeln in `src/lib/redirects.ts` bleiben erhalten. Alte URLs leiten nicht pauschal auf die Startseite.

## Aktuelle öffentliche URLs

Alle folgenden Pfade antworten lokal mit 200, Canonical auf www, indexierbar im lokalen Production-Build:

`/`, `/leistungen`, `/webdesign`, `/landingpage-erstellen-lassen`, `/website-relaunch`, `/lokale-seo`, `/seo-darmstadt`, `/website-optimierung`, `/leistungen/google-unternehmensprofil`, `/webdesign-handwerker`, `/immobilienmakler-webdesign`, `/corporate-design`, `/digitale-loesungen`, `/betreuung`, `/webdesign/darmstadt`, `/portfolio`, `/portfolio/he-immologis`, `/portfolio/heinerfilm`, `/portfolio/elektrotechnik-betrieb`, `/portfolio/baudienstleistungen-hofmann`, `/portfolio/tierhotel-rhein-main`, `/portfolio/da-sound`, `/uber-mich`, `/kontakt`, `/ratgeber`, `/ratgeber/wie-lange-dauert-seo`, `/ratgeber/website-relaunch-ohne-seo-verluste`, `/ratgeber/was-braucht-eine-handwerker-website`, `/impressum`, `/datenschutz`

Nicht in der Sitemap, bewusst noindex: `/design-system`  
API: `/api/kontakt`, `/api/google-reviews`  
Fehlerseiten: unbekannte Pfade, Projekte und Artikel liefern 404.

## Alte URLs

| Alte URL | Neue URL | Lokal | Live | Erwartet | Canonical Ziel | Index Ziel | Handlungsbedarf |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ueber-mich` | `/uber-mich` | 308 | 308 | 308 | `/uber-mich` | ja | keiner |
| `/leistungen/webdesign` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/leistungen/webdesign-launch` | `/landingpage-erstellen-lassen` | 308 | 308 | 308 | `/landingpage-erstellen-lassen` | ja | keiner |
| `/leistungen/website-wartung` | `/betreuung` | 308 | 308 | 308 | `/betreuung` | ja | keiner |
| `/leistungen/strategische-begleitung` | `/betreuung` | 308 | 308 | 308 | `/betreuung` | ja | keiner |
| `/leistungen/wachstum-seo` | `/lokale-seo` | 308 | 308 | 308 | `/lokale-seo` | ja | keiner |
| `/leistungen/webdesign-darmstadt` | `/webdesign/darmstadt` | 308 | 308 | 308 | `/webdesign/darmstadt` | ja | keiner |
| `/leistungen/seo-darmstadt` | `/seo-darmstadt` | 308 | 308 | 308 | `/seo-darmstadt` | ja | keiner |
| `/leistungen/website-relaunch` | `/website-relaunch` | 308 | 308 | 308 | `/website-relaunch` | ja | keiner |
| `/leistungen/homepage-handwerker` | `/webdesign-handwerker` | 308 | 308 | 308 | `/webdesign-handwerker` | ja | keiner |
| `/unser-angebot` | `/leistungen` | 308 | 308 | 308 | `/leistungen` | ja | keiner |
| `/angebot` | `/leistungen` | 308 | 308 | 308 | `/leistungen` | ja | keiner |
| `/preise` | `/leistungen` | 308 | 308 | 308 | `/leistungen` | ja | keiner |
| `/blog` | `/ratgeber` | 308 | 308 | 308 | `/ratgeber` | ja | keiner |
| `/webdesign/pfungstadt` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/griesheim` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/weiterstadt` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/trebur` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/gross-gerau` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/rhein-main` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/webdesign/suedhessen` | `/webdesign` | 308 | 308 | 308 | `/webdesign` | ja | keiner |
| `/portfolio/1klang-massage` | `/portfolio` | 308 | 308 | 308 | `/portfolio` | ja | keiner |

Host-Weiterleitung Apex → www liegt bei Vercel, nicht in der App. Live bestätigt: `https://319webdesign.de/` → 308 `https://www.319webdesign.de/`.

Trailing Slash: `/kontakt/` und `/webdesign/` lokal 308 auf die Variante ohne Slash.

## Hinweise

- `/leistungen/[slug]` liefert für die inzwischen eigenen Leistungsrouten 404, weil diese Slugs eigene Seiten haben. Die alten `/leistungen/...`-Pfade aus der Tabelle sind per Redirect abgefangen.
- Search-Console-Exporte lagen im Repository nicht vor. Das Mapping stützt sich auf Live-Sitemap, lokale Sitemap, Redirect-Konfiguration und HTTP-Prüfung.
- Nach dem Deployment dieselben alten URLs erneut gegen die Live-Domain prüfen.
