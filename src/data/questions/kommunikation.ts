import { builder } from './builder';

const b = builder({ topic: 'kommunikation', paths: ['aph', 'pfa'], competence: 'KB2' });

b.sc('kom-01', 1, 'Was kennzeichnet aktives Zuhören?',
  ['Aufmerksam zuhören, nachfragen und das Gehörte in eigenen Worten zusammenfassen', 'Möglichst schnell Ratschläge geben', 'Nebenbei die Dokumentation schreiben', 'Das Gespräch auf eigene Erfahrungen lenken'], 0,
  'Aktives Zuhören zeigt Interesse und klärt Missverständnisse. Dazu gehören Blickkontakt, Pausen aushalten und Paraphrasieren.');

b.sc('kom-02', 2, 'Welche Aussage ist eine Ich-Botschaft?',
  ['„Ich mache mir Sorgen, wenn Sie nachts allein aufstehen.“', '„Sie sind immer so unvorsichtig.“', '„Man steht nachts nicht allein auf.“', '„Du hörst ja nie zu.“'], 0,
  'Ich-Botschaften beschreiben eigene Gefühle und Wahrnehmungen, ohne anzuklagen. Das senkt Abwehr und Konflikte.');

b.ma('kom-03', 2, 'Ordne die vier Seiten einer Nachricht (Schulz von Thun) zu. Beispiel: „Der Kaffee ist kalt.“',
  [['Sachinhalt', 'Die Temperatur des Kaffees ist niedrig'], ['Selbstkundgabe', 'Ich ärgere mich / ich hätte gern warmen Kaffee'], ['Beziehung', 'Du hättest besser aufpassen können'], ['Appell', 'Bring mir bitte frischen Kaffee']],
  'Missverständnisse entstehen oft, wenn Sender und Empfänger verschiedene Seiten betonen.',
  ['grundlagen'], 'lehrbuch');

b.mc('kom-04', 2, 'Wie kommunizierst du mit einer schwerhörigen Person? (Mehrere richtig)',
  ['Von vorne ansprechen, Gesicht gut sichtbar', 'Langsam und deutlich sprechen, nicht schreien', 'Hintergrundgeräusche reduzieren', 'Prüfen, ob das Hörgerät eingesetzt und eingeschaltet ist', 'Aus einem anderen Raum rufen'], [0, 1, 2, 3],
  'Viele Schwerhörige lesen teilweise von den Lippen ab. Schreien verzerrt die Sprache.');

b.sc('kom-05', 2, 'Eine Tochter beschwert sich lautstark auf dem Flur, ihre Mutter werde vernachlässigt. Was ist eine gute erste Reaktion?',
  ['Ruhig bleiben, an einen geschützten Ort bitten, zuhören und das Anliegen ernst nehmen', 'Zurückschreien, damit sie aufhört', 'Sie ignorieren', 'Ihr sagen, dass sie sich bei der Heimaufsicht beschweren soll'], 0,
  'Deeskalation beginnt mit Zuhören und Wertschätzung. Fachliche Fragen zur Pflegeplanung gehören an die verantwortliche Fachkraft; Beschwerdewege der Einrichtung nennen.',
  ['grundlagen'], 'lehrbuch', { case: 'Spätdienstende, mehrere Bewohner klingeln gleichzeitig.' });

b.sc('kom-06', 2, 'Wofür steht die Übergabestruktur SBAR (bzw. ISBAR)?',
  ['Situation – Hintergrund (Background) – Einschätzung (Assessment) – Empfehlung (Recommendation)', 'Sicherheit – Bewegung – Atmung – Ruhe', 'Schmerz – Blutdruck – Atmung – Reflexe', 'Sprechen – Beobachten – Abwarten – Reagieren'], 0,
  'SBAR strukturiert die Weitergabe, z. B. beim Anruf beim Bereitschaftsarzt. „I“ steht für Identifikation (wer spricht, um wen geht es).');

b.or('kom-07', 2, 'Du rufst nachts den ärztlichen Bereitschaftsdienst wegen Fieber bei Frau M. an. Bringe deine Meldung in die ISBAR-Reihenfolge.',
  ['Name, Einrichtung, Funktion und um wen es geht', 'Aktuelles Problem: Temperatur 39,1 °C, Schüttelfrost seit 2 Uhr', 'Hintergrund: Diagnosen, Medikamente, Allergien, Patientenverfügung', 'Weitere Beobachtungen: Puls, Atmung, Bewusstsein', 'Bitte bzw. Frage: Was soll geschehen? Rückfragen klären und notieren'],
  'Eine strukturierte Meldung spart Zeit und verhindert, dass Wichtiges vergessen wird. Absprachen werden dokumentiert.',
  ['grundlagen'], 'lehrbuch', { competence: 'KB3' });

