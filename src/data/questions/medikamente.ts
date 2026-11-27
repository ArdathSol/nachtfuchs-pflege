import { builder } from './builder';

const b = builder({ topic: 'medikamente', paths: ['aph', 'pfa'], competence: 'KB3' });

b.or('med-01', 1, 'Bringe die „6-R-Regel“ für die Medikamentengabe in die übliche Reihenfolge.',
  ['Richtige Person', 'Richtiges Medikament', 'Richtige Dosis', 'Richtige Applikationsform', 'Richtiger Zeitpunkt', 'Richtige Dokumentation'],
  'Je nach Lehrbuch gibt es 5, 6 oder mehr „R“. Entscheidend ist, vor jeder Gabe alle Punkte zu prüfen. Die Reihenfolge ist hier nur eine Merkhilfe.',
  ['grundlagen'], 'offen');

b.sc('med-02', 2, 'Eine Bewohnerin kann eine große Tablette schlecht schlucken. Du möchtest sie zerkleinern. Was gilt?',
  ['Vorher klären (Fachkraft/Apotheke/Arzt), ob das Präparat geteilt oder gemörsert werden darf', 'Jede Tablette darf gemörsert werden', 'Retardtabletten sollten immer gemörsert werden', 'Die Tablette einfach weglassen'], 0,
  'Retard- oder magensaftresistente Tabletten können durch Zerkleinern unwirksam oder gefährlich werden (Dosis wird auf einmal frei). Angaben stehen in der Fachinformation.',
  ['fachinfo'], 'lehrbuch');

b.sc('med-03', 2, 'Was bedeutet „nüchtern einnehmen“ in der Regel?',
  ['Etwa 30–60 Minuten vor dem Frühstück bzw. vor einer Mahlzeit', 'Direkt nach dem Essen', 'Zusammen mit Milch', 'Nur am Abend'], 0,
  'Manche Medikamente (z. B. bestimmte Schilddrüsenhormone) werden nüchtern besser aufgenommen. Genaue Vorgaben stehen in der Anordnung bzw. Packungsbeilage.',
  ['fachinfo'], 'lehrbuch');

b.sc('med-04', 2, 'Du bemerkst, dass du einem Bewohner versehentlich die Tabletten des Zimmernachbarn gegeben hast. Was tust du?',
  ['Sofort die Pflegefachkraft informieren, Bewohner beobachten, Fehler dokumentieren', 'Nichts sagen, um Ärger zu vermeiden', 'Die richtigen Tabletten zusätzlich geben', 'Abwarten, ob etwas passiert'], 0,
  'Schnelles Melden ermöglicht ärztliche Einschätzung und kann Schaden verhindern. Eine offene Fehlerkultur dient der Sicherheit.',
  ['grundlagen'], 'lehrbuch');

b.sc('med-05', 2, 'Wie werden ungeöffnete Insulinpens in der Regel gelagert?',
  ['Im Kühlschrank bei 2–8 °C, nicht im Gefrierfach', 'Im Gefrierfach', 'Auf der Heizung', 'In der Sonne am Fenster'], 0,
  'Angebrochene Pens werden meist bei Raumtemperatur für eine begrenzte Zeit verwendet. Maßgeblich ist die Fachinformation des jeweiligen Präparats.',
  ['fachinfo'], 'lehrbuch');

b.sc('med-06', 2, 'Warum wird auf Augentropfen das Anbruchdatum notiert?',
  ['Weil sie nach dem Öffnen nur begrenzt haltbar sind (Keimgefahr)', 'Damit niemand sie stiehlt', 'Weil das Gesetz das Datum der Geburt verlangt', 'Weil sie sonst nicht wirken, wenn sie neu sind'], 0,
  'Mehrdosenbehältnisse können nach Anbruch verkeimen. Die Haltbarkeit nach Anbruch steht in der Packungsbeilage.',
  ['fachinfo'], 'lehrbuch');

b.mc('med-07', 2, 'Welche Nebenwirkungen beobachtest du bei Schlaf- und Beruhigungsmitteln besonders? (Mehrere richtig)',
  ['Benommenheit und Gangunsicherheit (Sturzgefahr)', 'Verwirrtheit', 'Atemdepression bei hoher Dosis oder in Kombination', 'Paradoxe Unruhe', 'Verbesserte Muskelkraft am Morgen'], [0, 1, 2, 3],
  'Gerade bei älteren Menschen erhöhen solche Mittel das Sturzrisiko erheblich. Beobachtungen werden weitergegeben.',
  ['dnqp-sturz', 'grundlagen'], 'lehrbuch');

