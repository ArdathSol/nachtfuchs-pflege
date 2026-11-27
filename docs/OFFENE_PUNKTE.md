# Offene Punkte (Stand 26.11.2026)

## A. Vor dem Kursbeginn mit Schule bzw. LAVG zu klären

1. **Schulabschluss.** Für die Nichtschülerprüfung Altenpflegehilfe verlangt das LAVG die *Berufsbildungsreife oder einen gleichgestellten Abschluss* (§ 4 BbgAltPflHG: „grundsätzlich“; LAVG-Hinweise Stand 11/2023). Ohne Abschluss schriftlich bei Schule **und** LAVG (Dezernat G6, LPA-GFB@lavg.brandenburg.de) nachfragen, ob eine Ausnahme möglich ist. Bei der neuen Pflegefachassistenz erlaubt § 10 PflFAssG den Zugang auch über eine positive Prognose der Pflegeschule.
2. **Gilt die Nichtschülerprüfung ab 01.04.2027 noch?** Nach § 52 PflFAssG ist ein Neubeginn landesrechtlicher Helferausbildungen nach dem 31.12.2026 nur möglich, wenn das Land es regelt (Abs. 2). Brandenburg hat dafür eine Verordnungsermächtigung geschaffen (GVBl. I Nr. 26/2026, § 3a Nr. 10); eine erlassene Verordnung konnte ich nicht finden. Ob eine Nichtschülerprüfung überhaupt unter „Ausbildung“ i. S. d. § 52 fällt, ist mir unklar. → Schule/LAVG fragen.
3. **Fristen.** Schulmail: Kursbeginn 01.04.2027, Unterlagenfrist 30.04.2027 (nach Kursbeginn – ungewöhnlich). LAVG-Zulassungsanträge: bis 30.06. bzw. 31.12. Vermutlich ist der 30.04. eine schulinterne Frist. → bestätigen lassen.
4. **Berufserfahrung belegen.** LAVG: mind. 2 Jahre in der Altenpflege innerhalb der letzten 4 Jahre. Für eine spätere PFA-Verkürzung (§ 11 Abs. 2 PflFAssG): 36 Monate Vollzeit, Ende höchstens 36 Monate vor Antrag – in Brandenburg 2027 laut LASV aber noch nicht angeboten.
5. **Eignungstest:** Inhalte nicht veröffentlicht. Bei der Schule nach Format, Dauer und Hilfsmitteln (Taschenrechner?) fragen.

## B. Fachlich / inhaltlich

6. Keine Begutachtung durch Pflegepädagog:innen oder Prüfende. 284 von 319 Aufgaben sind als „Lehrbuchwissen – nicht einzeln geprüft“ markiert; nur 33 sind direkt gegen eine Primärquelle abgeglichen. Das Ziel „300 fachlich überprüfte Fragen“ ist damit **nur dem Umfang nach** erreicht, nicht im Sinne einer externen Fachprüfung.
7. PflFAssAPrV: Prüfungsdauern und Kompetenzbereiche aus BR-Drs. 46/26; Abgleich mit der verkündeten Fassung (BGBl. 2026 I Nr. 166) steht aus, weil der amtliche Text beim Abruf noch nicht angezeigt wurde.
8. BIBB-Rahmenpläne Pflegefachassistenz (online seit 07/2026) und die Kompetenzmatrix wurden nicht inhaltlich ausgewertet; die Zuordnung der Aufgaben zu KB I–V ist meine Einschätzung.
9. Brandenburger Rahmenplan Altenpflegehilfe (Lernfelder 1.1–1.5, Lernbereiche 2–4) nicht im Wortlaut ausgewertet; Aufgaben sind den Lernfeldern nicht einzeln zugeordnet.
10. DNQP-Expertenstandard Demenz: Aktualisierung für Herbst 2026 angekündigt – Inhalte der neuen Fassung nicht berücksichtigt.
11. Aufgaben mit Status „offen“ (hyg-07 Reihenfolge Schutzausrüstung, med-01 R-Regel) hängen von Hausstandards ab.
12. Altersübergreifende Pflege ist mit 14 Aufgaben noch dünn – für die generalistische PFA-Prüfung sinnvoll auszubauen (Kinder, Akutpflege, ambulant).
13. Mündliche Aufgaben: 9 – für das Training mehrerer Prüfungsbereiche eher wenig.

## C. Technisch

14. Hosting: GitHub Pages unter https://ardathsol.github.io/nachtfuchs-pflege/ (Deploy per GitHub Actions bei jedem Push auf `main`, nur wenn Build, Unit- und E2E-Tests grün sind).
15. Spracheingabe nutzt die Browser-Spracherkennung (in Chrome serverbasiert, braucht Internet) – deshalb standardmäßig aus. Nicht auf echten Geräten getestet.
16. E2E-Tests liefen nur in Chrome (Desktop-Chrome mit Mobil-Emulation: Pixel 7 und 360 × 640). **Safari/iOS und Firefox ungetestet**, ebenso echte Geräte und Screenreader.
17. Barrierefreiheit: semantische Rollen, Fokusmarkierung, ARIA-Live für Zeitwarnungen umgesetzt; kein formaler WCAG-Audit.
18. Detailansicht (eigene Antworten) nur für die zuletzt abgegebene Prüfung; ältere Prüfungen nur als Zusammenfassung.
19. Bei sehr schnellem Doppeltippen auf Mehrfachauswahl-Optionen innerhalb weniger Millisekunden kann theoretisch eine Eingabe verloren gehen (Antwort wird aus dem zuletzt gerenderten Zustand berechnet); Navigation und Speichern sind dagegen abgesichert.
20. Import ersetzt alle lokalen Daten (kein Zusammenführen).
