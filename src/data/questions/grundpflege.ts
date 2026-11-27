import { builder } from './builder';

const b = builder({ topic: 'grundpflege', paths: ['aph', 'pfa'], competence: 'KB1' });

b.sc('gru-01', 1, 'In welche Richtung wird bei Frauen die Intimpflege durchgeführt?',
  ['Von vorne nach hinten (von der Scham Richtung After)', 'Von hinten nach vorne', 'Kreisförmig', 'Die Richtung ist egal'], 0,
  'So werden keine Darmkeime in Richtung Harnröhre verschleppt – wichtige Prophylaxe gegen Harnwegsinfekte.');

b.sc('gru-02', 2, 'Herr L. hat eine Halbseitenlähmung rechts. Welchen Arm ziehst du beim Anziehen eines Hemdes zuerst an?',
  ['Den betroffenen rechten Arm', 'Den gesunden linken Arm', 'Beide gleichzeitig', 'Egal, Hauptsache schnell'], 0,
  'Merkregel: Anziehen mit der betroffenen Seite beginnen, Ausziehen mit der gesunden Seite beginnen. So muss der betroffene Arm am wenigsten bewegt werden.');

b.sc('gru-03', 2, 'Ein Bewohner nimmt ein blutverdünnendes Medikament. Wie wird er bevorzugt rasiert?',
  ['Mit einem Elektrorasierer', 'Mit einer Nassrasierklinge', 'Gar nicht', 'Mit einer Schere'], 0,
  'Unter Antikoagulation können kleine Schnitte stark bluten. Der Elektrorasierer reduziert das Verletzungsrisiko. Rasierer sind personengebunden.');

b.mc('gru-04', 2, 'Was gehört zu einer fachgerechten Mundpflege bei einem Menschen mit Zahnprothese? (Mehrere richtig)',
  ['Prothese herausnehmen und außerhalb des Mundes reinigen', 'Mundschleimhaut auf Druckstellen, Beläge und Entzündungen beobachten', 'Restzähne und Zahnfleisch reinigen', 'Prothese über Nacht nach Absprache trocken oder in Pflegelösung aufbewahren, wie es der Mensch gewohnt ist', 'Prothese mit kochendem Wasser sterilisieren'], [0, 1, 2, 3],
  'Der Expertenstandard Mundgesundheit betont Einschätzung, Reinigung und Beobachtung. Kochendes Wasser kann die Prothese verformen.',
  ['dnqp-mund'], 'lehrbuch');

b.sc('gru-05', 2, 'Was ist das wichtigste Prinzip der aktivierenden Pflege?',
  ['So viel Hilfe wie nötig, so wenig wie möglich – Ressourcen nutzen', 'Alles für den Menschen erledigen, damit es schneller geht', 'Nur dann helfen, wenn Angehörige dabei sind', 'Möglichst viele Hilfsmittel einsetzen'], 0,
  'Aktivierende Pflege erhält und fördert Selbstständigkeit. Sie braucht oft mehr Zeit, schützt aber vor Abhängigkeit und Funktionsverlust.',
  ['sgb11', 'grundlagen'], 'lehrbuch');

b.sc('gru-06', 2, 'Welche Wassertemperatur ist für eine Ganzkörperwaschung in der Regel angenehm und sicher?',
  ['Etwa 37–40 °C, vorher mit Thermometer oder Ellenbogen prüfen und Wunsch erfragen', 'Möglichst heiß, über 45 °C', 'Kaltes Wasser unter 20 °C', 'Die Temperatur spielt keine Rolle'], 0,
  'Ältere Menschen und Menschen mit Sensibilitätsstörungen (z. B. Diabetes) spüren Hitze schlechter – Verbrühungsgefahr. Wünsche und Gewohnheiten berücksichtigen.',
  ['grundlagen'], 'lehrbuch');

b.or('gru-07', 2, 'Bringe die Schritte einer Ganzkörperwaschung im Bett in eine hygienisch sinnvolle Reihenfolge.',
  ['Information, Einverständnis, Material richten, Hände desinfizieren', 'Gesicht (Augen von außen nach innen)', 'Arme und Achseln, Oberkörper', 'Beine und Füße', 'Rücken', 'Intimbereich zuletzt, mit frischem Wasser bzw. Waschlappen nach Hygieneplan'],
  'Von „sauber“ nach „unrein“ arbeiten. Eigene Wünsche und Ressourcen des Menschen haben Vorrang; der Intimbereich wird bei Selbstständigkeit selbst gewaschen.',
  ['grundlagen', 'krinko-hh'], 'lehrbuch');

