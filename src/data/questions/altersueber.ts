import { builder } from './builder';

/** Altersübergreifende (generalistische) Inhalte – relevant vor allem für die neue Pflegefachassistenz. */
const b = builder({ topic: 'altersueber', paths: ['pfa'], competence: 'KB1' });

b.sc('alt-01', 2, 'Welche Aussage zu Vitalwerten bei Säuglingen im Vergleich zu Erwachsenen ist richtig?',
  ['Puls- und Atemfrequenz sind deutlich höher', 'Puls- und Atemfrequenz sind deutlich niedriger', 'Sie sind genau gleich', 'Säuglinge haben keinen messbaren Puls'], 0,
  'Je jünger das Kind, desto höher sind Herz- und Atemfrequenz. Altersabhängige Referenzwerte stehen in Fachliteratur und Standards der Einrichtung.', ['grundlagen'], 'lehrbuch');

b.sc('alt-02', 2, 'Warum kühlen Säuglinge besonders schnell aus?',
  ['Sie haben im Verhältnis zum Gewicht eine große Körperoberfläche und wenig Fettgewebe', 'Weil ihr Herz langsamer schlägt', 'Weil sie mehr Haare haben', 'Säuglinge kühlen nie aus'], 0,
  'Deshalb: Wärmeverlust bei Pflegemaßnahmen vermeiden, Raum vorwärmen, nur das Nötige aufdecken.', ['grundlagen'], 'lehrbuch');

b.sc('alt-03', 2, 'Womit beginnen in Kinderreanimation geschulte Helfer bei einem leblosen Kind ohne normale Atmung laut ERC 2025?',
  ['Mit 5 initialen Beatmungen, danach 15 : 2', 'Mit 30 Kompressionen ohne Beatmung', 'Mit Abwarten, bis der Notarzt da ist', 'Mit Rückenschlägen'], 0,
  'Bei Kindern ist der Kreislaufstillstand meist Folge eines Atemproblems. Wer nicht in Kinderreanimation geschult ist, kann das Erwachsenenschema 30 : 2 anwenden – Hauptsache, es wird gehandelt.', ['erc-pls-2025'], 'quelle');

b.sc('alt-04', 2, 'Wie kann man Schmerzen bei einem 6-jährigen Kind einschätzen?',
  ['Mit einer altersgerechten Gesichter-Skala und Beobachtung des Verhaltens', 'Nur mit der Numerischen Skala 0–100', 'Gar nicht, Kinder übertreiben', 'Nur durch Befragung der Eltern'], 0,
  'Kinder ab etwa 4 Jahren können oft eine Gesichter-Skala nutzen. Eltern sind wichtige Informanten, aber die Selbstauskunft des Kindes hat Vorrang.', ['dnqp-schmerz'], 'lehrbuch');

