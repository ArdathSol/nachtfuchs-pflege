import { builder } from './builder';

/** Eignungstest – Rechnen, Logik, Ausdruck, berufliche Situationen (eigenständige Übungen). */
const r = builder({ topic: 'et-rechnen', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

r.nu('etr-01', 1, 'Wie viel sind 15 % von 240?', 36, 0, undefined, '240 × 0,15 = 36.');
r.nu('etr-02', 1, 'Wie viele Milliliter sind 1,75 Liter?', 1750, 0, 'ml', '1 Liter = 1000 ml → 1,75 × 1000 = 1750 ml.');
r.nu('etr-03', 2, 'Drei Pflegekräfte brauchen für einen Wohnbereich 4 Stunden. Wie lange brauchen 4 Pflegekräfte bei gleichem Arbeitstempo?', 3, 0, 'Stunden',
  'Umgekehrter Dreisatz: 3 × 4 = 12 Arbeitsstunden ÷ 4 Personen = 3 Stunden.');
r.nu('etr-04', 1, 'Wie viele Minuten sind 2 ¾ Stunden?', 165, 0, 'min', '2 × 60 + 45 = 165 Minuten.');
r.nu('etr-05', 2, 'Ein Bewohner wog 72 kg und hat 6 % abgenommen. Wie viel wiegt er jetzt? (in kg, eine Nachkommastelle)', 67.7, 0.05, 'kg',
  '6 % von 72 = 4,32 kg; 72 − 4,32 = 67,68 ≈ 67,7 kg.');
r.nu('etr-06', 2, 'Ein Paket Inkontinenzvorlagen enthält 28 Stück. Ein Bewohner braucht 5 pro Tag. Für wie viele volle Tage reicht ein Paket?', 5, 0, 'Tage',
  '28 ÷ 5 = 5,6 → 5 volle Tage.');
r.nu('etr-07', 1, 'Rechne: 3,5 + 12,75 − 4,25', 12, 0, undefined, '3,5 + 12,75 = 16,25; 16,25 − 4,25 = 12.');
r.nu('etr-08', 2, 'Eine Nachtschicht beginnt um 21:30 Uhr und endet um 6:15 Uhr. Wie viele Minuten dauert sie?', 525, 0, 'min',
  'Bis Mitternacht 2 Std. 30 Min., danach 6 Std. 15 Min. = 8 Std. 45 Min. = 525 Minuten.');
r.nu('etr-09', 2, 'Ein Wohnbereich hat 32 Plätze, 28 sind belegt. Wie hoch ist die Belegung in Prozent?', 87.5, 0.05, '%', '28 ÷ 32 = 0,875 = 87,5 %.');
r.nu('etr-10', 3, 'Ein Saft kostet 1,20 € pro Flasche. Bei Kauf von 12 Flaschen gibt es 10 % Rabatt. Was kosten 12 Flaschen? (in €)', 12.96, 0.005, '€',
  '12 × 1,20 = 14,40 €; 10 % Rabatt = 1,44 €; 14,40 − 1,44 = 12,96 €.');

const l = builder({ topic: 'et-logik', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

l.nu('etl-01', 1, 'Setze die Zahlenreihe fort: 3 – 6 – 12 – 24 – ?', 48, 0, undefined, 'Jede Zahl wird verdoppelt.');
l.nu('etl-02', 2, 'Setze die Zahlenreihe fort: 2 – 5 – 9 – 14 – 20 – ?', 27, 0, undefined, 'Die Abstände wachsen um 1: +3, +4, +5, +6, +7.');
l.nu('etl-03', 2, 'Setze die Zahlenreihe fort: 50 – 45 – 47 – 42 – 44 – ?', 39, 0, undefined, 'Abwechselnd −5 und +2.');
l.sc('etl-04', 1, 'Fieberthermometer verhält sich zu Temperatur wie Waage zu …', ['Gewicht', 'Größe', 'Zeit', 'Puls'], 0, 'Ein Thermometer misst Temperatur, eine Waage misst Gewicht.');
l.sc('etl-05', 2, 'Alle Pflegehelfer im Haus haben einen Erste-Hilfe-Kurs. Sven ist Pflegehelfer im Haus. Was folgt daraus sicher?',
  ['Sven hat einen Erste-Hilfe-Kurs', 'Sven ist Pflegefachkraft', 'Alle mit Erste-Hilfe-Kurs sind Pflegehelfer', 'Sven arbeitet nachts'], 0,
  'Aus „alle A sind B“ und „Sven ist A“ folgt „Sven ist B“. Die Umkehrung gilt nicht.');
l.sc('etl-06', 2, 'Einige Bewohner trinken Tee. Alle Teetrinker frühstücken um 8 Uhr. Welche Aussage ist sicher richtig?',
  ['Einige Bewohner frühstücken um 8 Uhr', 'Alle Bewohner frühstücken um 8 Uhr', 'Kein Bewohner trinkt Kaffee', 'Wer um 8 Uhr frühstückt, trinkt Tee'], 0,
  'Die teetrinkenden Bewohner frühstücken um 8 Uhr – also mindestens einige. Mehr folgt nicht.');
l.sc('etl-07', 2, 'Welches Wort passt nicht in die Reihe?', ['Schere', 'Puls', 'Blutdruck', 'Atemfrequenz'], 0, 'Puls, Blutdruck und Atemfrequenz sind Vitalzeichen – die Schere ist ein Gegenstand.');
l.sc('etl-08', 3, 'Anna ist älter als Ben. Ben ist älter als Clara. Dana ist jünger als Clara. Wer ist am jüngsten?', ['Dana', 'Clara', 'Ben', 'Anna'], 0, 'Reihenfolge: Anna > Ben > Clara > Dana.');
l.or('etl-09', 2, 'Bringe die Tätigkeiten eines Frühdienstes in eine logische Reihenfolge.',
  ['Übergabe vom Nachtdienst', 'Körperpflege und Unterstützung beim Anziehen', 'Frühstück begleiten', 'Dokumentation', 'Übergabe an den Spätdienst'],
  'Übergaben stehen am Anfang und Ende; Pflege vor dem Frühstück ist üblich. Hausabläufe können variieren.');
l.nu('etl-10', 3, 'Setze fort: 1 – 1 – 2 – 3 – 5 – 8 – ?', 13, 0, undefined, 'Jede Zahl ist die Summe der beiden vorherigen (5 + 8 = 13).');

const a = builder({ topic: 'et-ausdruck', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

a.sc('eta-01', 1, 'Welcher Satz eignet sich am besten für eine schriftliche Bewerbung?', ['Hiermit bewerbe ich mich um einen Platz im Vorbereitungskurs.', 'Hey, ich will bei euch mitmachen!', 'Ich hab mal gehört, ihr habt Plätze frei.', 'Melden Sie sich, wenn Sie Lust haben.'], 0,
  'Bewerbungen sind sachlich und höflich formuliert.');
a.sc('eta-02', 2, 'Welche Grußformel passt in eine E-Mail an die Schulleitung?', ['Mit freundlichen Grüßen', 'Bis denne', 'LG', 'Tschüssi'], 0, 'In formellen Schreiben ist „Mit freundlichen Grüßen“ Standard.');
a.sc('eta-03', 2, 'Welche Formulierung beschreibt Berufserfahrung am überzeugendsten?',
  ['„Seit zehn Jahren arbeite ich in der Pflege, überwiegend im Frühdienst. Dabei habe ich gelernt, Veränderungen früh zu erkennen und ruhig zu handeln.“', '„Ich mache das schon ewig.“', '„Ich kann eigentlich alles.“', '„Pflege ist halt mein Ding.“'], 0,
  'Konkrete Angaben mit Beispielen wirken glaubwürdig.');
a.sc('eta-04', 2, 'Welcher Satz ist sachlich formuliert?', ['Frau K. lehnte das Abendessen ab und trank 200 ml Tee.', 'Frau K. war heute wieder total zickig.', 'Die Alte wollte nichts essen.', 'Frau K. nervt beim Essen.'], 0,
  'Sachlich = beobachtbar und respektvoll.');
a.ft('eta-05', 2, 'Schreibe einen kurzen Text (8–12 Sätze): „Warum möchte ich einen anerkannten Berufsabschluss in der Pflege erwerben?“',
  ['Klare Einleitung mit dem eigenen Ziel', 'Konkrete Erfahrungen aus dem Berufsalltag (anonymisiert)', 'Eigene Stärken mit Beispielen', 'Was ich lernen bzw. verbessern möchte', 'Zukunftsperspektive (z. B. mehr Verantwortung, Weiterbildung)', 'Sinnvolle Absätze, vollständige Sätze, wenige Rechtschreibfehler'],
  'Solche Aufgaben prüfen Ausdruck, Struktur und Rechtschreibung. Lies deinen Text laut vor und prüfe ihn auf Fehler.');
a.ft('eta-06', 2, 'Schreibe eine kurze, höfliche E-Mail an die Pflegeschule, in der du nachfragst, welche Unterlagen bis wann einzureichen sind und welche Nachweise zum Schulabschluss nötig sind.',
  ['Betreffzeile mit Anliegen', 'Höfliche Anrede', 'Kurze Vorstellung (Name, Kurs, Berufserfahrung)', 'Konkrete Fragen, gut lesbar (evtl. als Aufzählung)', 'Dank und Bitte um Rückmeldung', 'Grußformel und Kontaktdaten'],
  'Diese E-Mail kannst du nach der Übung tatsächlich nutzen – die Fragen sind für deine Zulassung wichtig.',
  undefined, undefined, { modelAnswer: 'Betreff: Fragen zur Anmeldung Vorbereitungskurs Altenpflegehilfe ab 01.04.2027\n\nSehr geehrte Damen und Herren,\nich bin seit mehreren Jahren als Pflegehelfer:in tätig und möchte am Vorbereitungskurs zur Nichtschülerprüfung teilnehmen. Dazu habe ich zwei Fragen:\n1. Welche Unterlagen muss ich bis wann einreichen?\n2. Welche Nachweise zum Schulabschluss werden benötigt, und gibt es Ausnahmen?\nVielen Dank für Ihre Rückmeldung.\nMit freundlichen Grüßen\n[Name, Telefonnummer]' });
a.sc('eta-07', 2, 'Welcher Satz enthält keinen Fehler?', ['Seit dem ich in der Pflege arbeite, mache ich Nachtdienst.', 'Seitdem ich in der Pflege arbeite, mache ich Nachtdienst.', 'Seitdem ich in der Pflege arbeite mache ich Nachtdienst.', 'Seit dem ich in der pflege arbeite, mache ich Nachtdienst.'], 1,
  'Die Konjunktion „seitdem“ wird zusammengeschrieben, der Nebensatz mit Komma abgetrennt.');
a.sc('eta-08', 1, 'Welche Anrede passt, wenn du den Namen der Empfängerin kennst?', ['Sehr geehrte Frau Schulz,', 'Hallo Schulz,', 'Liebe Frau,', 'Werte Dame,'], 0, 'Mit Namen und „Sehr geehrte/r“ ist die Anrede formell korrekt.');
a.sc('eta-09', 2, 'Welche Satzstellung ist richtig?', ['Morgen beginne ich den Kurs.', 'Morgen ich beginne den Kurs.', 'Ich morgen beginne den Kurs.', 'Den Kurs beginne morgen ich.'], 0,
  'Im deutschen Aussagesatz steht das konjugierte Verb an zweiter Stelle.');

const s = builder({ topic: 'et-situation', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

s.sc('ets-01', 2, 'Eine Bewohnerin bittet dich, ein Geheimnis für dich zu behalten: Sie habe heimlich Tabletten gesammelt. Was tust du?',
  ['Ihr ehrlich sagen, dass du das weitergeben musst, und sofort die Pflegefachkraft informieren', 'Das Geheimnis wahren', 'Die Tabletten wegnehmen und nichts sagen', 'Darüber im Pausenraum sprechen'], 0,
  'Gesammelte Tabletten können eine Gefährdung bedeuten. Ihre Sicherheit hat Vorrang; die Weitergabe an die Verantwortliche ist geboten und keine Verletzung der Schweigepflicht.');
s.sc('ets-02', 2, 'Du merkst am Ende der Schicht, dass du müde einen Fehler in der Dokumentation gemacht hast. Was ist die beste Reaktion?',
  ['Den Fehler korrekt berichtigen und bei Bedeutung die Fachkraft informieren', 'Ihn ignorieren', 'Die Seite herausreißen', 'Einen Kollegen beschuldigen'], 0, 'Offener Umgang mit Fehlern ist ein Zeichen von Professionalität.');
s.sc('ets-03', 2, 'Zwei Bewohner klingeln gleichzeitig: Einer möchte etwas zu trinken, die andere meldet Atemnot. Was machst du zuerst?',
  ['Zur Bewohnerin mit Atemnot gehen', 'Zum Bewohner mit dem Getränkewunsch gehen, das geht schneller', 'Beide warten lassen, bis Kollegen kommen', 'Erst die Dokumentation beenden'], 0,
  'Priorisierung: Lebenswichtige Funktionen (Atmung) gehen vor.');
s.sc('ets-04', 2, 'Ein Kollege kommt nach Alkohol riechend zum Nachtdienst. Was ist angemessen?',
  ['Ihn ansprechen und die vorgesetzte Person bzw. Rufbereitschaft informieren, weil die Sicherheit der Bewohner gefährdet ist', 'Nichts sagen, Kollegen hält man den Rücken frei', 'Ihm einen Kaffee geben und allein arbeiten lassen', 'Den Bewohnern davon erzählen'], 0,
  'Die Sicherheit der Pflegebedürftigen geht vor. Loyalität bedeutet nicht, Gefährdungen zu verschweigen.');
s.sc('ets-05', 2, 'Ein Angehöriger bietet dir 50 € als Dankeschön an. Was ist richtig?',
  ['Freundlich ablehnen bzw. die Regeln der Einrichtung beachten (oft Spende in die Teamkasse über die Leitung)', 'Geld annehmen und schweigen', 'Mehr Geld verlangen', 'Das Geld dem Bewohner zurück in den Nachttisch legen'], 0,
  'Viele Arbeitgeber verbieten die Annahme von Geldgeschenken. Transparenz schützt dich.');
s.sc('ets-06', 1, 'Was zeigt im Bewerbungsgespräch am ehesten Teamfähigkeit?',
  ['Ein Beispiel, wie du mit Kolleg:innen eine schwierige Schicht gemeinsam bewältigt hast', '„Ich arbeite am liebsten allein.“', '„Die anderen machen oft Fehler.“', '„Teamarbeit ist mir egal.“'], 0, 'Konkrete Beispiele überzeugen mehr als Behauptungen.');
s.sc('ets-07', 2, 'Du wirst gefragt, wie du mit Stress umgehst. Welche Antwort ist am überzeugendsten?',
  ['„Ich priorisiere, atme kurz durch und hole mir Unterstützung, wenn es nötig ist. Nach dem Dienst gleiche ich mit Bewegung aus.“', '„Ich habe nie Stress.“', '„Dann werde ich laut.“', '„Ich ignoriere Klingeln, bis es ruhiger wird.“'], 0,
  'Gute Antworten sind ehrlich und zeigen Strategien.');
s.sc('ets-08', 2, 'Ein Bewohner beleidigt dich während der Pflege. Was ist eine professionelle Reaktion?',
  ['Ruhig bleiben, Grenze freundlich benennen, nach dem Grund für den Ärger fragen und den Vorfall im Team besprechen', 'Zurückbeleidigen', 'Die Pflege ohne Wort abbrechen und nicht wiederkommen', 'Ihn vor anderen bloßstellen'], 0,
  'Professionelle Grenzen setzen und Ursachen suchen (Schmerz, Angst, Demenz) – und sich selbst Unterstützung holen.');
s.ft('ets-09', 2, 'Beschreibe eine Situation aus deinem Arbeitsalltag, in der du Verantwortung übernommen hast. Was war die Situation, was hast du getan, was war das Ergebnis? (STAR-Methode)',
  ['Situation kurz und anonymisiert beschrieben', 'Aufgabe/Herausforderung benannt', 'Eigenes Handeln konkret beschrieben', 'Ergebnis und was du daraus gelernt hast', 'Bezug zur angestrebten Ausbildung'],
  'Die STAR-Methode (Situation, Task, Action, Result) hilft, Beispiele im Bewerbungsgespräch klar zu erzählen.');
s.mc('ets-10', 2, 'Welche Eigenschaften sind in der Pflege besonders wichtig? (Mehrere richtig)', ['Zuverlässigkeit', 'Einfühlungsvermögen', 'Beobachtungsgabe', 'Belastbarkeit', 'Gleichgültigkeit'], [0, 1, 2, 3], 'Gleichgültigkeit schadet Pflegebedürftigen und Team.');

export default [...r.list, ...l.list, ...a.list, ...s.list];
