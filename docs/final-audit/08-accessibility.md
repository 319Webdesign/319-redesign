# Phase 6.11 – Barrierefreiheit

Stand: 30.12.2026  
Orientierung: WCAG 2.2 AA  
Automatisierte Laborprüfung, keine Zertifizierung.

## Lighthouse Accessibility

Die meisten Templates liegen bei 95–97.  
Kontakt nach den Korrekturen: 97.  
Verbleibender automatisierter Fehler auf der Kontaktseite: `color-contrast`, 17 Elemente. Ursache sind bestehende Design-Tokens, u. a. `text-ink-subtle`. Farben wurden nicht geändert, weil das Design freigegeben ist.

## Umgesetzte Korrekturen

- Kontaktseite: nur noch eine H1
- Doppelte `id="inhalt"` auf Rechts- und Leistungsübersicht entfernt
- Skip-Link bleibt auf `#inhalt`
- Cookie-Banner: Fokusfalle
- Testimonial-Sterne: `role="img"` plus vorhandenes `aria-label`
- Hero-Animation pausierbar, Reduced Motion berücksichtigt

## Geprüft bzw. im Code vorhanden

- `lang="de"`
- Formularlabels und sichtbare Feldfehler
- Accordion-Buttons mit `aria-expanded`
- Cookie-Dialog `role="dialog"` `aria-modal="true"`
- Mobile Menü-Taste mit `aria-label`
- Dekorative Showcase-Bilder mit leerem Alt-Text

## Nicht vollständig geprüft

- Manuelle Screenreader-Durchläufe
- 200-%-Zoom auf allen Templates
- Vollständige Tastaturreise über jedes Mega-Menü
- Kontrastkorrektur der freigegebenen Farbtokens

Status: GELB. Die Seite ist bedienbar und die klaren technischen Fehler sind behoben. Eine WCAG-Zertifizierung liegt nicht vor.
