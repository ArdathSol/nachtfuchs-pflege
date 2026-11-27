import { builder } from './builder';

const b = builder({ topic: 'recht', paths: ['aph', 'pfa'], competence: 'KB4', verification: 'quelle' });

b.sc('rec-01', 2, 'Gilt die Schweigepflicht auch für Pflegehilfskräfte?',
  ['Ja – u. a. als mitwirkende Personen nach § 203 StGB und aus dem Arbeitsvertrag', 'Nein, nur für Ärzte', 'Nur für examinierte Pflegefachkräfte', 'Nur während der Arbeitszeit'], 0,
  '§ 203 StGB erfasst auch Personen, die an der beruflichen Tätigkeit von Berufsgeheimnisträgern mitwirken. Die Schweigepflicht gilt auch nach Dienstende und nach Ende des Arbeitsverhältnisses.',
  ['stgb']);

b.sc('rec-02', 2, 'Ein Bettgitter wird bei einer Bewohnerin regelmäßig hochgezogen, damit sie nachts nicht aufsteht. Sie ist nicht einwilligungsfähig. Was ist rechtlich erforderlich?',
  ['Einwilligung der Betreuerin/des Bevollmächtigten und Genehmigung des Betreuungsgerichts', 'Nur die Zustimmung der Tochter ohne Vollmacht', 'Nur eine mündliche Anweisung der Nachtwache', 'Nichts, Bettgitter sind keine Freiheitsentziehung'], 0,
  'Regelmäßige oder länger dauernde freiheitsentziehende Maßnahmen in Einrichtungen (mechanisch, durch Medikamente oder anders) brauchen nach § 1831 Abs. 4 BGB die Genehmigung des Betreuungsgerichts. Vorher sind Alternativen zu prüfen.',
  ['bgb'], 'quelle', { case: 'Frau D., 87, fortgeschrittene Demenz, hat eine gerichtlich bestellte Betreuerin.' });

b.mc('rec-03', 2, 'Welche Maßnahmen können freiheitsentziehend sein? (Mehrere richtig)',
  ['Bauchgurt im Rollstuhl', 'Beidseitig hochgezogene Bettgitter', 'Ein Tisch vor dem Rollstuhl, den die Person nicht selbst entfernen kann', 'Gezielte Gabe von Beruhigungsmitteln, um die Bewegung einzuschränken', 'Ein Niedrigbett mit Sturzmatte'], [0, 1, 2, 3],
  'Entscheidend ist, ob die Person an der Fortbewegung gehindert wird. Niedrigbett und Sturzmatte sind typische Alternativen ohne Freiheitsentzug.',
  ['bgb', 'dnqp-sturz'], 'lehrbuch');

b.sc('rec-04', 2, 'Was regelt eine Patientenverfügung?',
  ['Den im Voraus schriftlich festgelegten Willen zu bestimmten medizinischen Maßnahmen für den Fall der Einwilligungsunfähigkeit', 'Die Verteilung des Erbes', 'Wer die Wohnung kündigen darf', 'Welche Pflegestufe jemand bekommt'], 0,
  'Die Patientenverfügung (§ 1827 BGB) muss von einer volljährigen, einwilligungsfähigen Person schriftlich verfasst sein. Sie ist für alle Beteiligten verbindlich, wenn sie auf die Situation zutrifft.',
  ['bgb']);

b.ma('rec-05', 2, 'Ordne die Begriffe zu.',
  [['Vorsorgevollmacht', 'Eine selbst bevollmächtigte Person handelt bei Bedarf für mich'], ['Rechtliche Betreuung', 'Vom Betreuungsgericht bestellte Person für festgelegte Aufgabenbereiche'], ['Patientenverfügung', 'Schriftlicher Wille zu medizinischen Maßnahmen'], ['Ehegatten-Notvertretungsrecht', 'Befristete Vertretung in Gesundheitsangelegenheiten durch Ehepartner']],
  'Seit 2023 können sich Ehegatten nach § 1358 BGB in Gesundheitsangelegenheiten für höchstens sechs Monate gegenseitig vertreten, wenn einer nicht entscheiden kann.',
  ['bgb'], 'quelle', { distractors: ['Testament für das Vermögen'] });

b.sc('rec-06', 2, 'Du wäschst einen Bewohner gegen seinen erklärten Willen. Welcher Straftatbestand kann damit berührt sein?',
  ['Körperverletzung bzw. Nötigung', 'Diebstahl', 'Urkundenfälschung', 'Hausfriedensbruch'], 0,
  'Pflegerische Eingriffe in die körperliche Integrität brauchen eine Einwilligung. Gegen den Willen einer einwilligungsfähigen Person ist das grundsätzlich unzulässig.',
  ['stgb'], 'lehrbuch');

b.sc('rec-07', 2, 'Wie lange muss die ununterbrochene Ruhezeit nach Ende der täglichen Arbeitszeit grundsätzlich mindestens sein?',
  ['11 Stunden', '6 Stunden', '8 Stunden', '24 Stunden'], 0,
  '§ 5 ArbZG: mindestens 11 Stunden. In Krankenhäusern und Pflegeeinrichtungen kann sie um bis zu eine Stunde verkürzt werden, wenn das ausgeglichen wird.',
  ['arbzg']);

b.sc('rec-08', 2, 'Was gilt nach dem Arbeitszeitgesetz als „Nachtzeit“?',
  ['Die Zeit von 23 bis 6 Uhr', 'Die Zeit von 20 bis 8 Uhr', 'Die Zeit von 0 bis 4 Uhr', 'Jede Arbeit nach 18 Uhr'], 0,
  '§ 2 Abs. 3 ArbZG. Nachtarbeit ist Arbeit, die mehr als zwei Stunden der Nachtzeit umfasst. Nachtarbeitnehmer haben u. a. Anspruch auf arbeitsmedizinische Untersuchung (§ 6 ArbZG).',
  ['arbzg']);