b.sc('gru-08', 2, 'Was ist das Ziel der Basalen Stimulation?',
  ['Wahrnehmung, Kommunikation und Bewegung bei Menschen mit stark eingeschränkter Wahrnehmung fördern', 'Muskelkraft durch Gerätetraining steigern', 'Medikamente einsparen', 'Schlaf durch Licht unterdrücken'], 0,
  'Basale Stimulation nach Fröhlich/Bienstein nutzt z. B. somatische, vestibuläre und vibratorische Angebote, etwa als belebende oder beruhigende Waschung.');

b.sc('gru-09', 1, 'Wie werden die Augen bei der Augenpflege gereinigt?',
  ['Vom äußeren zum inneren Augenwinkel, für jedes Auge eine eigene Kompresse', 'Vom inneren zum äußeren Winkel mit derselben Kompresse', 'Mit Seife', 'Gar nicht, das ist ärztliche Aufgabe'], 0,
  'Von außen nach innen folgt dem Tränenfluss Richtung Tränenkanal. Getrennte Tupfer verhindern die Keimverschleppung von einem Auge ins andere.',
  ['grundlagen'], 'lehrbuch');

b.sc('gru-10', 2, 'Welche Hautpflege ist bei sehr trockener Altershaut eher geeignet?',
  ['Rückfettende Produkte (Wasser-in-Öl), sparsam Seife verwenden', 'Alkoholhaltige Lotionen täglich', 'Häufiges heißes Baden', 'Puder auf trockene Stellen'], 0,
  'Alkohol, heißes Wasser und viel Seife trocknen die Haut zusätzlich aus. W/O-Präparate fetten zurück.',
  ['grundlagen', 'bgw'], 'lehrbuch');

b.mc('gru-11', 2, 'Was beobachtest du während der Körperpflege? (Mehrere richtig)',
  ['Hautzustand: Rötungen, Verletzungen, Ödeme', 'Beweglichkeit und Schmerzen', 'Stimmung und Orientierung', 'Atmung und Belastbarkeit', 'Nur die Sauberkeit der Bettwäsche'], [0, 1, 2, 3],
  'Die Körperpflege ist eine der wichtigsten Gelegenheiten zur Krankenbeobachtung. Auffälligkeiten werden dokumentiert und weitergegeben.');

b.sc('gru-12', 2, 'Ein Bewohner lehnt heute die Dusche ab. Wie reagierst du?',
  ['Ablehnung respektieren, nach Gründen fragen, Alternativen anbieten und dokumentieren', 'Ihn trotzdem unter die Dusche bringen, Hygiene geht vor', 'Ihm drohen, dass es kein Frühstück gibt', 'Ohne Information der Kollegen einfach weglassen'], 0,
  'Körperpflege gegen den Willen ist ein Eingriff in die Selbstbestimmung. Gründe (Angst, Kälte, Schmerzen, Scham) erkunden, später erneut anbieten, Team informieren.',
  ['charta', 'grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.sc('gru-13', 1, 'Warum sollen Fingernägel bei Menschen mit Diabetes nicht mit spitzen Scheren gekürzt werden?',
  ['Kleine Verletzungen können wegen schlechter Wundheilung und Sensibilitätsstörung gefährlich werden', 'Weil die Nägel dann schneller wachsen', 'Weil das den Blutzucker erhöht', 'Das ist bei Diabetes kein Problem'], 0,
  'Nagelpflege an den Füßen gehört bei Diabetes in die Hände der Podologie; an den Händen vorsichtig feilen statt schneiden.',
  ['nvl-diabetes', 'grundlagen'], 'lehrbuch');

b.ft('gru-14', 3, 'Fallaufgabe: Beschreibe, wie du die morgendliche Körperpflege bei Frau K. (Hemiparese rechts, kann mit Anleitung vieles selbst) gestaltest und ihre Selbstständigkeit förderst.',
  ['Information, Einverständnis, Wünsche und Gewohnheiten erfragen', 'Am Waschbecken sitzend, wenn möglich', 'Material auf der gesunden Seite anordnen bzw. nach Konzept', 'Anleiten statt übernehmen; Zeit lassen', 'Betroffene Seite einbeziehen und schützen (Schulter)', 'Anziehen: betroffene Seite zuerst', 'Haut beobachten, Sturzprophylaxe', 'Dokumentation von Ressourcen und Hilfebedarf'],
  'Eine gute Antwort verbindet Sicherheit, Selbstständigkeit und Würde und begründet die Schritte.',
  ['dnqp-mobil', 'grundlagen'], 'lehrbuch', { case: 'Frau K., 81, Schlaganfall vor drei Monaten, Halbseitenlähmung rechts, Rechtshänderin.' });

export default b.list;
