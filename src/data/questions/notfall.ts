import { builder } from './builder';

const b = builder({ topic: 'notfall', paths: ['aph', 'pfa'], competence: 'KB1', sources: ['erc-bls-2025', 'grc'], verification: 'quelle' });

b.sc('not-01', 1, 'Mit welcher Drucktiefe und Frequenz erfolgt die Herzdruckmassage bei Erwachsenen nach den ERC-Leitlinien 2025?',
  ['Etwa 5–6 cm tief, 100–120 Kompressionen pro Minute', 'Etwa 2–3 cm tief, 60–80 pro Minute', 'Mindestens 8 cm tief, 140 pro Minute', 'So tief wie möglich, Frequenz egal'], 0,
  'Die ERC-Leitlinien empfehlen eine Kompressionstiefe von etwa 5 cm, aber nicht mehr als 6 cm, bei 100–120/min, mit vollständiger Entlastung und möglichst wenigen Unterbrechungen.');

b.sc('not-02', 1, 'Welches Verhältnis von Herzdruckmassage zu Beatmung wenden geschulte Helfer bei Erwachsenen an?',
  ['30 : 2', '15 : 2', '5 : 1', '3 : 1'], 0,
  'Bei Erwachsenen gilt 30 Kompressionen zu 2 Beatmungen. Wer nicht beatmen kann oder will, führt durchgehend Thoraxkompressionen durch.');

b.or('not-03', 2, 'Nachtdienst: Du findest einen Bewohner leblos im Bett. Bringe die ersten Schritte in die richtige Reihenfolge.',
  ['Eigensicherheit prüfen und Person laut ansprechen, an den Schultern rütteln', 'Um Hilfe rufen / Kolleg:in alarmieren', 'Atemwege freimachen und Atmung höchstens 10 Sekunden prüfen', 'Bei fehlender normaler Atmung Notruf 112 und AED holen lassen', 'Mit Herzdruckmassage beginnen (30 : 2, sofern Beatmung geschult)'],
  'Der BLS-Algorithmus: Ansprechen → Hilfe rufen → Atmung prüfen → Notruf/AED → Herzdruckmassage. Ist ein Verzicht auf Wiederbelebung (z. B. dokumentierter Patientenwille) bekannt, gilt das Verfahren der Einrichtung – im Zweifel wird reanimiert.',
  ['erc-bls-2025', 'grc'], 'quelle', { competence: 'KB1' });

b.sc('not-04', 2, 'Eine Bewohnerin ist bewusstlos, atmet aber normal. Was tust du?',
  ['Stabile Seitenlage, Notruf veranlassen, Atmung fortlaufend kontrollieren', 'Sofort Herzdruckmassage beginnen', 'Ihr etwas zu trinken geben', 'Sie aufsetzen und abwarten'], 0,
  'Bei Bewusstlosigkeit mit normaler Atmung schützt die stabile Seitenlage die Atemwege. Die Atmung muss regelmäßig überprüft werden; bei Atemstillstand sofort Reanimation.',
  ['erc-fa-2025', 'grc']);

b.mc('not-05', 2, 'Welche Zeichen sprechen für einen Schlaganfall? (Mehrere richtig)',
  ['Plötzlich hängender Mundwinkel', 'Plötzliche Schwäche oder Taubheit eines Arms', 'Plötzliche Sprach- oder Sprechstörung', 'Plötzliche Sehstörung oder Gleichgewichtsstörung', 'Langsam über Wochen zunehmende Vergesslichkeit'], [0, 1, 2, 3],
  'Typisch ist der plötzliche Beginn neurologischer Ausfälle (BE-FAST: Balance, Eyes, Face, Arms, Speech, Time). Jede Minute zählt – sofort 112. Schleichende Vergesslichkeit spricht eher für andere Ursachen.',
  ['erc-fa-2025', 'grundlagen'], 'lehrbuch');