b.sc('kom-08', 2, 'Was ist ein Kennzeichen von Empathie im Pflegealltag?',
  ['Sich in die Gefühlslage des anderen hineinversetzen, ohne sie zu übernehmen oder zu bewerten', 'Immer der gleichen Meinung sein wie die Bewohnerin', 'Eigene Gefühle vollständig unterdrücken', 'Mitleid zeigen und Aufgaben abnehmen'], 0,
  'Empathie heißt Verstehen, nicht Mitleiden. Professionelle Nähe und Distanz schützen auch die eigene Gesundheit.');

b.sc('kom-09', 2, 'Was bedeutet das Axiom von Watzlawick „Man kann nicht nicht kommunizieren“ für die Pflege?',
  ['Auch Schweigen, Mimik und Körperhaltung senden Botschaften – z. B. Eile oder Desinteresse', 'Man muss ununterbrochen reden', 'Nur gesprochene Worte zählen', 'Schweigen ist immer unhöflich'], 0,
  'Gerade bei Menschen mit Demenz wirken Tonfall und Körpersprache oft stärker als Worte.');

b.mc('kom-10', 2, 'Was hilft bei der Kommunikation mit einem Menschen mit Aphasie nach Schlaganfall? (Mehrere richtig)',
  ['Kurze, einfache Sätze und Ja/Nein-Fragen', 'Zeit zum Antworten lassen, nicht unterbrechen', 'Gestik, Bilder oder Kommunikationstafeln nutzen', 'Erwachsen und respektvoll sprechen, keine Babysprache', 'Lauter sprechen, weil er sonst nicht versteht'], [0, 1, 2, 3],
  'Aphasie ist eine Sprachstörung, keine Hörstörung und kein Intelligenzverlust.');

b.sc('kom-11', 3, 'Ein Bewohner sagt: „Ich will nicht mehr leben, ich bin nur noch eine Last.“ Was ist richtig?',
  ['Ernst nehmen, nachfragen und zuhören, nicht allein lassen und zeitnah die Fachkraft informieren', 'Das Thema wechseln, um ihn abzulenken', 'Antworten: „Das meinen Sie doch nicht so.“', 'Nichts sagen und weitergehen'], 0,
  'Solche Äußerungen sind immer ernst zu nehmen. Offenes Nachfragen erhöht das Risiko nicht. Die Fachkraft sorgt für weitere Unterstützung (z. B. Arzt, Seelsorge, Krisendienst).',
  ['grundlagen'], 'lehrbuch');

b.sc('kom-12', 2, 'Eine Kollegin spricht im Aufenthaltsraum vor Besuchern über die Diagnose eines Bewohners. Was ist das Problem?',
  ['Verletzung der Schweigepflicht und des Datenschutzes', 'Es ist nur unhöflich, aber erlaubt', 'Es ist erlaubt, wenn es stimmt', 'Kein Problem, Besucher sind keine Fremden'], 0,
  'Gesundheitsdaten sind besonders geschützt (§ 203 StGB, Art. 9 DSGVO). Informationen nur an Befugte und an geeigneten Orten weitergeben.',
  ['stgb', 'dsgvo'], 'quelle', { competence: 'KB4' });

b.oral('kom-13', 2, 'Mündlich: Ein neuer Bewohner ist am ersten Abend sehr unruhig und fragt immer wieder, wann er nach Hause darf. Wie gehst du kommunikativ vor?',
  ['Sich vorstellen, Ruhe und Zeit ausstrahlen', 'Gefühle ansprechen und anerkennen (Angst, Heimweh)', 'Ehrlich, aber behutsam antworten; nichts versprechen, was nicht stimmt', 'Orientierung geben: Zimmer, Klingel, wer nachts da ist', 'Biografische Anknüpfungspunkte und Gewohnheiten für das Zubettgehen erfragen', 'Beobachtungen weitergeben und dokumentieren'],
  'Der Heimeinzug ist ein kritisches Lebensereignis. Prüfende achten auf Empathie, Ehrlichkeit und konkrete Hilfen.',
  ['grundlagen'], 'lehrbuch', { followUps: ['Was tust du, wenn er nachts das Haus verlassen will?', 'Welche Rolle spielen Angehörige?'] });

b.ft('kom-14', 2, 'Beschreibe eine schwierige Gesprächssituation aus deiner Berufspraxis (ohne echte Namen) und erkläre, was du heute anders oder genauso machen würdest – mit Begründung.',
  ['Situation sachlich und anonymisiert beschreiben', 'Eigene Gefühle und Reaktion benennen', 'Theoriebezug, z. B. aktives Zuhören, Ich-Botschaften, Deeskalation', 'Begründete Handlungsalternative', 'Reflexion: Was habe ich gelernt?'],
  'Solche Reflexionsaufgaben kommen in Prüfungen und Reflexionsgesprächen vor. Achte auf Anonymisierung.',
  ['grundlagen'], 'lehrbuch', { competence: 'KB5' });

export default b.list;
