import { builder } from './builder';

const b = builder({ topic: 'krankheit', paths: ['aph', 'pfa'], competence: 'KB1' });

b.mc('kra-01', 2, 'Welche Zeichen können auf eine Unterzuckerung (Hypoglykämie) hinweisen? (Mehrere richtig)',
  ['Schwitzen und Zittern', 'Heißhunger', 'Unruhe oder Verwirrtheit', 'Herzrasen', 'Langsam über Tage zunehmender Durst und viel Wasserlassen'], [0, 1, 2, 3],
  'Hypoglykämie entsteht oft schnell und kann bis zur Bewusstlosigkeit führen. Starker Durst mit viel Urin passt eher zu einem hohen Blutzucker.',
  ['nvl-diabetes', 'grundlagen']);

b.sc('kra-02', 2, 'Ein Bewohner mit Herzinsuffizienz hat seit drei Tagen 2,5 kg zugenommen und dicke Knöchel. Was ist die wichtigste Konsequenz für dich?',
  ['Beobachtung an die Pflegefachkraft melden – Hinweis auf Wassereinlagerung', 'Ihm mehr zu trinken geben', 'Die Beine tief lagern', 'Abwarten bis zur nächsten Arztvisite in zwei Wochen'], 0,
  'Eine schnelle Gewichtszunahme kann auf Flüssigkeitseinlagerungen bei Herzschwäche hinweisen. Das muss zeitnah weitergegeben werden; Trinkmengen und Medikamente legt der Arzt fest.',
  ['grundlagen'], 'lehrbuch', { case: 'Herr B., 84, hat eine bekannte Herzinsuffizienz. Er wird täglich morgens gewogen.' });

b.ma('kra-03', 2, 'Ordne die Erkrankung ihrem typischen Merkmal zu.',
  [['Parkinson', 'Zittern in Ruhe, Muskelsteifigkeit, verlangsamte Bewegungen'], ['COPD', 'Chronische Atemnot, Husten, Auswurf'], ['Osteoporose', 'Verminderte Knochendichte, erhöhtes Bruchrisiko'], ['Arthrose', 'Gelenkverschleiß mit Anlauf- und Belastungsschmerz'], ['Hypertonie', 'Dauerhaft erhöhter Blutdruck']],
  'Typische Leitsymptome helfen dir bei der Krankenbeobachtung und beim Verständnis von Pflegebedarfen.',
  ['grundlagen', 'esc-bp-2024'], 'lehrbuch', { distractors: ['Akute Entzündung der Gallenblase'] });

b.sc('kra-04', 2, 'Was unterscheidet ein Delir von einer Demenz am deutlichsten?',
  ['Ein Delir beginnt plötzlich und schwankt im Tagesverlauf; Demenz entwickelt sich schleichend', 'Ein Delir ist immer harmlos', 'Demenz tritt plötzlich nach einer Operation auf', 'Es gibt keinen Unterschied'], 0,
  'Ein Delir ist ein akuter, oft behandelbarer Notfall (z. B. durch Infekt, Flüssigkeitsmangel, Medikamente). Plötzliche Verwirrtheit immer melden.',
  ['s3-demenz', 'grundlagen']);

b.sc('kra-05', 2, 'Welche Ursache steckt bei älteren Menschen häufig hinter einer plötzlich auftretenden Verwirrtheit?',
  ['Flüssigkeitsmangel oder Infektionen, z. B. ein Harnwegsinfekt', 'Zu viel Schlaf', 'Zu viel Bewegung', 'Normale Alterung ohne Ursache'], 0,
  'Exsikkose und Infekte gehören zu den häufigsten Delir-Auslösern. Die Ursache muss ärztlich abgeklärt werden.',
  ['grundlagen'], 'lehrbuch');

b.mc('kra-06', 2, 'Welche Beobachtungen sprechen für einen Harnwegsinfekt? (Mehrere richtig)',
  ['Brennen beim Wasserlassen', 'Häufiger Harndrang mit kleinen Mengen', 'Trüber, übel riechender Urin', 'Neu aufgetretene Verwirrtheit bei älteren Menschen', 'Sehr heller, geruchloser Urin bei guter Trinkmenge'], [0, 1, 2, 3],
  'Bei älteren Menschen sind die Zeichen oft untypisch; Verwirrtheit kann das erste Symptom sein.',
  ['grundlagen'], 'lehrbuch');

b.sc('kra-07', 3, 'Eine Bewohnerin nach Schlaganfall beachtet ihre linke Körperseite nicht und isst nur die rechte Tellerhälfte leer. Wie heißt dieses Phänomen?',
  ['Neglect', 'Aphasie', 'Apraxie', 'Spastik'], 0,
  'Beim Neglect wird eine Körper- bzw. Raumhälfte nicht wahrgenommen. Pflegerisch: Teller drehen, von der betroffenen Seite ansprechen (nach Konzept/Absprache), Sicherheit beachten.',
  ['grundlagen'], 'lehrbuch');

b.ma('kra-08', 2, 'Ordne die Fachbegriffe nach Schlaganfall zu.',
  [['Aphasie', 'Störung der Sprache (Verstehen und/oder Sprechen)'], ['Dysphagie', 'Schluckstörung'], ['Hemiparese', 'Halbseitige Lähmung'], ['Dysarthrie', 'Störung der Sprechmotorik (undeutliche Aussprache)']],
  'Je nach Ausfall brauchst du andere Hilfen: Kommunikation bei Aphasie, Aspirationsschutz bei Dysphagie, Lagerung und Transfer bei Hemiparese.',
  ['grundlagen'], 'lehrbuch', { distractors: ['Gesichtsfeldausfall auf beiden Augen'] });