b.sc('not-06', 2, 'Ein Bewohner zeigt Schlaganfallzeichen. Er möchte Wasser trinken. Was ist richtig?',
  ['Nichts zu essen oder zu trinken geben, bis das Schlucken ärztlich geprüft ist', 'Wasser in kleinen Schlucken geben, das beruhigt', 'Eine Tablette gegen Kopfschmerzen anbieten', 'Ihn zur Toilette begleiten und dann hinlegen'], 0,
  'Nach einem Schlaganfall ist der Schluckreflex oft gestört – Aspirationsgefahr. Bis zur Abklärung nichts oral geben, Oberkörper leicht erhöht lagern, Notruf.',
  ['grundlagen'], 'lehrbuch');

b.mc('not-07', 2, 'Welche Beschwerden können auf einen Herzinfarkt hindeuten? (Mehrere richtig)',
  ['Druck oder Engegefühl in der Brust, länger als einige Minuten', 'Ausstrahlung in Arm, Hals, Kiefer oder Oberbauch', 'Kaltschweißigkeit, Übelkeit, Atemnot', 'Bei Frauen und Älteren oft untypische Zeichen wie Müdigkeit oder Oberbauchschmerz', 'Ein Herzinfarkt verursacht nie Übelkeit'], [0, 1, 2, 3],
  'Gerade bei Frauen, Älteren und Menschen mit Diabetes verlaufen Infarkte oft untypisch. Bei Verdacht: Notruf 112, Oberkörper hoch, beengende Kleidung öffnen, nicht allein lassen.',
  ['erc-fa-2025', 'grundlagen'], 'lehrbuch');

b.sc('not-08', 2, 'Ein Bewohner mit Diabetes ist zittrig, schwitzt stark und ist verwirrt, aber wach und kann schlucken. Was ist die passende Sofortmaßnahme innerhalb deiner Zuständigkeit?',
  ['Schnell wirksame Kohlenhydrate (z. B. Traubenzucker/Saft) nach Einrichtungsstandard geben und die Pflegefachkraft informieren', 'Insulin spritzen', 'Ihn schlafen lassen und morgens berichten', 'Nichts tun, bis der Arzt kommt'], 0,
  'Die Zeichen passen zu einer Unterzuckerung. Bei erhaltenem Bewusstsein und Schluckfähigkeit helfen schnell wirksame Kohlenhydrate. Blutzucker messen (falls delegiert) und Fachkraft/Arzt informieren. Bei Bewusstlosigkeit: nichts oral, stabile Seitenlage, 112.',
  ['erc-fa-2025', 'nvl-diabetes'], 'lehrbuch');

b.sc('not-09', 2, 'Eine Bewohnerin hat einen Krampfanfall mit Zuckungen am ganzen Körper. Was ist richtig?',
  ['Verletzungen verhindern (Gegenstände weg, Kopf abpolstern), nicht festhalten, Dauer beobachten', 'Einen Beißkeil zwischen die Zähne schieben', 'Arme und Beine festhalten, damit sie sich nicht verletzt', 'Kaltes Wasser ins Gesicht spritzen'], 0,
  'Während des Anfalls nichts in den Mund stecken und nicht festhalten. Zeit messen; ein Anfall über 5 Minuten oder wiederholte Anfälle sind ein Notfall (112). Danach stabile Seitenlage und Atmung kontrollieren.',
  ['erc-fa-2025', 'grundlagen'], 'lehrbuch');

b.sc('not-10', 2, 'Ein Bewohner verschluckt sich beim Essen, hustet aber kräftig. Was tust du?',
  ['Zum kräftigen Weiterhusten ermutigen und bei ihm bleiben', 'Sofort fünf kräftige Schläge auf den Rücken', 'Sofort Oberbauchkompressionen durchführen', 'Ihm Wasser nachgießen'], 0,
  'Solange effektiv gehustet wird, ist Husten die beste Hilfe. Erst wenn das Husten unwirksam wird: bis zu 5 Rückenschläge, dann bis zu 5 Oberbauchkompressionen im Wechsel; bei Bewusstlosigkeit Reanimation.',
  ['erc-fa-2025', 'erc-bls-2025'], 'lehrbuch');

