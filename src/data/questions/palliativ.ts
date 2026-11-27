import { builder } from './builder';

const b = builder({ topic: 'palliativ', paths: ['aph', 'pfa'], competence: 'KB1', sources: ['s3-palliativ'] });

b.sc('pal-01', 1, 'Was ist das vorrangige Ziel der Palliativpflege?',
  ['Lebensqualität erhalten und Leiden lindern, wenn keine Heilung mehr möglich ist', 'Das Leben um jeden Preis verlängern', 'Den Tod beschleunigen', 'Möglichst viele Untersuchungen durchführen'], 0,
  'Palliative Care orientiert sich an den Wünschen der Person und berücksichtigt körperliche, psychische, soziale und spirituelle Bedürfnisse.', undefined, 'lehrbuch');

b.mc('pal-02', 2, 'Welche Zeichen können auf die letzte Lebensphase (Sterbephase) hindeuten? (Mehrere richtig)',
  ['Zunehmende Schläfrigkeit und Rückzug', 'Veränderte Atmung mit Pausen', 'Kühle, marmorierte Haut an Armen und Beinen', 'Nachlassendes Interesse an Essen und Trinken', 'Plötzlich deutlich steigender Appetit über Wochen'], [0, 1, 2, 3],
  'Diese Veränderungen sind Teil des Sterbeprozesses. Angehörige brauchen Erklärung und Begleitung.', undefined, 'lehrbuch');

b.sc('pal-03', 2, 'Ein sterbender Mensch hat einen sehr trockenen Mund, trinkt aber kaum noch. Was hilft am meisten gegen das Durstgefühl?',
  ['Regelmäßige, behutsame Mundpflege und Befeuchtung – gern mit Lieblingsgetränken', 'Große Mengen Flüssigkeit anreichen', 'Gar nichts, Durst spüren Sterbende nicht', 'Den Mund mit Zitronenstäbchen austrocknen'], 0,
  'Das Durstgefühl Sterbender hängt vor allem mit Mundtrockenheit zusammen. Mundpflege lindert es besser als forciertes Trinken, das Aspiration fördern kann.', ['s3-palliativ', 'dnqp-mund'], 'lehrbuch');

b.sc('pal-04', 2, 'Was hilft einem palliativ versorgten Menschen bei Atemnot neben der ärztlich angeordneten Therapie?',
  ['Oberkörperhochlage, Ruhe ausstrahlen, Fenster öffnen bzw. kühler Luftzug (z. B. Handventilator) im Gesicht', 'Flachlagerung und Zimmer abdunkeln', 'Ihn allein lassen, damit er sich beruhigt', 'Schnell und viel reden'], 0,
  'Ein Luftzug im Gesicht kann Atemnot lindern. Anwesenheit und Ruhe nehmen Angst, die Atemnot verstärkt.', undefined, 'lehrbuch');

b.sc('pal-05', 2, 'Was versteht man unter „Total Pain“ nach Cicely Saunders?',
  ['Schmerz hat körperliche, psychische, soziale und spirituelle Dimensionen', 'Schmerz, der nur mit Morphin behandelt werden kann', 'Die stärkste Stufe auf der Schmerzskala', 'Schmerz am ganzen Körper'], 0,
  'Das Konzept ist eine Grundlage der Hospizbewegung: Leiden ist mehr als körperlicher Schmerz.', ['grundlagen'], 'lehrbuch');

b.sc('pal-06', 2, 'Angehörige sind beunruhigt durch ein brodelndes Atemgeräusch (Rasselatmung) bei ihrer sterbenden Mutter. Was ist hilfreich?',
  ['Erklären, dass das Geräusch durch Sekret entsteht und die Sterbende meist nicht belastet; Lagerung verändern; Fachkraft einbeziehen', 'Sofort tief absaugen, damit es aufhört', 'Den Angehörigen raten, den Raum zu verlassen', 'Viel Flüssigkeit anbieten'], 0,
  'Routinemäßiges Absaugen ist belastend und meist nicht hilfreich. Seitenlage oder Oberkörperhochlage und ärztlich angeordnete Medikamente können helfen.', undefined, 'lehrbuch');

b.sc('pal-07', 2, 'Was ist die SAPV?',
  ['Spezialisierte ambulante Palliativversorgung für Menschen mit besonders aufwendigem Versorgungsbedarf, auch im Pflegeheim', 'Eine Pflegestufe', 'Ein Hospiz für Kinder', 'Eine Krankenhausabteilung'], 0,
  'Der Anspruch ist in § 37b SGB V geregelt. Sie wird ärztlich verordnet und kann auch in stationären Pflegeeinrichtungen erbracht werden.', ['sgb5'], 'quelle');

