import { builder } from './builder';

const b = builder({ topic: 'delegation', paths: ['aph', 'pfa'], competence: 'KB3', sources: ['grundlagen'] });

b.ma('del-01', 2, 'Ordne die Verantwortungsbereiche bei der Delegation zu.',
  [['Anordnungsverantwortung', 'Wer anordnet bzw. delegiert, verantwortet die richtige Anordnung und Auswahl der Person'], ['Durchführungsverantwortung', 'Wer ausführt, verantwortet die fachgerechte Durchführung'], ['Übernahmeverantwortung', 'Wer übernimmt, muss prüfen, ob er die Aufgabe sicher beherrscht']],
  'Wer eine Aufgabe übernimmt, obwohl er sich nicht sicher fühlt, haftet für Fehler mit (Übernahmeverschulden).',
  undefined, 'lehrbuch', { distractors: ['Verantwortung trägt immer nur die Heimleitung'] });

b.sc('del-02', 2, 'Die Fachkraft bittet dich, eine Insulininjektion zu verabreichen. Du hast das noch nie gemacht und wurdest nicht angeleitet. Was ist richtig?',
  ['Die Übernahme ablehnen, Grund nennen und um Anleitung bitten', 'Es trotzdem versuchen', 'Die Injektion weglassen und nichts sagen', 'Den Bewohner fragen, wie es geht'], 0,
  'Eine Aufgabe darf nur übernehmen, wer sie fachlich beherrscht. Die Ablehnung ist dann sogar Pflicht (Übernahmeverantwortung).', undefined, 'lehrbuch');

b.mc('del-03', 2, 'Welche Tätigkeiten sind nach § 4 Pflegeberufegesetz Pflegefachpersonen vorbehalten? (Mehrere richtig)',
  ['Erhebung und Feststellung des individuellen Pflegebedarfs', 'Organisation, Gestaltung und Steuerung des Pflegeprozesses', 'Analyse, Evaluation, Sicherung und Entwicklung der Pflegequalität', 'Hilfe bei der Körperpflege', 'Anreichen von Mahlzeiten'], [0, 1, 2],
  'Diese Vorbehaltsaufgaben dürfen nicht an Assistenzkräfte delegiert werden. Durchführende Pflege kann dagegen delegiert werden.',
  ['pflbg'], 'quelle');

b.sc('del-04', 2, 'Was bedeutet „Remonstration“?',
  ['Begründeter Einspruch gegen eine Anweisung, die man für fehlerhaft oder gefährlich hält', 'Eine Wiederholung der Prüfung', 'Das Entfernen einer Wunde', 'Eine Fortbildung'], 0,
  'Wer eine Anweisung für falsch hält, muss Bedenken äußern – möglichst nachweisbar – und darf an offensichtlich gefährdenden oder rechtswidrigen Handlungen nicht mitwirken.', undefined, 'lehrbuch');

b.sc('del-05', 2, 'Was gehört zu einer korrekten Delegation durch die Pflegefachkraft?',
  ['Klare Aufgabe, Prüfung der Kompetenz, Erreichbarkeit für Rückfragen und Kontrolle', 'Ein kurzer Zuruf im Vorbeigehen', 'Delegation an die Person, die gerade frei ist – egal welche Qualifikation', 'Delegation ohne Information über Besonderheiten'], 0,
  'Die delegierende Fachkraft wählt geeignete Personen aus, informiert, bleibt erreichbar und überprüft stichprobenartig.', undefined, 'lehrbuch');

b.sc('del-06', 3, 'Nachts klagt ein Bewohner über neu aufgetretene, starke Brustschmerzen. Die Fachkraft ist im anderen Wohnbereich. Was tust du?',
  ['Notruf 112 und sofort Fachkraft informieren – im Notfall nicht auf Rückmeldung warten', 'Abwarten, bis die Fachkraft Zeit hat', 'Ihm eine Schmerztablette geben', 'Ihn bitten, sich zu beruhigen und zu schlafen'], 0,
  'Bei lebensbedrohlichen Situationen ist jeder verpflichtet, Hilfe zu holen. Die Kompetenzgrenze betrifft Diagnostik und Therapie, nicht den Notruf.',
  ['erc-fa-2025', 'stgb'], 'lehrbuch', { case: 'Nachtdienst, zwei Wohnbereiche, eine Pflegefachkraft und eine Pflegehelferin.' });

b.sc('del-07', 2, 'Welche Tätigkeit gehört grundsätzlich NICHT in den Aufgabenbereich einer Pflegehilfskraft – auch nicht auf Bitte von Angehörigen?',
  ['Die Dosis eines ärztlich verordneten Medikaments eigenständig ändern', 'Bei der Körperpflege unterstützen', 'Beobachtungen weitergeben', 'Getränke anbieten und Trinkmenge erfassen'], 0,
  'Therapieentscheidungen trifft der Arzt. Assistenzkräfte führen nur angeordnete und delegierte Maßnahmen durch.', undefined, 'lehrbuch');

