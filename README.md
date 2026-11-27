# Nachtfuchs – Prüfungstrainer Pflege (PWA)

Offline nutzbare, installierbare Lern- und Prüfungs-App für erfahrene Pflegehilfskräfte auf dem Weg zu einem anerkannten Abschluss. Sie trennt drei Prüfungswege:

| Weg | Rechtslage | Was die App bietet |
|---|---|---|
| **Eignungstest** Pflegeschule Bernau/Lobetal | Schule – Inhalte **unbekannt** | 59 Übungsaufgaben: Deutsch, Textverständnis, Grundrechnen, Logik, Ausdruck, berufliche Situationen |
| **Nichtschülerprüfung Altenpflegehilfe Brandenburg** | bisheriges Landesrecht (BbgAltPflHG, AltPflHilfeAPrV) | 244 Fachaufgaben, mündliche Übungen, 8 praktische Simulationen |
| **Pflegefachassistenz** | neues Bundesrecht ab 01.01.2027 (PflFAssG, PflFAssAPrV) | 260 Fachaufgaben inkl. altersübergreifender Fälle, Kompetenzbereiche I–V |

**Alle Aufgaben sind eigenständig erstellte Übungen – keine echten oder nachgebauten Prüfungsfragen, keine amtlichen Bestehensgrenzen.** Rechtslage, Fristen und offene Fragen stehen in der App unter *Mehr → Prüfungswege* und in `docs/OFFENE_PUNKTE.md`.

**Live-Version (installierbar):** https://ardathsol.github.io/nachtfuchs-pflege/ – wird bei jedem Push auf `main` per GitHub Actions gebaut, getestet und veröffentlicht.

## Funktionen

- **Prüfungsmodus**: 15/30/60 Min. oder frei konfigurierbare Vollprüfung (Dauer, Anzahl, Prüfungsweg, Themen, optional Freitext/mündlich). Zufällige, thematisch gestreute Auswahl; keine Lösungen bis zur Abgabe; Navigation, Übersicht, Markieren; automatische Abgabe bei Zeitablauf; Wiederaufnahme nach Neuladen (die Zeit läuft weiter; eine während der Abwesenheit abgelaufene Prüfung wird beim nächsten Öffnen automatisch abgegeben).
- **319 Aufgaben** mit Quelle(n), Stand, Kompetenzbereich, Schwierigkeit, Prüfungsweg, Lösung, Begründung und Verifikationsgrad. Typen: Einfach-/Mehrfachauswahl, Zuordnung, Reihenfolge, Berechnung, Fallaufgaben, Freitext, mündlich.
- **Freitext & mündlich**: transparenter Erwartungshorizont, Selbstbewertung per Checkliste, optionale Spracheingabe (Browser-Spracherkennung, standardmäßig aus). **Keine automatische Note** für Freitext.
- **Praktische Simulation**: Handlungsschritte zusammenstellen und ordnen; kritische Sicherheitsfehler (gefährliche Schritte oder fehlende Sicherheitsschritte) werden gesondert ausgewiesen; Musterlösung und Reflexionsfragen.
- **Auswertung** nach Themen, Prüfungsverlauf mit Kurve, Lerntage; **Fehlerkartei** nach Leitner (5 Fächer, Abstände 1/3/7/14 Tage).
- **Export/Import** als JSON, Daten nur lokal (IndexedDB, Fallback localStorage). Keine Anmeldung, keine Werbung, keine externen Dienste.
- Dunkles Design, große Touchflächen (≥ 44 px), Schriftgröße einstellbar, reduzierte Animationen, abschaltbares Fuchs-Maskottchen.

## Starten

Voraussetzung: Node.js ≥ 20 (getestet mit 22.23).

```bash
npm install
npm run dev        # Entwicklungsserver: http://localhost:5173
npm run build      # validiert den Fragenpool, Typprüfung, Produktions-Build nach dist/
npm run preview    # Build lokal ansehen: http://localhost:4173
```

### Auf dem Handy installieren

Service Worker funktionieren nur über **HTTPS** (oder `localhost`). Kostenlose Wege:

1. **GitHub Pages / Netlify / Cloudflare Pages** (kostenlose Stufen): Inhalt von `dist/` hochladen. Die App nutzt relative Pfade (`base: './'`), funktioniert also auch in Unterordnern.
2. Seite in **Chrome (Android)** öffnen → Menü ⋮ → *App installieren* bzw. *Zum Startbildschirm hinzufügen*. Auf dem **iPhone** in Safari → Teilen → *Zum Home-Bildschirm*.
3. Einmal online öffnen; danach funktioniert die App komplett offline.

## Tests

```bash
npm test                 # Unit-Tests (Vitest)
npm run validate         # Fragenpool: Schema, IDs, Quellen, Dubletten-Check
npm run build && npx playwright test   # End-to-End (Playwright)
```

Für Playwright wird ein vorhandenes Chrome genutzt (`CHROME_PATH`, Standard `/usr/bin/google-chrome`), alternativ `npx playwright install chromium`. Ergebnisse: `docs/TESTERGEBNISSE.md`.

## Aufbau

```
src/domain/     Typen, Bewertung, Prüfungslogik (Timer/Abgabe), Leitner-Kartei, Praxis-Auswertung, Schema-Validierung
src/data/       Quellenregister, Metadaten, questions/*.ts (Fragen je Thema), practical.ts (Simulationen)
src/storage/    IndexedDB-Schlüsselwertspeicher, Repository inkl. Export/Import
src/ui/         Preact-Oberfläche (Screens, Komponenten), Styles
scripts/        validate-questions.ts, gen-quellen.ts, make-icons.mjs
tests/unit      Vitest     tests/e2e  Playwright
vite.config.ts  enthält das Plugin, das sw.js mit Precache-Liste erzeugt
```

### Fragen ergänzen

In `src/data/questions/<thema>.ts` mit den Helfern `sc` (Einfachauswahl), `mc`, `ma` (Zuordnung), `or` (Reihenfolge), `nu` (Berechnung), `ft` (Freitext), `oral`. Jede Frage braucht eine Begründung und mindestens eine Quelle aus `src/data/sources.ts`. `npm run validate` prüft alles; der Build bricht bei Fehlern ab.

## Grenzen

- **Fachliche Prüfung**: 33 Aufgaben sind gegen die genannte offizielle Quelle abgeglichen („quelle“), 284 beruhen auf allgemein gelehrtem Grundlagenwissen („lehrbuch“, Quelle als Orientierung), 2 hängen vom Einrichtungsstandard ab („offen“). Eine Begutachtung durch Pflegepädagog:innen hat **nicht** stattgefunden. Der Verifikationsgrad steht bei jeder Lösung.
- PflFAssAPrV-Details stammen aus der Bundesrats-Drucksache 46/26; die Endfassung vom 02.06.2026 kann abweichen.
- Ärztliche Anordnungen, Hausstandards und die Pflegefachperson haben immer Vorrang. Keine echten Personendaten eingeben.

Lizenz: MIT (Code). Inhalte: eigene Übungsaufgaben.
