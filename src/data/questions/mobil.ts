import { builder } from './builder';

const b = builder({ topic: 'mobil', paths: ['aph', 'pfa'], competence: 'KB1', sources: ['dnqp-mobil', 'bgw'] });

b.sc('mob-01', 1, 'Was ist beim Transfer vom Bett in den Rollstuhl vor dem Aufstehen unbedingt zu tun?',
  ['Rollstuhlbremsen feststellen', 'Fußstützen ausklappen und stehen lassen', 'Den Rollstuhl möglichst weit weg stellen', 'Die Person auffordern, schnell zu springen'], 0,
  'Nicht festgestellte Bremsen sind eine häufige Sturzursache. Fußstützen werden weggeklappt, damit niemand stolpert.');

b.sc('mob-02', 2, 'Warum sollte man eine Person mit Halbseitenlähmung nicht unter den Achseln hochziehen?',
  ['Es kann die betroffene Schulter verletzen (Subluxation) und schmerzen', 'Weil es zu lange dauert', 'Weil das Kitzeln stört', 'Weil die Person dann zu schnell steht'], 0,
  'Die Schulter auf der gelähmten Seite ist muskulär kaum gesichert. Unterstützung erfolgt z. B. am Becken/Rumpf nach Kinästhetik- oder Bobath-Prinzipien.',
  ['grundlagen'], 'lehrbuch');

b.mc('mob-03', 2, 'Welche Grundsätze gelten für rückengerechtes Arbeiten? (Mehrere richtig)',
  ['Arbeitshöhe anpassen, z. B. Bett hochfahren', 'Last nah am Körper halten', 'Aus den Beinen arbeiten, Rücken gerade', 'Hilfsmittel nutzen und bei Bedarf zu zweit arbeiten', 'Ruckartig aus der Drehung heben'], [0, 1, 2, 3],
  'Die BGW empfiehlt ergonomisches Arbeiten und Hilfsmittel. Ruckartiges Heben mit Verdrehung gefährdet die Wirbelsäule.');

b.sc('mob-04', 2, 'Was ist der Grundgedanke der Kinästhetik in der Pflege?',
  ['Bewegung gemeinsam gestalten, Eigenbewegung der Person nutzen statt heben', 'Menschen möglichst schnell mit Kraft hochheben', 'Nur passive Bewegungsübungen durchführen', 'Bewegung grundsätzlich vermeiden'], 0,
  'Kinästhetik nutzt Bewegungsmuster und Ressourcen des Menschen. Das schont Pflegende und fördert die Selbstständigkeit.',
  ['grundlagen'], 'lehrbuch');

b.sc('mob-05', 2, 'Wie hilfst du einem Menschen mit Gehunsicherheit auf der Treppe nach oben?',
  ['Du gehst schräg hinter bzw. unterhalb auf der betroffenen/unsicheren Seite', 'Du gehst einige Stufen voraus und wartest oben', 'Du ziehst ihn an der Hand nach oben', 'Du gehst oberhalb und schiebst von vorne'], 0,
  'Beim Treppaufgehen sichert die Begleitperson von unten, beim Hinabgehen ebenfalls unterhalb – also immer auf der „Fallseite“.',
  ['grundlagen'], 'lehrbuch');

b.ma('mob-06', 2, 'Ordne die Hilfsmittel ihrem Einsatz zu.',
  [['Rollator', 'Gangsicherheit bei leichter Unsicherheit, Sitzpause möglich'], ['Rutschbrett', 'Transfer im Sitzen, z. B. Bett ↔ Rollstuhl'], ['Gehbock', 'Stützt beidseitig, wird beim Gehen angehoben'], ['Antirutschsocken', 'Rutschfester Stand ohne Schuhe'], ['Aufstehhilfe / Lifter', 'Transfer bei stark eingeschränkter Stehfähigkeit']],
  'Die Auswahl eines Hilfsmittels erfolgt nach Einschätzung; Assistenzkräfte müssen den sicheren Gebrauch beherrschen.',
  ['grundlagen'], 'lehrbuch', { distractors: ['Ersetzt jede Form der Mobilisation'] });

b.sc('mob-07', 2, 'Was versteht man unter „Mikrolagerung“?',
  ['Kleine Positionsveränderungen, z. B. leichtes Verschieben von Schulter oder Becken, zur Druckentlastung', 'Lagern mit sehr kleinen Kissen', 'Lagerung nur der Finger', 'Mobilisation in den Rollstuhl'], 0,
  'Mikrolagerungen sind besonders nachts nützlich: Sie entlasten Druckstellen, ohne den Schlaf stark zu stören.',
  ['dnqp-dekubitus'], 'lehrbuch');