b.sc('med-08', 2, 'Welche Beobachtung ist bei einem Bewohner, der gerinnungshemmende Medikamente einnimmt, besonders wichtig?',
  ['Blutungszeichen wie blaue Flecken, Zahnfleischbluten, Blut im Urin oder Stuhl', 'Haarwachstum', 'Hörvermögen', 'Appetit auf Süßes'], 0,
  'Unter Antikoagulation besteht erhöhte Blutungsneigung – auch nach Stürzen (z. B. Kopfverletzung) ist besondere Aufmerksamkeit nötig.',
  ['grundlagen'], 'lehrbuch');

b.sc('med-09', 2, 'Wie werden Betäubungsmittel (BtM) in Pflegeeinrichtungen aufbewahrt und nachgewiesen?',
  ['Gesondert verschlossen; jeder Zu- und Abgang wird lückenlos dokumentiert', 'Zusammen mit allen anderen Medikamenten im offenen Regal', 'Im Bewohnerzimmer auf dem Nachttisch', 'Ohne Dokumentation, weil sie verschrieben sind'], 0,
  'BtM sind gegen unbefugte Entnahme zu sichern. Die Nachweisführung über Zu- und Abgang regelt § 13 BtMVV.',
  ['btmvv'], 'lehrbuch');

b.nu('med-10', 1, 'Angeordnet ist ein Medikament nach dem Schema 1–0–1 (morgens und abends je 1 Tablette). Wie viele Tabletten werden für 14 Tage benötigt?', 28, 0, 'Tabletten',
  '2 Tabletten pro Tag × 14 Tage = 28 Tabletten. Rechenübung – Dosierungen legt immer der Arzt fest.',
  ['grundlagen'], 'lehrbuch');

b.nu('med-11', 2, 'Angeordnet sind 500 mg eines Wirkstoffs. Eine Tablette enthält 250 mg. Wie viele Tabletten entsprechen der Anordnung?', 2, 0, 'Tabletten',
  '500 mg ÷ 250 mg = 2 Tabletten. Bei Unklarheiten immer Rücksprache mit der Fachkraft.',
  ['grundlagen'], 'lehrbuch');

b.nu('med-12', 3, 'Ein Saft enthält 125 mg Wirkstoff in 5 ml. Angeordnet sind 250 mg. Wie viele Milliliter sind das?', 10, 0, 'ml',
  '125 mg ≙ 5 ml → 250 mg ≙ 10 ml (Dreisatz). Zum Abmessen die beiliegende Dosierhilfe verwenden.',
  ['grundlagen'], 'lehrbuch');

b.nu('med-13', 2, 'Schema ½–0–1: morgens eine halbe, abends eine ganze Tablette. Wie viele Tabletten werden für 7 Tage benötigt? (Dezimalzahl möglich)', 10.5, 0, 'Tabletten',
  '1,5 Tabletten × 7 Tage = 10,5 Tabletten. Teilbarkeit der Tablette vorher prüfen.',
  ['grundlagen'], 'lehrbuch');

b.sc('med-14', 3, 'Ein Bewohner verweigert seine Abendtabletten. Was ist richtig?',
  ['Nicht heimlich ins Essen mischen; Gründe erfragen, später erneut anbieten, Fachkraft informieren und dokumentieren', 'Die Tabletten zerkleinern und unbemerkt in den Joghurt geben', 'Die Tabletten wegwerfen und abzeichnen', 'Ihn so lange überreden, bis er sie nimmt'], 0,
  'Verdeckte Gabe gegen den Willen ist ein Eingriff in die Selbstbestimmung und rechtlich nur in engen Ausnahmen mit richterlicher bzw. ärztlicher Entscheidung denkbar. Verweigerung wird weitergegeben.',
  ['bgb', 'grundlagen'], 'lehrbuch', { competence: 'KB4' });

b.ft('med-15', 2, 'Fallaufgabe: Du sollst Frau R. ihre von der Fachkraft gerichteten Abendmedikamente geben. Im Dispenser liegt eine Tablette, die anders aussieht als sonst. Beschreibe dein Vorgehen.',
  ['Medikament nicht geben, solange die Abweichung unklar ist', 'Mit Medikamentenplan abgleichen (6-R)', 'Fachkraft informieren und klären lassen (z. B. Präparatwechsel/Generikum)', 'Frau R. informieren, dass es kurz dauert', 'Ergebnis und Maßnahme dokumentieren'],
  'Abweichungen sind ein klassischer Moment, um Fehler zu verhindern. Generika können anders aussehen – das klärt die Fachkraft bzw. Apotheke.',
  ['grundlagen'], 'lehrbuch', { case: 'Frau R., 82, nimmt 6 verschiedene Medikamente. Die Fachkraft hat die Wochendispenser gerichtet.' });

export default b.list;