b.sc('rec-09', 2, 'Ein Mann bricht im Supermarkt zusammen. Du gehst weiter, weil du keinen Dienst hast. Welcher Tatbestand kann erfüllt sein?',
  ['Unterlassene Hilfeleistung (§ 323c StGB)', 'Körperverletzung im Amt', 'Es ist nicht strafbar, weil du privat bist', 'Nur eine Ordnungswidrigkeit'], 0,
  'Jede Person muss bei Unglücksfällen zumutbare Hilfe leisten, z. B. Notruf und Erste Hilfe – unabhängig vom Beruf.',
  ['stgb']);

b.sc('rec-10', 2, 'In welchem Gesetz sind die Pflegegrade 1 bis 5 geregelt?',
  ['Im SGB XI (Soziale Pflegeversicherung)', 'Im Strafgesetzbuch', 'Im Arbeitszeitgesetz', 'Im Infektionsschutzgesetz'], 0,
  'Die Pflegegrade nach § 15 SGB XI richten sich nach der Schwere der Beeinträchtigung der Selbstständigkeit. Die Begutachtung erfolgt durch den Medizinischen Dienst bzw. bei Privatversicherten durch Medicproof.',
  ['sgb11']);

b.sc('rec-11', 3, 'Eine Bewohnerin will mit Demenz und Weglaufgefahr nachts in Hausschuhen bei Frost das Haus verlassen. Du hältst sie kurz an der Tür auf und begleitest sie zurück. Wie ist das rechtlich einzuordnen?',
  ['Als kurzfristige Maßnahme zur Abwehr einer akuten Gefahr regelmäßig gerechtfertigt (Notstand); dokumentieren und informieren', 'Immer eine strafbare Freiheitsberaubung', 'Nur mit vorheriger gerichtlicher Genehmigung erlaubt', 'Rechtlich irrelevant, da Pflegekräfte alles dürfen'], 0,
  'In akuter Gefahr kann ein kurzes Eingreifen nach § 34 StGB gerechtfertigt sein. Wiederholt es sich regelmäßig, braucht es eine Lösung im Team und ggf. eine gerichtliche Genehmigung.',
  ['stgb', 'bgb'], 'lehrbuch', { competence: 'KB4' });

b.sc('rec-12', 2, 'Wer darf ab 2027 die Berufsbezeichnung „Pflegefachassistentin“ bzw. „Pflegefachassistent“ führen?',
  ['Nur wer eine Erlaubnis nach dem Pflegefachassistenzgesetz hat', 'Jede Person mit fünf Jahren Pflegeerfahrung', 'Jede Pflegehilfskraft, die es möchte', 'Nur Pflegefachkräfte mit Studium'], 0,
  'Die Berufsbezeichnung ist nach § 1 PflFAssG geschützt. Für bisherige landesrechtliche Abschlüsse gibt es Übergangsregeln (u. a. § 50 PflFAssG).',
  ['pflfassg'], 'quelle', { paths: ['pfa'] });

b.sc('rec-13', 2, 'Welche Daten gelten nach der DSGVO als besonders schützenswert?',
  ['Gesundheitsdaten', 'Die Farbe des Dienstautos', 'Der Speiseplan der Einrichtung', 'Öffnungszeiten der Verwaltung'], 0,
  'Art. 9 DSGVO nennt u. a. Gesundheitsdaten, genetische Daten und religiöse Überzeugungen als besondere Kategorien personenbezogener Daten.',
  ['dsgvo']);

b.ma('rec-14', 2, 'Ordne die Haftungsarten zu.',
  [['Strafrechtliche Haftung', 'Staat verfolgt eine Straftat, z. B. fahrlässige Körperverletzung'], ['Zivilrechtliche Haftung', 'Schadenersatz bzw. Schmerzensgeld an Geschädigte'], ['Arbeitsrechtliche Folgen', 'Abmahnung oder Kündigung durch den Arbeitgeber']],
  'Ein Pflegefehler kann alle drei Ebenen betreffen. Sorgfalt, Kompetenzgrenzen und Dokumentation schützen.',
  ['grundlagen'], 'lehrbuch', { distractors: ['Haftung des Bewohners für Pflegefehler'] });

b.oral('rec-15', 3, 'Mündlich: Erkläre an einem Beispiel aus dem Nachtdienst den Unterschied zwischen dem Schutz eines Menschen vor Sturz und seinem Recht auf Selbstbestimmung. Wie gehst du mit diesem Spannungsfeld um?',
  ['Selbstbestimmung als Grundrecht (Charta, Grundgesetz)', 'Freiheitsentziehende Maßnahmen nur mit Einwilligung bzw. gerichtlicher Genehmigung (§ 1831 BGB)', 'Alternativen: Niedrigbett, Sturzmatte, Sensormatte, Hüftprotektoren, Licht', 'Risiken mit Person, Angehörigen und Team besprechen', 'Fachkraft und Fallbesprechung einbeziehen', 'Dokumentation'],
  'Prüfende erwarten, dass du das Dilemma benennst und rechtssichere Alternativen kennst.',
  ['bgb', 'charta', 'dnqp-sturz'], 'lehrbuch', { followUps: ['Was tust du in einer akuten Gefahrensituation?', 'Wer entscheidet bei einem einwilligungsunfähigen Menschen?'] });

export default b.list;
