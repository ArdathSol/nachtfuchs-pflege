import { builder } from './builder';

const b = builder({ topic: 'doku', paths: ['aph', 'pfa'], competence: 'KB4' });

b.sc('dok-01', 1, 'Welcher Eintrag in der Pflegedokumentation ist fachlich am besten formuliert?',
  ['„22:40 Uhr: Fr. X klagt über Schmerzen im rechten Knie, NRS 6/10. Fachkraft informiert.“', '„Bewohnerin war wieder schwierig.“', '„Hatte eine schlechte Nacht.“', '„Alles wie immer.“'], 0,
  'Gute Einträge sind zeitnah, konkret, objektiv und nennen Maßnahmen. Wertende Begriffe wie „schwierig“ oder „uneinsichtig“ vermeiden.', ['grundlagen'], 'lehrbuch');

b.mc('dok-02', 2, 'Welche Regeln gelten für die Pflegedokumentation? (Mehrere richtig)',
  ['Zeitnah dokumentieren', 'Mit Handzeichen bzw. Login nachvollziehbar', 'Fehler so korrigieren, dass das Ursprüngliche lesbar bleibt', 'Keine Bleistifte oder Korrekturflüssigkeit (bei Papier)', 'Einträge nachträglich vordatieren, wenn etwas vergessen wurde'], [0, 1, 2, 3],
  'Die Dokumentation ist eine Urkunde und Beweismittel. Nachträgliche Einträge sind möglich, müssen aber als solche mit tatsächlichem Datum erkennbar sein.', ['grundlagen'], 'lehrbuch');

b.sc('dok-03', 2, 'Wofür steht die Abkürzung SIS im Strukturmodell der Pflegedokumentation?',
  ['Strukturierte Informationssammlung', 'Standardisierte Ist-Situation', 'Sicherheits-Informations-System', 'Stationäre Intensiv-Station'], 0,
  'Die SIS erfasst die Sicht der pflegebedürftigen Person und die fachliche Einschätzung in Themenfeldern; sie wird von der Pflegefachkraft erstellt.', ['sis'], 'lehrbuch');

b.sc('dok-04', 2, 'Was bedeutet im Strukturmodell „Dokumentation von Abweichungen“?',
  ['Grundpflege nach Maßnahmenplan muss nicht jedes Mal abgezeichnet werden; dokumentiert werden Abweichungen und Besonderheiten', 'Es wird gar nichts mehr dokumentiert', 'Nur Ärzte dokumentieren', 'Jede Handlung wird minutengenau eingetragen'], 0,
  'Das Strukturmodell entlastet von Routine-Abzeichnungen. Beobachtungen, Veränderungen und abweichende Maßnahmen müssen aber festgehalten werden. Die Regeln der Einrichtung gelten.', ['sis'], 'lehrbuch');

b.sc('dok-05', 2, 'Was ist eine objektive Beobachtung?',
  ['„Isst etwa die Hälfte der Mahlzeit, schiebt den Teller weg.“', '„Hat keinen Appetit, weil sie traurig ist.“', '„Ist mal wieder bockig.“', '„Will uns ärgern.“'], 0,
  'Objektiv ist, was beobachtbar oder messbar ist. Deutungen werden als Vermutung gekennzeichnet oder der Fachkraft überlassen.', ['grundlagen'], 'lehrbuch');

b.sc('dok-06', 2, 'Du hast eine Beobachtung vergessen einzutragen und bemerkst es am nächsten Tag. Was ist richtig?',
  ['Nachtragen mit aktuellem Datum und Hinweis „Nachtrag zu …“', 'Mit dem Datum von gestern eintragen, als wäre es rechtzeitig gewesen', 'Weglassen, ist ja vorbei', 'Eine Kollegin bitten, es unter ihrem Namen einzutragen'], 0,
  'Nachträge sind zulässig, wenn sie als solche erkennbar sind. Rückdatierung oder fremde Handzeichen sind Urkundenmanipulation.', ['grundlagen'], 'lehrbuch');

b.sc('dok-07', 2, 'Wie lautet der Grundsatz, der die Bedeutung der Dokumentation für die Haftung beschreibt?',
  ['Was nicht dokumentiert ist, lässt sich im Streitfall schwer beweisen', 'Was dokumentiert ist, ist automatisch richtig', 'Dokumentation ist rechtlich bedeutungslos', 'Nur ärztliche Dokumentation zählt'], 0,
  'Die oft zitierte Regel „nicht dokumentiert = nicht gemacht“ ist eine Beweisfrage: Ohne Eintrag fehlt der Nachweis, dass eine Maßnahme erfolgt ist.', ['grundlagen', 'bgb'], 'lehrbuch');

b.mc('dok-08', 2, 'Was gehört in einen Sturzbericht? (Mehrere richtig)',
  ['Datum, Uhrzeit, Ort', 'Situation vor dem Sturz und Auffindesituation', 'Verletzungen/Beschwerden und Vitalzeichen soweit erhoben', 'Eingeleitete Maßnahmen und wer informiert wurde', 'Vermutungen über Schuld von Kolleg:innen'], [0, 1, 2, 3],
  'Sturzprotokolle dienen der Analyse und Prophylaxe (Expertenstandard Sturzprophylaxe), nicht der Schuldzuweisung.', ['dnqp-sturz'], 'lehrbuch');

