import { builder } from './builder';

const b = builder({ topic: 'demenz', paths: ['aph', 'pfa'], competence: 'KB2', sources: ['dnqp-demenz', 's3-demenz'] });

b.sc('dem-01', 2, 'Eine Bewohnerin mit Demenz sagt abends: „Ich muss nach Hause, meine Kinder kommen aus der Schule.“ Welche Reaktion entspricht der Validation?',
  ['Das Gefühl aufgreifen: „Sie sorgen sich um Ihre Kinder. Erzählen Sie mir von ihnen.“', '„Ihre Kinder sind doch schon über 60!“', '„Sie wohnen jetzt hier, das wissen Sie doch.“', 'Nicht reagieren'], 0,
  'Validation (Naomi Feil) nimmt die Gefühlswelt ernst, statt zu korrigieren. Ständiges Korrigieren erzeugt Stress und Rückzug.', ['grundlagen', 'dnqp-demenz'], 'lehrbuch');

b.mc('dem-02', 2, 'Welche Ursachen können „herausforderndem Verhalten“ (z. B. Schreien, Abwehr) bei Menschen mit Demenz zugrunde liegen? (Mehrere richtig)',
  ['Schmerzen', 'Hunger, Durst, Harndrang', 'Überforderung durch Lärm oder Hektik', 'Angst oder Verkennung der Situation', 'Absicht, das Personal zu ärgern'], [0, 1, 2, 3],
  'Verhalten ist meist Ausdruck eines unerfüllten Bedürfnisses. Die Suche nach Ursachen hat Vorrang vor Medikamenten.', undefined, 'lehrbuch');

b.sc('dem-03', 2, 'Was ist der Kern des person-zentrierten Ansatzes nach Tom Kitwood?',
  ['Das Personsein des Menschen mit Demenz durch Beziehung und Wertschätzung zu erhalten', 'Menschen mit Demenz möglichst wenig anzusprechen', 'Alle Bewohner gleich zu behandeln', 'Gedächtnistraining um jeden Preis'], 0,
  'Kitwood beschreibt psychische Bedürfnisse wie Trost, Bindung, Einbeziehung, Beschäftigung und Identität. Der Expertenstandard Beziehungsgestaltung baut darauf auf.', undefined, 'lehrbuch');

b.mc('dem-04', 2, 'Wie kommunizierst du mit einem Menschen mit mittelschwerer Demenz? (Mehrere richtig)',
  ['Kurze Sätze mit nur einer Information', 'Von vorne ansprechen, Blickkontakt, mit Namen anreden', 'Zeit für Antworten lassen', 'Gestik und Berührung achtsam einsetzen', 'Mehrere Fragen auf einmal stellen, um Zeit zu sparen'], [0, 1, 2, 3],
  'Überforderung führt zu Rückzug oder Abwehr. Einfache, klare Kommunikation stärkt Sicherheit.', undefined, 'lehrbuch');

b.sc('dem-05', 2, 'Was ist Biografiearbeit?',
  ['Das Leben, die Gewohnheiten und Vorlieben eines Menschen kennen und in den Pflegealltag einbeziehen', 'Das Schreiben eines Buches über den Bewohner', 'Das Abfragen von Daten für die Krankenkasse', 'Nur das Sammeln von Fotos'], 0,
  'Biografisches Wissen hilft, Verhalten zu verstehen und Angebote zu gestalten (z. B. früherer Beruf, Rituale beim Zubettgehen).', undefined, 'lehrbuch');

b.sc('dem-06', 3, 'Ein Bewohner mit Demenz wehrt sich bei der Körperpflege und schlägt nach dir. Was ist ein sinnvolles Vorgehen?',
  ['Abbrechen, Abstand nehmen, beruhigen und später – ggf. mit anderer Person oder anderer Methode – erneut versuchen', 'Mit Kollegen festhalten und die Pflege zu Ende führen', 'Ihn anschreien, damit er aufhört', 'Ihm ein Beruhigungsmittel aus dem Vorrat geben'], 0,
  'Zwang verstärkt Angst und ist rechtlich problematisch. Ursachen (Schmerz, Kälte, Scham, Verkennung) suchen; Vorfall dokumentieren und im Team besprechen.', ['grundlagen', 'charta'], 'lehrbuch', { case: 'Herr W., 79, Alzheimer-Demenz, früher Busfahrer, morgens oft ängstlich.' });

b.sc('dem-07', 2, 'Was versteht man unter einer „Hinlauftendenz“?',
  ['Ein starker Bewegungsdrang mit dem Wunsch, wegzugehen – oft mit einem Ziel aus der eigenen Lebensgeschichte', 'Häufiges Hinfallen', 'Die Neigung, sich nur hinzulegen', 'Weglaufen aus Böswilligkeit'], 0,
  'Der Begriff ersetzt das abwertende „Weglauftendenz“. Sichere Bewegungsräume, Begleitung und Beschäftigung sind Alternativen zu Freiheitsentzug.', undefined, 'lehrbuch');