b.sc('del-08', 2, 'Nach dem PflFAssG arbeiten Pflegefachassistenzpersonen vor allem in welchen Pflegesituationen eigenständig?',
  ['In nicht komplexen bzw. stabilen Pflegesituationen im Rahmen der Pflegeplanung der Pflegefachperson', 'In allen Situationen ohne Beteiligung von Fachpersonen', 'Ausschließlich in der Intensivpflege', 'Nur in der Verwaltung'], 0,
  'Das Ausbildungsziel (§ 4 PflFAssG) und die PflFAssAPrV beziehen sich auf geplante Pflegeprozesse in nicht komplexen Situationen. Komplexe Situationen steuert die Pflegefachperson.',
  ['pflfassg', 'brdrs-46-26'], 'lehrbuch', { paths: ['pfa'] });

b.sc('del-09', 2, 'Du hast eine delegierte Blutzuckermessung durchgeführt und einen sehr hohen Wert gemessen. Was ist deine Aufgabe?',
  ['Wert dokumentieren und sofort an die Pflegefachkraft weitergeben', 'Selbst die Insulindosis erhöhen', 'Den Wert verwerfen und morgen neu messen', 'Dem Bewohner Zucker verbieten'], 0,
  'Messen ist delegierbar; Bewertung und Therapieentscheidung liegen bei Fachkraft bzw. Arzt (ggf. nach festgelegtem Schema).',
  ['nvl-diabetes'], 'lehrbuch');

b.sc('del-10', 2, 'Welche Aussage zur Rolle der Assistenzkraft im Pflegeprozess ist richtig?',
  ['Sie liefert Beobachtungen und führt geplante Maßnahmen durch; Planung und Evaluation verantwortet die Fachperson', 'Sie plant und evaluiert eigenständig', 'Sie hat mit dem Pflegeprozess nichts zu tun', 'Sie darf die Pflegeplanung ändern, wenn sie anderer Meinung ist'], 0,
  'Beobachtungen der Assistenz sind für eine gute Pflegeplanung unverzichtbar – gerade im Nachtdienst.', ['pflbg'], 'lehrbuch');

b.sc('del-11', 3, 'Eine Kollegin bittet dich, Medikamente abzuzeichnen, die sie selbst verabreicht hat, weil sie keine Zeit hat. Was tust du?',
  ['Ablehnen – abzeichnen darf nur, wer die Maßnahme selbst durchgeführt hat', 'Abzeichnen, um ihr zu helfen', 'Später abzeichnen, wenn sie es bestätigt', 'Ihren Namen statt deinem eintragen'], 0,
  'Die Unterschrift belegt die eigene Durchführung. Fremd abzuzeichnen ist eine Falschdokumentation.', undefined, 'lehrbuch', { competence: 'KB4' });

b.or('del-12', 2, 'Bringe die Schritte bei einer übernommenen delegierten Maßnahme in eine sinnvolle Reihenfolge.',
  ['Auftrag, Anordnung und Besonderheiten klären', 'Eigene Kompetenz prüfen, ggf. Anleitung einfordern', 'Maßnahme fachgerecht durchführen', 'Reaktion der Person beobachten', 'Dokumentieren und Auffälligkeiten an die Fachkraft rückmelden'],
  'Klarheit vor Beginn und Rückmeldung danach schließen den Kreis der Delegation.', undefined, 'lehrbuch');

b.ft('del-13', 2, 'Erkläre an einem Beispiel aus deiner Praxis (anonymisiert), wo die Grenze deiner Zuständigkeit liegt und wie du sie gegenüber Bewohner:innen oder Angehörigen freundlich, aber klar vertrittst.',
  ['Konkretes Beispiel mit Grenze (z. B. Medikamentenfrage, Diagnosefrage, Pflegeplanung)', 'Begründung der Grenze (Recht, Qualifikation, Sicherheit)', 'Freundliche Formulierung mit Lösungsangebot („Ich frage die Fachkraft / den Arzt.“)', 'Weitergabe und Dokumentation', 'Reflexion des eigenen Handelns'],
  'Klare Grenzen schützen Pflegebedürftige und dich selbst.', undefined, 'lehrbuch', { competence: 'KB5' });

b.oral('del-14', 3, 'Mündlich: Mit langer Berufserfahrung kannst du vieles. Warum ist es trotzdem wichtig, dich an Delegationsgrenzen zu halten? Wie gehst du mit Situationen um, in denen du dir mehr zutraust, als du darfst?',
  ['Rechtliche Grenzen (Vorbehaltsaufgaben, ärztliche Anordnung)', 'Haftung und Übernahmeverantwortung', 'Erfahrung als Ressource: frühes Erkennen, gute Beobachtung', 'Beobachtungen offen einbringen, Vorschläge machen statt eigenmächtig handeln', 'Weiterqualifizierung (z. B. Pflegefachassistenz) als legaler Weg zu mehr Verantwortung'],
  'Prüfende schätzen Reflexion der eigenen Rolle; Berufserfahrung soll sichtbar, aber nicht als Begründung für Grenzüberschreitungen genutzt werden.', ['pflbg', 'pflfassg'], 'lehrbuch');

export default b.list;