b.sc('not-11', 2, 'Du findest eine Bewohnerin nachts auf dem Boden neben dem Bett. Sie ist wach. Was ist der erste sinnvolle Schritt?',
  ['Ansprechen, Situation und mögliche Verletzungen/Schmerzen einschätzen, bevor sie bewegt wird', 'Sie sofort allein ins Bett heben', 'Sie liegen lassen und erst in der Frühschicht berichten', 'Ihr ein Schlafmittel geben'], 0,
  'Nach einem Sturz zuerst Bewusstsein, Schmerzen, Fehlstellungen und Blutungen einschätzen. Bei Verdacht auf Fraktur (z. B. Schenkelhals) nicht bewegen, Fachkraft und ggf. Notruf. Rückenschonend und zu zweit aufhelfen. Sturz dokumentieren.',
  ['dnqp-sturz', 'grundlagen'], 'lehrbuch');

b.sc('not-12', 1, 'Welche Notrufnummer erreicht in Deutschland Rettungsdienst und Feuerwehr?',
  ['112', '110', '116 117', '19222'], 0,
  '112 ist der europaweite Notruf für Rettungsdienst und Feuerwehr. 110 ist die Polizei, 116 117 der ärztliche Bereitschaftsdienst für nicht lebensbedrohliche Beschwerden.',
  ['grundlagen'], 'quelle');

b.or('not-13', 1, 'Bringe die „W-Fragen“ des Notrufs in eine sinnvolle Reihenfolge.',
  ['Wo ist der Notfall? (Adresse, Station, Zimmer)', 'Was ist passiert?', 'Wie viele Betroffene?', 'Welche Verletzungen/Beschwerden?', 'Warten auf Rückfragen – nicht selbst auflegen'],
  'Der Ort ist am wichtigsten, falls die Verbindung abbricht. Das Gespräch beendet die Leitstelle; sie kann auch Anleitung zur Telefonreanimation geben.',
  ['grundlagen', 'erc-bls-2025'], 'lehrbuch');

b.sc('not-14', 2, 'Kühlen einer frischen Verbrühung am Unterarm einer Bewohnerin: Was ist richtig?',
  ['Mit kühlem, nicht eiskaltem Leitungswasser kühlen und auf Unterkühlung achten', 'Mit Eiswürfeln direkt auf die Haut', 'Mit Mehl oder Butter bestreuen', 'Blasen sofort aufstechen'], 0,
  'Die ERC-Erste-Hilfe-Leitlinien empfehlen frühes Kühlen mit kühlem Wasser. Kein Eis, keine Hausmittel, Blasen nicht öffnen. Bei älteren Menschen auf Auskühlung achten und Fachkraft/Arzt informieren.',
  ['erc-fa-2025'], 'lehrbuch');

b.oral('not-15', 3, 'Mündliche Prüfung: Schildere, wie du im Nachtdienst eine akute Verschlechterung eines Bewohners erkennst und weitergibst. Gehe auf Beobachtung, Sofortmaßnahmen, Information und Dokumentation ein.',
  ['Veränderungen erkennen: Bewusstsein, Atmung, Haut (Farbe, Schweiß), Puls, Schmerz, Verhalten', 'Sofortmaßnahmen im eigenen Kompetenzrahmen (Lagerung, nicht allein lassen)', 'Vitalzeichen messen, soweit Aufgabe/delegiert', 'Fachkraft bzw. Rufbereitschaft oder Bereitschaftsdienst/112 je nach Dringlichkeit informieren', 'Strukturierte Übergabe, z. B. nach SBAR/ISBAR', 'Zeitnahe, sachliche Dokumentation', 'Wille der Person/Patientenverfügung bekannt? Verfahren der Einrichtung'],
  'Prüfende achten darauf, dass du deine Zuständigkeit kennst, rechtzeitig informierst und strukturiert berichtest.',
  ['grc', 'grundlagen'], 'lehrbuch', { competence: 'KB3', followUps: ['Woran unterscheidest du, ob du 112 oder den ärztlichen Bereitschaftsdienst rufst?', 'Was dokumentierst du konkret?'] });

export default b.list;
