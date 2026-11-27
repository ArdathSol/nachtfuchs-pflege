import { builder } from './builder';

const b = builder({ topic: 'ausscheidung', paths: ['aph', 'pfa'], competence: 'KB1' });

b.ma('aus-01', 2, 'Ordne die Formen der Harninkontinenz ihrer Beschreibung zu.',
  [['Belastungsinkontinenz', 'Urinverlust beim Husten, Niesen, Heben'], ['Dranginkontinenz', 'Plötzlicher starker Harndrang, Toilette wird nicht rechtzeitig erreicht'], ['Überlaufinkontinenz', 'Ständiges Tröpfeln bei übervoller Blase, z. B. durch Abflusshindernis'], ['Funktionelle Inkontinenz', 'Toilette wird wegen Mobilitäts- oder kognitiver Einschränkungen nicht erreicht']],
  'Die Form bestimmt die Maßnahmen – z. B. Toilettentraining, Beckenbodenübungen oder Umgebungsanpassung.',
  ['dnqp-kontinenz'], 'lehrbuch', { distractors: ['Urinverlust ausschließlich bei Fieber'] });

b.mc('aus-02', 2, 'Was ist beim Umgang mit einem transurethralen Dauerkatheter (geschlossenes System) richtig? (Mehrere richtig)',
  ['Urinbeutel immer unterhalb des Blasenniveaus halten', 'System möglichst nicht diskonnektieren', 'Beutel über den Ablasshahn entleeren, ohne dass er den Boden berührt', 'Abknicken des Schlauchs vermeiden', 'Beutel zum Transport auf den Bauch legen'], [0, 1, 2, 3],
  'So wird Rückfluss und das Eindringen von Erregern verhindert. Katheterwechsel und -anlage sind ärztlich angeordnete Maßnahmen.',
  ['krinko-basis', 'grundlagen'], 'lehrbuch');

b.ma('aus-03', 2, 'Ordne die Urinbeobachtung einer möglichen Bedeutung zu.',
  [['Dunkel, konzentriert, wenig Menge', 'Hinweis auf Flüssigkeitsmangel'], ['Rötlich', 'Mögliche Blutbeimengung (oder Farbstoffe aus Nahrung) – melden'], ['Trüb, übel riechend', 'Hinweis auf Harnwegsinfekt'], ['Bierbraun mit gelbem Schaum', 'Hinweis auf Lebererkrankung / Bilirubin']],
  'Urinbeobachtung liefert wichtige Krankheitszeichen. Auffälligkeiten werden dokumentiert und weitergegeben – Deutung und Abklärung übernehmen Fachkraft bzw. Arzt.',
  ['grundlagen'], 'lehrbuch', { distractors: ['Sicherer Beweis für Diabetes'] });

b.sc('aus-04', 2, 'Du bemerkst bei einem Bewohner schwarzen, glänzenden, klebrigen Stuhl (Teerstuhl). Was ist richtig?',
  ['Umgehend an die Pflegefachkraft melden – möglicher Hinweis auf Blutung im oberen Verdauungstrakt', 'Normal, nicht weiter beachten', 'Bis zur nächsten Woche beobachten', 'Abführmittel geben'], 0,
  'Teerstuhl kann auf eine Magen-/Darmblutung hinweisen (Ausnahme z. B. Eisenpräparate). Er muss sofort weitergegeben werden.',
  ['grundlagen'], 'lehrbuch');

b.mc('aus-05', 2, 'Welche Maßnahmen beugen einer Verstopfung (Obstipation) vor? (Mehrere richtig)',
  ['Ausreichende Flüssigkeit', 'Ballaststoffreiche Kost', 'Bewegung', 'Feste Toilettenzeiten und Intimsphäre ermöglichen', 'Regelmäßige Abführmittel ohne ärztliche Anordnung'], [0, 1, 2, 3],
  'Abführmittel sind Arzneimittel und brauchen eine Anordnung. Natürliche Maßnahmen und ein ungestörter Toilettengang wirken oft schon.',
  ['grundlagen'], 'lehrbuch');

b.sc('aus-06', 2, 'Was ist das Ziel eines Kontinenzprofils bzw. Miktionsprotokolls?',
  ['Ausscheidungsmuster erkennen, um passende Maßnahmen wie Toilettentraining zu planen', 'Die Trinkmenge zu begrenzen', 'Inkontinenzmaterial einzusparen', 'Nachweis für die Krankenkasse über Wäscheverbrauch'], 0,
  'Der Expertenstandard Kontinenzförderung nutzt Profile wie „abhängig kompensierte Inkontinenz“ zur Planung. Assistenzkräfte erheben oft die Protokolldaten.',
  ['dnqp-kontinenz'], 'lehrbuch');

b.sc('aus-07', 2, 'Ein Bewohner erbricht im Liegen. Was tust du zuerst?',
  ['Kopf zur Seite drehen bzw. Oberkörper aufrichten, damit nichts eingeatmet wird', 'Ihm sofort zu trinken geben', 'Das Zimmer verlassen, um Material zu holen', 'Flach auf den Rücken legen'], 0,
  'Aspirationsschutz geht vor. Danach Mund reinigen, Erbrochenes beobachten (Menge, Farbe, Beimengungen wie „kaffeesatzartig“), Fachkraft informieren.',
  ['grundlagen', 'erc-fa-2025'], 'lehrbuch');