b.sc('alt-05', 2, 'Was bedeutet familienorientierte Pflege in der Kinderkrankenpflege?',
  ['Eltern bzw. Bezugspersonen werden einbezogen und angeleitet; ihre Anwesenheit gibt dem Kind Sicherheit', 'Eltern sollen möglichst fernbleiben', 'Nur die Geschwister werden gepflegt', 'Pflege erfolgt ausschließlich durch die Eltern'], 0,
  'Kinder erleben Krankheit im Familiensystem. Information und Anleitung der Eltern ist zentral.', ['grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.sc('alt-06', 3, 'Bei der Körperpflege eines 5-jährigen Kindes im Krankenhaus fallen dir mehrere blaue Flecken unterschiedlichen Alters an Rücken und Oberarmen auf. Was ist richtig?',
  ['Sachlich dokumentieren und umgehend die verantwortliche Pflegefachperson bzw. Leitung informieren; nicht selbst ermitteln', 'Die Eltern direkt beschuldigen', 'Nichts tun, Kinder fallen oft hin', 'Fotos mit dem Privathandy machen'], 0,
  'Hinweise auf Kindeswohlgefährdung werden über die festgelegten Wege der Einrichtung weitergegeben (Kinderschutzkonzept, ärztliche Abklärung). Eigene Ermittlungen oder Vorwürfe können schaden.', ['grundlagen'], 'lehrbuch', { competence: 'KB4' });

b.mc('alt-07', 2, 'Was beobachtest du nach einer Operation im Krankenhaus (als delegierte Aufgaben)? (Mehrere richtig)',
  ['Verband auf Nachblutung', 'Bewusstsein, Puls, Blutdruck nach Anordnung', 'Schmerzen', 'Übelkeit und Erbrechen', 'Haarfarbe'], [0, 1, 2, 3],
  'Postoperative Komplikationen zeigen sich oft früh. Auffälligkeiten sofort weitergeben.', ['grundlagen'], 'lehrbuch');

b.sc('alt-08', 2, 'Was ist in der ambulanten Pflege im Unterschied zum Pflegeheim besonders zu beachten?',
  ['Du bist Gast in der Wohnung; Selbstbestimmung, Hausregeln und Angehörige als Ressource spielen eine große Rolle', 'Hygiene ist unwichtig', 'Du darfst die Wohnung umräumen, wie es praktisch ist', 'Dokumentation entfällt'], 0,
  'In der Häuslichkeit arbeitest du oft allein: gute Beobachtung, Sicherheitsabsprachen und Erreichbarkeit der Fachkraft sind wichtig.', ['grundlagen'], 'lehrbuch');

b.sc('alt-09', 2, 'Ein Jugendlicher (15) mit Typ-1-Diabetes ist im Krankenhaus und schämt sich bei der Körperpflege. Wie reagierst du?',
  ['Intimsphäre wahren, so viel Selbstständigkeit wie möglich ermöglichen, Wünsche (z. B. gleichgeschlechtliche Pflegeperson) erfragen', 'Darauf bestehen, dass du alles übernimmst', 'Die Eltern zur Körperpflege anweisen, ohne ihn zu fragen', 'Das Thema vor dem Mehrbettzimmer besprechen'], 0,
  'Jugendliche haben ein starkes Bedürfnis nach Autonomie und Intimsphäre. Beteiligung erhöht auch die Therapietreue.', ['grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.sc('alt-10', 2, 'Was ist „Leichte Sprache“?',
  ['Eine Form vereinfachter Sprache mit kurzen Sätzen und einfachen Wörtern, u. a. für Menschen mit Lernschwierigkeiten', 'Sprache mit vielen Fachbegriffen', 'Ein Dialekt', 'Gebärdensprache'], 0,
  'Leichte Sprache folgt festen Regeln und hilft, Informationen barrierearm zu vermitteln – z. B. bei Aufklärung über Pflegemaßnahmen.', ['grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.mc('alt-11', 2, 'Was gehört zu einer kultursensiblen Pflege? (Mehrere richtig)',
  ['Religiöse Speisevorschriften erfragen und beachten', 'Wunsch nach gleichgeschlechtlicher Pflegeperson ernst nehmen', 'Bei Sprachbarrieren geeignete Dolmetschhilfen nutzen – nicht minderjährige Kinder', 'Individuell fragen statt von Herkunft auf Wünsche zu schließen', 'Alle Menschen einer Herkunft gleich behandeln'], [0, 1, 2, 3],
  'Kultursensibilität heißt, individuelle Bedürfnisse zu erfragen und Stereotype zu vermeiden.', ['charta', 'grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.ma('alt-12', 2, 'Ordne den Versorgungsbereichen eine typische Pflegesituation zu.',
  [['Stationäre Akutpflege', 'Beobachtung nach einer Hüft-OP im Krankenhaus'], ['Stationäre Langzeitpflege', 'Begleitung einer Bewohnerin mit Demenz im Pflegeheim'], ['Ambulante Pflege', 'Kompressionsstrümpfe anziehen in der Wohnung des Klienten'], ['Pädiatrische Versorgung', 'Unterstützung eines Kindes mit Atemwegsinfekt und seiner Eltern']],
  'Die neue Pflegefachassistenz ist generalistisch: Praxiseinsätze und Prüfung umfassen verschiedene Versorgungsbereiche und Altersstufen.', ['pflfassg', 'brdrs-46-26'], 'lehrbuch');

b.sc('alt-13', 2, 'Was gilt für den mündlichen Teil der Pflegefachassistenzprüfung laut Verordnungsentwurf im Verhältnis zum praktischen Teil?',
  ['Die Fallsituation soll aus einem anderen Versorgungskontext und einer anderen Altersstufe stammen', 'Es ist dieselbe Fallsituation wie im praktischen Teil', 'Es gibt keinen mündlichen Teil', 'Der mündliche Teil betrifft nur Kinder'], 0,
  'So wird die generalistische Ausrichtung geprüft (§ 33 PflFAssAPrV nach BR-Drs. 46/26). Übe deshalb auch Fälle außerhalb der Altenpflege.', ['brdrs-46-26'], 'quelle', { competence: 'KB5' });

b.oral('alt-14', 3, 'Mündlich (komplexe Fallsituation): Ein 8-jähriges Kind mit Asthma wird nach einem Anfall im Krankenhaus betreut, die Mutter ist sehr ängstlich. Beschreibe Beobachtung, Unterstützung, Kommunikation und deine Grenzen.',
  ['Atmung beobachten: Frequenz, Atemgeräusche, Einziehungen, Sprechfähigkeit, Hautfarbe', 'Atemerleichternde Position, Ruhe', 'Kindgerecht erklären, Angst nehmen', 'Mutter einbeziehen, informieren, anleiten', 'Medikamente/Inhalation nur nach Anordnung und Delegation', 'Verschlechterung sofort melden', 'Dokumentation'],
  'Diese Übung entspricht dem Prinzip der PFA-Prüfung: anderer Versorgungsbereich und andere Altersstufe als der eigene Alltag.', ['brdrs-46-26', 'grundlagen'], 'lehrbuch', { competence: 'KB2' });

export default b.list;
