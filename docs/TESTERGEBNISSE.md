# Testergebnisse

Ausgeführt am **26.11.2026** in der Build-Umgebung (Linux, Node.js 22.23.5, Chrome for Testing 153 headless). Vollständige Ausgaben: `unit-test-ausgabe.txt`, `e2e-test-ausgabe.txt`, `fragenpool-validierung.txt`.

| Prüfung | Werkzeug | Ergebnis |
|---|---|---|
| Typprüfung | `tsc --noEmit` (TypeScript 7.0) | ohne Fehler |
| Fragenpool-Validierung | `npm run validate` | 319 Aufgaben + 8 Simulationen, 0 Fehler, 0 Hinweise |
| Unit-Tests | Vitest 5.1 (jsdom, fake-indexeddb) | **38 von 38 bestanden** (6 Dateien) |
| End-to-End | Playwright 1.65, Projekte „Pixel 7“ und „360 × 640“ | **24 von 24 bestanden** (12 Tests × 2 Geräteprofile) |
| Stabilität E2E | `--repeat-each=2` bzw. `=3` | 48/48 bzw. 66/66 bestanden (vor den letzten zwei Ergänzungen: Regressionstest schnelle Eingaben; Wiederaufnahme-Test stabilisiert) |
| Produktions-Build | Vite 8 | erfolgreich, JS ca. 70 kB gzip |

## Abgedeckt

- **Timer**: Restzeit, Ablaufzeitpunkt, kein Zeitlimit, Zeit läuft über Neuladen weiter (Unit + E2E mit Playwright-Uhr).
- **Abgabe**: manuelle Abgabe mit Warnung bei offenen Aufgaben, automatische Abgabe bei Zeitablauf, automatische Abgabe einer während der Abwesenheit abgelaufenen Prüfung nach Neuladen, Sperre nach Abgabe, keine Doppelabgabe.
- **Bewertung**: alle Aufgabentypen inkl. Teilpunkte, Komma-/Punkt-Eingabe, Toleranzen; Freitext nur Selbstbewertung; jede hinterlegte Musterlösung ergibt 100 %, jede leere Antwort 0 %.
- **Fehlerwiederholung**: Leitner-Logik (Unit), unbeantwortete/falsche Prüfungsaufgaben landen in der Kartei und lassen sich wiederholen (E2E).
- **Speicher**: Wiederaufnahme aus IndexedDB, Sicherungskopie gegen verlorene Schreibvorgänge, Export/Import mit Ablehnung fremder bzw. neuerer Dateien, Löschen.
- **Offline**: Manifest, Service-Worker-Registrierung, Neuladen und Prüfungsstart ohne Netz.
- **Mobile Darstellung**: kein horizontales Scrollen bei 360 px und Pixel 7, Touchflächen ≥ 44 px (Navigation) bzw. ≥ 40 px (Eingabeelemente), alle Seiten ohne Skriptfehler.

## Während der Tests gefundene und behobene Fehler

1. Prüfungsverlauf in der Auswertung wurde nach einer Abgabe erst nach Neustart aktualisiert.
2. Sehr schnelles Antworten und direktes Weiterblättern konnte die Antwort überschreiben (veralteter Zustand) – jetzt über eine Referenz auf den aktuellen Stand abgesichert, Regressionstest ergänzt.
3. Direktes Neuladen nach einer Eingabe konnte den letzten IndexedDB-Schreibvorgang verlieren – jetzt zusätzliche synchrone Kopie.

## Nicht getestet

Safari/iOS, Firefox, echte Smartphones, Screenreader (TalkBack/VoiceOver), Spracheingabe, Installation über „Zum Startbildschirm“, Verhalten bei vollem Gerätespeicher.
