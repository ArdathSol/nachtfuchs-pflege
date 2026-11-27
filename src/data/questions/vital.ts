import { builder } from './builder';

const b = builder({ topic: 'vital', paths: ['aph', 'pfa'], competence: 'KB1' });

b.sc('vit-01', 1, 'Welcher Ruhepuls gilt bei Erwachsenen als normal?',
  ['60–100 Schläge pro Minute', '30–50 Schläge pro Minute', '110–150 Schläge pro Minute', '150–200 Schläge pro Minute'], 0,
  'Unter 60/min spricht man von Bradykardie, über 100/min von Tachykardie. Bei trainierten Menschen oder unter Medikamenten (z. B. Betablocker) kann der Puls niedriger sein.');

b.sc('vit-02', 1, 'Wie viele Atemzüge pro Minute sind bei Erwachsenen in Ruhe normal?',
  ['Etwa 12–20', 'Etwa 4–8', 'Etwa 25–35', 'Etwa 40–60'], 0,
  'Eine erhöhte Atemfrequenz ist ein frühes Warnzeichen für Verschlechterung, z. B. bei Infektionen oder Herzschwäche.');

b.sc('vit-03', 2, 'Wie lange zählst du den Puls, wenn er unregelmäßig ist?',
  ['Eine volle Minute', '15 Sekunden mal 4', '10 Sekunden mal 6', 'Gar nicht, nur fühlen'], 0,
  'Bei unregelmäßigem Puls wäre eine Hochrechnung ungenau. Unregelmäßigkeit selbst ist eine wichtige Beobachtung und wird weitergegeben.');

b.ma('vit-04', 2, 'Ordne die Fachbegriffe zu.',
  [['Tachykardie', 'Herzfrequenz über 100/min'], ['Bradykardie', 'Herzfrequenz unter 60/min'], ['Hypotonie', 'Zu niedriger Blutdruck'], ['Tachypnoe', 'Beschleunigte Atmung'], ['Dyspnoe', 'Atemnot']],
  'Fachbegriffe sind wichtig für eine präzise Weitergabe an die Pflegefachkraft oder den Arzt.',
  undefined, undefined, { distractors: ['Fehlende Atmung'] });

b.sc('vit-05', 2, 'Was passiert, wenn die Blutdruckmanschette zu klein für den Oberarm ist?',
  ['Der gemessene Wert ist fälschlich zu hoch', 'Der gemessene Wert ist fälschlich zu niedrig', 'Der Wert ist genauer', 'Die Pulsfrequenz wird verfälscht'], 0,
  'Eine zu schmale Manschette überschätzt den Blutdruck, eine zu breite unterschätzt ihn. Deshalb Manschettengröße an den Armumfang anpassen.',
  ['esc-bp-2024', 'grundlagen']);

b.mc('vit-06', 2, 'Welche Faktoren können eine Blutdruckmessung verfälschen? (Mehrere richtig)',
  ['Sprechen während der Messung', 'Arm hängt nach unten statt auf Herzhöhe', 'Messung direkt nach dem Treppensteigen', 'Messung über einem dicken Ärmel', 'Fünf Minuten ruhiges Sitzen vorher'], [0, 1, 2, 3],
  'Ruhe, Herzhöhe, freier Oberarm und passende Manschette sind Voraussetzungen für verlässliche Werte.',
  ['esc-bp-2024', 'grundlagen']);

b.ma('vit-07', 3, 'Ordne die Atemmuster ihrer Beschreibung zu.',
  [['Kussmaul-Atmung', 'Tiefe, regelmäßige Atemzüge, z. B. bei Stoffwechselentgleisung'], ['Cheyne-Stokes-Atmung', 'An- und abschwellende Atemtiefe mit Pausen'], ['Schnappatmung', 'Einzelne, schnappende Atemzüge – Zeichen eines Kreislaufstillstands'], ['Rasselatmung', 'Brodelndes Geräusch durch Sekret, z. B. in der Sterbephase']],
  'Schnappatmung ist keine normale Atmung – Reanimationspflicht. Rasselatmung in der Sterbephase belastet oft Angehörige mehr als die sterbende Person.',
  ['erc-bls-2025', 'grundlagen'], 'lehrbuch');