b.or('pal-08', 2, 'Elisabeth Kübler-Ross beschrieb Phasen im Umgang mit dem nahenden Tod. Bringe sie in die von ihr beschriebene Reihenfolge.',
  ['Nicht-wahrhaben-Wollen', 'Zorn', 'Verhandeln', 'Depression', 'Zustimmung (Akzeptanz)'],
  'Die Phasen laufen nicht zwingend nacheinander ab und können wiederkehren. Sie helfen, Reaktionen zu verstehen, ohne Menschen einzuordnen.', ['grundlagen'], 'lehrbuch');

b.sc('pal-09', 2, 'Ein Bewohner ist in der Nacht verstorben. Wer stellt den Tod fest?',
  ['Ein Arzt / eine Ärztin im Rahmen der Leichenschau', 'Die Pflegehilfskraft', 'Die Angehörigen', 'Der Bestatter'], 0,
  'Pflegende stellen keine Todesfeststellung. Sie informieren nach Hausstandard Fachkraft und Arzt und begleiten die Angehörigen.', ['grundlagen'], 'lehrbuch', { competence: 'KB3' });

b.mc('pal-10', 2, 'Was gehört zu einer würdevollen Versorgung eines verstorbenen Menschen? (Mehrere richtig)',
  ['Kulturelle und religiöse Wünsche beachten', 'Angehörigen Zeit zum Abschied geben', 'Den Körper respektvoll lagern und herrichten', 'Den Raum ruhig gestalten, z. B. Kerze, Fenster öffnen nach Wunsch', 'Schmuck ohne Absprache entfernen und verwahren'], [0, 1, 2, 3],
  'Rituale variieren stark. Wertsachen werden nach Hausstandard und Absprache mit Angehörigen dokumentiert und übergeben.', ['grundlagen'], 'lehrbuch');

b.sc('pal-11', 2, 'Eine sterbende Bewohnerin hat in ihrer Patientenverfügung festgelegt, dass sie keine Krankenhauseinweisung möchte. Ihr Sohn fordert nachts einen Rettungswagen. Was ist richtig?',
  ['Der festgelegte Wille gilt; Fachkraft bzw. Bereitschaftsarzt einbeziehen und den Sohn begleiten', 'Der Wunsch des Sohnes hat immer Vorrang', 'Die Patientenverfügung ist nachts ungültig', 'Ohne Rücksprache selbst entscheiden'], 0,
  'Eine auf die Situation zutreffende Patientenverfügung ist verbindlich (§ 1827 BGB). Konflikte mit Angehörigen werden von Fachkraft/Arzt begleitet; bei akuter Unklarheit gilt der Notfallgrundsatz.', ['bgb'], 'lehrbuch', { competence: 'KB4', case: 'Frau H., 91, palliative Situation, Patientenverfügung liegt vor.' });

b.ft('pal-12', 3, 'Beschreibe, wie du als Nachtwache einen sterbenden Menschen und seine Angehörigen begleitest.',
  ['Regelmäßige Anwesenheit, niemand stirbt allein, wenn gewünscht', 'Symptome beobachten (Unruhe, Atemnot, Schmerz) und weitergeben', 'Mundpflege, Lagerung nach Wohlbefinden', 'Angehörige informieren, einbeziehen, Pausen ermöglichen', 'Wünsche, Rituale, Spiritualität beachten', 'Eigene Grenzen wahrnehmen, Unterstützung im Team suchen'],
  'Eine gute Antwort verbindet Symptomlinderung, Kommunikation und Selbstfürsorge.', undefined, 'lehrbuch');

b.oral('pal-13', 3, 'Mündlich: Ein Bewohner fragt dich nachts: „Muss ich jetzt sterben?“ Wie reagierst du?',
  ['Nicht ausweichen, aber auch keine Prognose stellen', 'Nachfragen, was ihn bewegt („Was beschäftigt Sie gerade?“)', 'Gefühle aushalten, da bleiben, Nähe anbieten', 'Ehrlichkeit: Grenzen des eigenen Wissens benennen', 'Angebote: Seelsorge, Angehörige, Arztgespräch vermitteln', 'Weitergabe an Fachkraft, Dokumentation'],
  'Prüfende achten auf Haltung, Ehrlichkeit und Kenntnis der eigenen Rolle.', undefined, 'lehrbuch', { competence: 'KB2' });

b.sc('pal-14', 2, 'Was unterscheidet ein stationäres Hospiz von einem Pflegeheim?',
  ['Es ist auf Menschen in der letzten Lebensphase mit besonderem palliativem Versorgungsbedarf spezialisiert', 'Es nimmt nur Kinder auf', 'Dort wird nicht gepflegt', 'Es ist eine Rehaklinik'], 0,
  'Hospize bieten spezialisierte palliative Pflege und Begleitung. Palliative Versorgung findet aber auch im Pflegeheim und zu Hause statt.', ['grundlagen'], 'lehrbuch');

export default b.list;