b.sc('dem-08', 2, 'Welche Demenzform ist in Deutschland am häufigsten?',
  ['Alzheimer-Demenz', 'Frontotemporale Demenz', 'Lewy-Körperchen-Demenz', 'Demenz bei Parkinson'], 0,
  'Die Alzheimer-Krankheit ist die häufigste Ursache, gefolgt von vaskulären und Mischformen.', ['s3-demenz'], 'lehrbuch');

b.mc('dem-09', 2, 'Welche Umgebungsgestaltung unterstützt Orientierung bei Demenz? (Mehrere richtig)',
  ['Gute, blendfreie Beleuchtung', 'Gut lesbare Uhren und Kalender', 'Bekannte Gegenstände und Fotos im Zimmer', 'Klare Kennzeichnung der Toilette', 'Häufiges Umstellen der Möbel'], [0, 1, 2, 3],
  'Gleichbleibende, verständliche Umgebung gibt Sicherheit. Veränderungen verunsichern.', undefined, 'lehrbuch');

b.sc('dem-10', 2, 'Warum sollte man Menschen mit Demenz nicht ständig nach dem Datum oder Namen „abfragen“?',
  ['Es führt ihnen Defizite vor und erzeugt Scham und Stress', 'Weil sie sonst zu viel lernen', 'Weil es verboten ist', 'Weil sie dann schneller einschlafen'], 0,
  'Prüfungsfragen wie „Wissen Sie, welcher Tag heute ist?“ beschämen. Orientierung lieber beiläufig geben: „Heute ist Sonntag, da gibt es Kuchen.“', undefined, 'lehrbuch');

b.sc('dem-11', 3, 'Ein Bewohner mit Demenz ist seit gestern Abend deutlich unruhiger, schläfrig im Wechsel mit Erregung, und findet sein Zimmer nicht mehr. Was solltest du vermuten und tun?',
  ['Möglicherweise ein Delir – Beobachtungen umgehend an die Fachkraft melden', 'Typisches Fortschreiten der Demenz – nichts tun', 'Er will Aufmerksamkeit – ignorieren', 'Er braucht ein Schlafmittel – eins aus dem Vorrat geben'], 0,
  'Eine plötzliche Verschlechterung mit schwankender Wachheit ist delirverdächtig und muss ärztlich abgeklärt werden (z. B. Infekt, Exsikkose, Medikamente).', ['s3-demenz', 'grundlagen'], 'lehrbuch', { competence: 'KB1' });

b.ma('dem-12', 2, 'Ordne die Konzepte ihrem Kerngedanken zu.',
  [['Validation', 'Gefühle anerkennen statt Fakten korrigieren'], ['Biografiearbeit', 'Lebensgeschichte als Schlüssel zum Verstehen'], ['Basale Stimulation', 'Wahrnehmung über den Körper fördern'], ['Milieutherapie', 'Umgebung an die Bedürfnisse anpassen'], ['Realitätsorientierung', 'Orientierungshilfen zu Zeit, Ort und Person geben']],
  'In der Praxis werden die Ansätze oft kombiniert; Realitätsorientierung wird bei fortgeschrittener Demenz vorsichtig eingesetzt.', ['grundlagen'], 'lehrbuch');

b.oral('dem-13', 3, 'Mündlich: Eine Bewohnerin mit Demenz ruft nachts immer wieder laut nach ihrer Mutter. Wie gehst du vor? Begründe dein Handeln.',
  ['Hingehen, ruhig ansprechen, Licht und Sicherheit herstellen', 'Bedürfnisse prüfen: Schmerz, Toilette, Durst, Frieren, Angst', 'Gefühl validieren („Sie vermissen Ihre Mutter.“)', 'Biografie nutzen: was hat früher beruhigt?', 'Nähe anbieten, nicht alleine lassen, wenn möglich', 'Keine eigenmächtige Bedarfsmedikation; Fachkraft einbeziehen', 'Verlauf dokumentieren, Team informieren (Fallbesprechung)'],
  'Prüfende erwarten Ursachenorientierung, eine wertschätzende Haltung und Kenntnis der eigenen Grenzen.', ['dnqp-demenz', 'grundlagen'], 'lehrbuch',
  { followUps: ['Welche Rolle spielt der Expertenstandard Beziehungsgestaltung?', 'Wann ist eine Fallbesprechung sinnvoll?'] });

b.ft('dem-14', 2, 'Erkläre einem neuen Auszubildenden, warum man Menschen mit Demenz nicht „belügen“, aber auch nicht ständig „korrigieren“ sollte.',
  ['Korrigieren beschämt und verunsichert', 'Lügen zerstört Vertrauen und missachtet die Person', 'Gefühle als Brücke: auf das Bedürfnis hinter der Aussage eingehen', 'Ablenkung/Begleitung als Mittelweg', 'Beispiel aus dem Alltag'],
  'Eine gute Antwort zeigt Haltung und Praxisnähe.', ['dnqp-demenz'], 'lehrbuch', { competence: 'KB5' });

export default b.list;