b.sc('dok-09', 2, 'Darf die Pflegedokumentation mit dem privaten Smartphone fotografiert werden, um sie zu Hause zu lesen?',
  ['Nein – das verletzt Datenschutz und Schweigepflicht', 'Ja, wenn das Handy ein Passwort hat', 'Ja, für Auszubildende zum Lernen', 'Ja, wenn der Bewohner schläft'], 0,
  'Gesundheitsdaten sind besonders geschützt (Art. 9 DSGVO, § 203 StGB). Auch für Lernzwecke nur anonymisierte Inhalte nutzen – genau wie in dieser App.', ['dsgvo', 'stgb'], 'quelle');

b.or('dok-10', 2, 'Bringe die Schritte des Pflegeprozesses (Sechs-Schritte-Modell nach Fiechter/Meier) in die richtige Reihenfolge.',
  ['Informationssammlung', 'Erkennen von Problemen und Ressourcen', 'Festlegen der Pflegeziele', 'Planen der Maßnahmen', 'Durchführen der Pflege', 'Beurteilen der Wirkung (Evaluation)'],
  'Der Pflegeprozess ist ein Regelkreis. Steuerung und Evaluation sind nach § 4 PflBG der Pflegefachperson vorbehalten; Assistenzkräfte wirken bei Durchführung und Informationssammlung mit.', ['pflbg', 'grundlagen'], 'lehrbuch');

b.sc('dok-11', 3, 'In der Nacht ist Herr Z. aus dem Bett gestürzt. Die Frühdienstkollegin bittet dich, den Bericht „etwas harmloser“ zu formulieren. Was tust du?',
  ['Sachlich und wahrheitsgemäß dokumentieren; Bitte ablehnen und ggf. Leitung informieren', 'Den Bericht weglassen', 'Den Bericht nach ihren Wünschen ändern', 'Nur mündlich weitergeben'], 0,
  'Falsche Dokumentation kann strafbar sein und gefährdet die Sicherheit des Bewohners. Ehrliche Berichte ermöglichen bessere Prophylaxe.', ['grundlagen'], 'lehrbuch', { competence: 'KB4' });

b.ft('dok-12', 2, 'Formuliere einen sachlichen Nachtdienstbericht (3–5 Sätze) zu folgender Situation: Frau A. hat um 2:15 Uhr geklingelt, sie war eingenässt, hatte Schmerzen im Unterbauch (NRS 4) und Brennen beim Wasserlassen. Du hast sie versorgt und die Fachkraft informiert.',
  ['Uhrzeit', 'Konkrete Beobachtungen (eingenässt, Schmerz NRS 4, Brennen)', 'Durchgeführte Maßnahmen (Inkontinenzversorgung, Hautzustand)', 'Wer informiert wurde und welche Absprache getroffen wurde', 'Keine Wertungen, keine Diagnosen'],
  'Musterbeispiel: „02:15 Uhr: Fr. A. klingelt, eingenässt. Gibt Brennen beim Wasserlassen und Unterbauchschmerz (NRS 4) an. Inkontinenzversorgung durchgeführt, Haut im Intimbereich intakt. 02:30 Uhr PFK informiert; Absprache: Urin beobachten, Trinkmenge erfassen, Weitergabe an Frühdienst.“', ['grundlagen'], 'lehrbuch',
  { modelAnswer: '02:15 Uhr: Fr. A. klingelt, eingenässt. Gibt Brennen beim Wasserlassen und Unterbauchschmerzen (NRS 4) an. Inkontinenzversorgung durchgeführt, Haut im Intimbereich intakt. 02:30 Uhr Pflegefachkraft informiert, Absprache: Urin und Trinkmenge beobachten, Weitergabe an den Frühdienst.' });

b.sc('dok-13', 2, 'Wer erstellt bzw. verantwortet die Pflegeplanung in einer Pflegeeinrichtung?',
  ['Die Pflegefachperson – das ist eine vorbehaltene Tätigkeit', 'Jede Pflegehilfskraft eigenverantwortlich', 'Die Angehörigen', 'Der Hausmeister'], 0,
  'Nach § 4 PflBG sind Erhebung des Pflegebedarfs und Planung/Steuerung des Pflegeprozesses Pflegefachpersonen vorbehalten.', ['pflbg'], 'quelle', { competence: 'KB3' });

b.sc('dok-14', 1, 'Was ist bei der Weitergabe von Informationen in der Dienstübergabe zu beachten?',
  ['Relevante Veränderungen sachlich, strukturiert und vertraulich weitergeben', 'Möglichst viel Klatsch über Angehörige erzählen', 'Nur sagen, was positiv war', 'Übergabe am besten auf dem Flur vor Besuchern'], 0,
  'Die Übergabe sichert die Kontinuität der Versorgung. Vertraulichkeit gilt auch hier.', ['grundlagen', 'stgb'], 'lehrbuch');

export default b.list;