b.sc('kra-09', 2, 'Was ist eine Exsikkose?',
  ['Austrocknung des Körpers durch Flüssigkeitsmangel', 'Eine Hautentzündung', 'Eine Form der Lungenentzündung', 'Ein erhöhter Blutzucker'], 0,
  'Zeichen sind u. a. trockene Schleimhäute, wenig konzentrierter Urin, Verwirrtheit und Schwindel. Die stehende Hautfalte ist bei älteren Menschen allein nicht zuverlässig.');

b.sc('kra-10', 2, 'Ab welchem in der Praxis gemessenen Blutdruck spricht man nach den ESC-Leitlinien von Bluthochdruck (Hypertonie)?',
  ['Ab 140/90 mmHg', 'Ab 120/70 mmHg', 'Ab 160/100 mmHg', 'Ab 100/60 mmHg'], 0,
  'Die ESC-Leitlinie 2024 definiert Hypertonie ab ≥ 140/90 mmHg bei Praxismessung. Werte zwischen 120/70 und 139/89 gelten als „erhöht“. Eine Diagnose stellt der Arzt anhand mehrerer Messungen.',
  ['esc-bp-2024'], 'quelle');

b.sc('kra-11', 2, 'Ein Bewohner mit Parkinson bekommt seine Medikamente nach festen Uhrzeiten. Warum ist die pünktliche Gabe besonders wichtig?',
  ['Verspätete Gabe kann zu deutlicher Verschlechterung der Beweglichkeit führen', 'Weil die Medikamente sonst ablaufen', 'Weil er sonst nicht schlafen kann', 'Die Uhrzeit ist bei Parkinson unwichtig'], 0,
  'Die Wirkung vieler Parkinson-Medikamente hält nur begrenzt an. Wenn Gaben ausfallen oder sich verschieben, drohen Steifigkeit, Stürze und Schluckprobleme.',
  ['grundlagen'], 'lehrbuch');

b.sc('kra-12', 3, 'Eine Bewohnerin mit COPD ist atemnötig und sitzt nach vorn gebeugt mit aufgestützten Armen. Was ist pflegerisch sinnvoll?',
  ['Atemerleichternde Position unterstützen, Ruhe vermitteln, Fachkraft informieren', 'Sie flach hinlegen', 'Eigenmächtig Sauerstoff hoch aufdrehen', 'Sie zum schnellen Gehen auffordern'], 0,
  'Der Kutschersitz erleichtert die Atmung durch Einsatz der Atemhilfsmuskulatur. Sauerstoff ist ein Arzneimittel und wird nur nach ärztlicher Anordnung dosiert.',
  ['grundlagen'], 'lehrbuch', { case: 'Frau S., 76, COPD, wohnt im 2. Stock. Sie klingelt nachts, weil sie schlecht Luft bekommt.' });

b.mc('kra-13', 2, 'Welche Risikofaktoren begünstigen Herz-Kreislauf-Erkrankungen? (Mehrere richtig)',
  ['Rauchen', 'Bluthochdruck', 'Diabetes mellitus', 'Bewegungsmangel', 'Regelmäßige Bewegung'], [0, 1, 2, 3],
  'Rauchen, Hypertonie, Diabetes, Fettstoffwechselstörungen, Übergewicht und Bewegungsmangel sind klassische Risikofaktoren.',
  ['grundlagen', 'esc-bp-2024'], 'lehrbuch');

b.sc('kra-14', 2, 'Was ist bei Menschen mit Diabetes bei der Fußpflege besonders wichtig?',
  ['Füße täglich auf Verletzungen kontrollieren; keine scharfen Instrumente, Nagelpflege durch Podologie', 'Hornhaut mit einer Rasierklinge entfernen', 'Füße lange in heißem Wasser baden', 'Kleine Wunden ignorieren, da sie von selbst heilen'], 0,
  'Durch Nervenschäden spüren Betroffene Verletzungen oft nicht; Wunden heilen schlecht. Tägliche Inspektion und fachgerechte Fußpflege beugen dem diabetischen Fußsyndrom vor.',
  ['nvl-diabetes', 'grundlagen'], 'lehrbuch');

b.ft('kra-15', 3, 'Fallaufgabe: Beschreibe, welche Beobachtungen du bei Herrn B. (Herzinsuffizienz) im Nachtdienst machst und welche du sofort weitergibst.',
  ['Atemnot, besonders im Liegen; Bedürfnis, erhöht zu schlafen', 'Rasselnde Atmung / Husten', 'Ödeme an Beinen oder Steiß', 'Gewichtsverlauf, Urinmenge', 'Hautfarbe, Unruhe, Puls/Blutdruck soweit delegiert', 'Akute Atemnot oder Brustschmerz: sofort Fachkraft/Notruf', 'Sachliche Dokumentation'],
  'Die Antwort sollte zeigen, dass du typische Verschlechterungszeichen kennst und Dringliches von Nicht-Dringlichem unterscheidest.',
  ['grundlagen'], 'lehrbuch', { case: 'Herr B., 84, Herzinsuffizienz, schläft seit zwei Nächten nur noch im Sessel.' });

export default b.list;