b.sc('aus-08', 1, 'Was ist bei Inkontinenzmaterial wichtig?',
  ['Größe und Saugstärke passend wählen und Haut bei jedem Wechsel beobachten und schützen', 'Möglichst große Produkte, damit seltener gewechselt werden muss', 'Zwei Vorlagen übereinander', 'Hautcreme dick auftragen, damit das Material nicht saugt'], 0,
  'Falsches Material führt zu Auslaufen oder Hautschäden. Inkontinenzassoziierte Dermatitis vorbeugen durch Hautreinigung mit pH-neutralen Produkten und Hautschutz.',
  ['dnqp-kontinenz'], 'lehrbuch');

b.nu('aus-09', 3, 'Einfuhr in 24 Std.: 1.300 ml Getränke + 500 ml Infusion. Ausfuhr: Urin 1.250 ml. Wie hoch ist die Bilanz in ml (ohne Berücksichtigung von Schweiß und Atmung)? Gib das Vorzeichen an (+ oder −).', 550, 0, 'ml',
  'Einfuhr 1.800 ml − Ausfuhr 1.250 ml = +550 ml (positive Bilanz). Bilanzierungen werden ärztlich angeordnet; Assistenzkräfte erfassen die Mengen genau.',
  ['grundlagen'], 'lehrbuch');

b.sc('aus-10', 2, 'Wie hilfst du einem Menschen, der zum Wasserlassen auf die Toilette möchte, seine Intimsphäre zu wahren?',
  ['Tür schließen, ihn – wenn sicher – allein lassen, Klingel in Reichweite', 'Tür offen lassen, damit du alles siehst', 'Daneben stehen bleiben und warten', 'Ihn zur Eile drängen'], 0,
  'Scham ist ein häufiger Grund für Zurückhalten. Sicherheit und Intimsphäre lassen sich mit Absprachen und Rufmöglichkeit verbinden.',
  ['charta', 'grundlagen'], 'lehrbuch', { competence: 'KB2' });

b.sc('aus-11', 2, 'Ein Bewohner hat seit vier Tagen keinen Stuhlgang, der Bauch ist gebläht. Was ist angemessen?',
  ['Beobachtung dokumentieren und an die Fachkraft weitergeben', 'Ihm eigenmächtig ein Klistier geben', 'Ihn auf Diät setzen', 'Nichts – das ist normal'], 0,
  'Die Weitergabe ermöglicht Ursachenklärung und ggf. ärztliche Anordnung. Bei Erbrechen oder starken Bauchschmerzen ist es ein dringlicher Fall.',
  ['grundlagen'], 'lehrbuch');

b.sc('aus-12', 3, 'Was beschreibt der Begriff „Oligurie“?',
  ['Stark verminderte Urinausscheidung', 'Vermehrte Urinausscheidung', 'Schmerzhaftes Wasserlassen', 'Nächtliches Wasserlassen'], 0,
  'Oligurie (weniger als etwa 500 ml/24 Std.) kann auf Flüssigkeitsmangel oder Nierenversagen hinweisen. Polyurie = viel Urin, Dysurie = schmerzhaft, Nykturie = nachts.',
  ['grundlagen'], 'lehrbuch');

b.ma('aus-13', 2, 'Ordne die Fachbegriffe zu.',
  [['Polyurie', 'Vermehrte Urinmenge'], ['Dysurie', 'Schmerzhaftes Wasserlassen'], ['Nykturie', 'Häufiges nächtliches Wasserlassen'], ['Anurie', 'Keine bzw. fast keine Urinausscheidung']],
  'Gerade im Nachtdienst fällt Nykturie auf – sie ist auch ein Sturzrisiko.',
  ['grundlagen'], 'lehrbuch');

b.ft('aus-14', 2, 'Fallaufgabe: Herr G. nässt nachts seit Kurzem ein, war vorher kontinent und ist tagsüber etwas verwirrter. Was beobachtest du und was gibst du weiter?',
  ['Plötzliche Veränderung = Warnzeichen, nicht „normal im Alter“', 'Zeichen eines Harnwegsinfekts beobachten (Brennen, Geruch, Trübung, Fieber)', 'Trinkmenge und Ausscheidung erfassen', 'Erreichbarkeit der Toilette, Licht, Hilfsmittel prüfen', 'Hautzustand im Intimbereich', 'Zeitnah an die Pflegefachkraft weitergeben (Delir-/Infektverdacht)', 'Respektvoller Umgang, Scham vermeiden'],
  'Neue Inkontinenz plus Verwirrtheit kann auf einen Infekt oder ein Delir hinweisen – eine wichtige Beobachtung im Nachtdienst.',
  ['dnqp-kontinenz', 'grundlagen'], 'lehrbuch', { case: 'Herr G., 86, Pflegegrad 3, bisher selbstständig auf der Toilette.' });

export default b.list;