b.sc('vit-08', 1, 'Ab welcher Körpertemperatur spricht man bei Erwachsenen üblicherweise von Fieber?',
  ['Ab etwa 38,0 °C', 'Ab 37,0 °C', 'Ab 36,5 °C', 'Erst ab 40,0 °C'], 0,
  'Werte zwischen 37,5 und 38 °C gelten meist als erhöht, ab 38 °C als Fieber. Die Normwerte hängen vom Messort ab; ältere Menschen reagieren auf Infekte manchmal ohne Fieber.');

b.sc('vit-09', 2, 'Welche Skala eignet sich zur Schmerzeinschätzung bei Menschen mit fortgeschrittener Demenz, die sich nicht mehr selbst äußern können?',
  ['Eine Fremdeinschätzung, z. B. BESD (Beobachtung von Mimik, Atmung, Körpersprache, Lautäußerungen)', 'Die Numerische Rating-Skala 0–10', 'Die Braden-Skala', 'Die Glasgow-Koma-Skala'], 0,
  'Laut Expertenstandard Schmerzmanagement hat die Selbstauskunft Vorrang. Ist sie nicht möglich, werden Fremdeinschätzungsinstrumente wie BESD eingesetzt.',
  ['dnqp-schmerz'], 'lehrbuch');

b.sc('vit-10', 2, 'Eine Bewohnerin gibt auf der Skala 0–10 einen Schmerz von 7 an. Was tust du?',
  ['Wert dokumentieren und an die Pflegefachkraft weitergeben; Bedarfsmedikation nur nach Anordnung', 'Ihr eine Schmerztablette aus dem Vorrat einer anderen Bewohnerin geben', 'Sie bitten, sich nicht so anzustellen', 'Nichts, Schmerzen gehören zum Alter'], 0,
  'Schmerz ist das, was die Person angibt. Stärkere Schmerzen müssen zeitnah von der Fachkraft eingeschätzt werden. Medikamente nur nach ärztlicher Anordnung und für die jeweilige Person.',
  ['dnqp-schmerz']);

b.sc('vit-11', 2, 'Was misst ein Pulsoxymeter?',
  ['Die Sauerstoffsättigung des Blutes und die Pulsfrequenz', 'Den Blutzucker', 'Den Blutdruck', 'Die Atemfrequenz'], 0,
  'Kalte Finger, Nagellack oder Bewegung können die Messung stören. Werte richtig deuten heißt auch: Zielwerte bestimmt bei manchen Erkrankungen (z. B. COPD) der Arzt.');

b.nu('vit-12', 2, 'Du zählst bei regelmäßigem Puls 19 Schläge in 15 Sekunden. Wie hoch ist die Pulsfrequenz pro Minute?', 76, 0, '/min',
  '19 × 4 = 76 Schläge pro Minute – im Normalbereich.');

b.nu('vit-13', 2, 'Ein Bewohner atmet in 30 Sekunden 13-mal. Wie hoch ist die Atemfrequenz pro Minute?', 26, 0, '/min',
  '13 × 2 = 26/min – deutlich erhöht (Tachypnoe). Das ist ein Warnzeichen und wird umgehend weitergegeben.');

b.mc('vit-14', 2, 'Welche Beobachtungen an der Haut können auf eine Verschlechterung des Kreislaufs hinweisen? (Mehrere richtig)',
  ['Blasse, kaltschweißige Haut', 'Bläuliche Lippen (Zyanose)', 'Marmorierte Haut an Knien oder Beinen', 'Rosige, warme Haut bei gutem Allgemeinzustand'], [0, 1, 2],
  'Hautfarbe und -temperatur sind schnelle, wichtige Beobachtungen – besonders im Nachtdienst, wenn Bewohner schlafen.');

b.ft('vit-15', 2, 'Fallaufgabe: Du misst bei Herrn T. einen Blutdruck von 88/50 mmHg, er ist blass und klagt über Schwindel. Beschreibe dein Vorgehen.',
  ['Herrn T. hinlegen bzw. sitzen bleiben lassen, Sturz verhindern', 'Nicht allein lassen, beruhigen', 'Weitere Beobachtungen: Puls, Bewusstsein, Haut', 'Sofort Pflegefachkraft informieren', 'Keine eigenmächtige Medikamentengabe oder -pause', 'Werte und Maßnahmen dokumentieren'],
  'Ein niedriger Blutdruck mit Symptomen ist ein Sturz- und Kreislaufrisiko. Entscheidend sind Sicherheit, Beobachtung und rechtzeitige Weitergabe.',
  undefined, undefined, { case: 'Herr T., 79, nimmt mehrere blutdrucksenkende Medikamente.', competence: 'KB3' });

export default b.list;