b.sc('mob-08', 2, 'Ein Bewohner möchte nachts allein zur Toilette gehen, ist aber sturzgefährdet. Was ist eine angemessene Reaktion?',
  ['Mit ihm besprechen, wie er sicher Hilfe rufen kann; Licht, Hilfsmittel und Weg vorbereiten', 'Ihn im Bett fixieren', 'Ihm ein Schlafmittel aus dem Vorrat geben', 'Ihm das Trinken am Abend verbieten'], 0,
  'Selbstbestimmung und Sicherheit müssen abgewogen werden. Freiheitsentziehende Maßnahmen und Medikamente ohne Anordnung sind keine Lösung.',
  ['dnqp-sturz', 'bgb'], 'lehrbuch', { competence: 'KB2' });

b.or('mob-09', 2, 'Bringe die Schritte beim Aufsetzen an die Bettkante über die Seite in eine sinnvolle Reihenfolge.',
  ['Vorhaben erklären, Bett auf passende Höhe bringen', 'Person auf die Seite drehen lassen bzw. dabei unterstützen', 'Beine über die Bettkante bringen', 'Oberkörper mit Unterstützung aufrichten', 'Sitzen stabilisieren, Füße auf dem Boden, nach Schwindel fragen'],
  'Das Aufsetzen über die Seite ist rückenschonend für beide und nutzt die Eigenbewegung.',
  ['grundlagen'], 'lehrbuch');

b.sc('mob-10', 3, 'Welche Aussage zum Expertenstandard „Erhaltung und Förderung der Mobilität“ trifft zu?',
  ['Mobilitätsförderung soll in den Alltag integriert werden, nicht nur als separate Übung', 'Mobilität ist nur Aufgabe der Physiotherapie', 'Bewegung wird nur bei Wunsch von Angehörigen gefördert', 'Der Standard gilt nur für Krankenhäuser'], 0,
  'Der Standard zielt darauf, Mobilität in allen Alltagsaktivitäten zu fördern – z. B. beim Waschen, Anziehen, Gehen zum Essen.');

b.sc('mob-11', 2, 'Eine Bewohnerin klagt beim ersten Aufstehen am Morgen über Schwindel. Was ist richtig?',
  ['Zurück in eine sichere Sitz- oder Liegeposition, kurz warten, Befinden prüfen und weitergeben', 'Weitergehen, der Schwindel vergeht beim Gehen', 'Sie allein stehen lassen und Rollstuhl holen', 'Ihr kaltes Wasser ins Gesicht spritzen'], 0,
  'Orthostatischer Schwindel ist ein Sturzrisiko. Langsames Aufstehen in Etappen hilft; wiederholter Schwindel muss abgeklärt werden.');

b.nu('mob-12', 2, 'Laut Bewegungsplan soll Herr P. alle 3 Stunden umpositioniert werden. Die erste Positionierung ist um 22:00 Uhr. Wie oft wird er bis einschließlich 7:00 Uhr am nächsten Morgen insgesamt positioniert (22:00 mitgezählt)?', 4, 0, 'Mal',
  '22:00, 1:00, 4:00, 7:00 = 4 Positionierungen. Die Intervalle werden individuell festgelegt und dokumentiert – starre Zeiten gelten nicht für alle.',
  ['dnqp-dekubitus'], 'lehrbuch');

b.oral('mob-13', 2, 'Mündlich: Erkläre, wie du die Mobilität eines Menschen im Alltag förderst, ohne ihn zu überfordern.',
  ['Ressourcen und Wünsche kennen (Biografie, Pflegeplanung)', 'Bewegung in Alltagshandlungen einbauen', 'Kleine, erreichbare Ziele', 'Sicherheit: Schuhe, Hilfsmittel, Umgebung', 'Motivation, Lob, Zeit lassen', 'Belastbarkeit beobachten (Atmung, Schmerz, Schwindel)', 'Beobachtungen an die Fachkraft weitergeben'],
  'Prüfende erwarten konkrete Alltagsbeispiele und Begründungen.',
  undefined, 'lehrbuch', { competence: 'KB1' });

b.sc('mob-14', 2, 'Was spricht für den Einsatz eines Lifters beim Transfer?',
  ['Die Person kann nicht stehen und das Gewicht kann nicht rückengerecht übernommen werden', 'Es ist schneller als jede andere Methode', 'Die Person kann sicher allein gehen', 'Er ersetzt die Information der Person'], 0,
  'Technische Hilfen schützen Pflegende und Pflegebedürftige. Bedienung nur nach Einweisung, Gurtauswahl nach Herstellerangaben.');

export default b.list;
