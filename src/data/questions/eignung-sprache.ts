import { builder } from './builder';

/**
 * Eignungstest – Sprache. Die tatsächlichen Testinhalte der Schule sind unbekannt.
 * Alle Aufgaben sind eigenständige Übungen.
 */
const d = builder({ topic: 'et-deutsch', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

d.sc('etd-01', 1, 'Welches Wort ist richtig geschrieben?', ['Rhythmus', 'Rythmus', 'Rhytmus', 'Rytmus'], 0, 'Richtig ist „Rhythmus“ – mit zwei h.');
d.sc('etd-02', 1, 'Welcher Satz ist richtig geschrieben?', ['Ich hoffe, dass es Ihnen gut geht.', 'Ich hoffe das es Ihnen gut geht.', 'Ich hoffe, das es ihnen gut geht.', 'Ich hoffe dass es ihnen gut geht.'], 0,
  '„dass“ leitet einen Nebensatz ein (Komma davor). In der höflichen Anrede schreibt man „Ihnen“ groß.');
d.sc('etd-03', 1, 'Welches Wort ist richtig?', ['Krankenschwester', 'Krankenschwerster', 'Krankenschwäster', 'Krankkenschwester'], 0, 'Zusammengesetztes Nomen aus „Kranke“ und „Schwester“.');
d.sc('etd-04', 2, 'Setze richtig ein: „Wir haben ___ Bewohnerin beim Aufstehen geholfen.“', ['der', 'die', 'den', 'dem'], 0,
  '„helfen“ verlangt den Dativ: Wem helfen wir? – der Bewohnerin.');
d.sc('etd-05', 2, 'Welche Form ist richtig? „Gestern ___ ich bis 6 Uhr Nachtdienst.“', ['hatte', 'habe', 'hab gehabt', 'hätte'], 0,
  'Präteritum von „haben“ in der 1. Person: „ich hatte“. Für vergangene, abgeschlossene Ereignisse im Bericht passend.');
d.mc('etd-06', 2, 'Welche Wörter werden großgeschrieben? (Mehrere richtig)', ['das Waschen (Nomen)', 'beim Essen', 'die Pflege', 'schnell (Adjektiv)', 'morgen (Zeitangabe „morgen früh“)'], [0, 1, 2],
  'Nomen und nominalisierte Verben („das Waschen“, „beim Essen“) werden großgeschrieben. Adjektive und Adverbien wie „schnell“ oder „morgen“ klein.');
d.sc('etd-07', 2, 'Wo fehlt ein Komma? „Nachdem sie gegessen hatte wollte Frau B. schlafen.“', ['Nach „hatte“', 'Nach „Nachdem“', 'Nach „Frau B.“', 'Es fehlt kein Komma'], 0,
  'Der Nebensatz „Nachdem sie gegessen hatte“ wird vom Hauptsatz durch ein Komma getrennt.');
d.ma('etd-08', 2, 'Ordne die Fremdwörter ihrer Bedeutung zu.', [['Prophylaxe', 'Vorbeugung'], ['Mobilisation', 'In Bewegung bringen'], ['Dokumentation', 'Schriftliche Aufzeichnung'], ['Inkontinenz', 'Unfähigkeit, Urin oder Stuhl zu halten'], ['Assistenz', 'Unterstützung, Mitarbeit']],
  'Viele Fremdwörter aus dem Pflegealltag tauchen in Eignungstests auf.', undefined, undefined, { distractors: ['Fortbildung'] });
d.sc('etd-09', 2, 'Welches Wort ist das Gegenteil von „selbstständig“?', ['abhängig', 'eigenständig', 'unabhängig', 'aktiv'], 0, '„Eigenständig“ und „unabhängig“ sind ähnlich, „abhängig“ ist das Gegenteil.');
d.sc('etd-10', 2, 'Welche Schreibweise ist richtig?', ['Das ist ein großer Unterschied.', 'Das ist ein grosser Unterschied.', 'Das ist ein großer unterschied.', 'Das ist ein grooßer Unterschied.'], 0,
  'Nach langem Vokal (o) steht in Deutschland „ß“. Nomen wie „Unterschied“ werden großgeschrieben.');

const t = builder({ topic: 'et-text', paths: ['et'], competence: 'ET', sources: ['eignung-eigen'], verification: 'lehrbuch' });

const TEXT1 = 'Text: Herr Krause ist 82 Jahre alt und lebt seit zwei Jahren im Haus Lindenhof. Früher war er Tischler. Er steht gern früh auf, trinkt morgens schwarzen Kaffee und liest die Zeitung. Seit einem Sturz im Frühjahr benutzt er einen Rollator. Nachmittags bastelt er in der Werkstatt des Hauses kleine Vogelhäuser, die beim Sommerfest verkauft werden. Seine Tochter besucht ihn jeden Sonntag.';
t.sc('ett-01', 1, 'Welchen Beruf hatte Herr Krause?', ['Tischler', 'Gärtner', 'Lehrer', 'Busfahrer'], 0, 'Steht im zweiten Satz.', undefined, undefined, { case: TEXT1 });
t.sc('ett-02', 1, 'Seit wann benutzt Herr Krause einen Rollator?', ['Seit einem Sturz im Frühjahr', 'Seit seinem Einzug vor zwei Jahren', 'Seit dem Sommerfest', 'Seit seiner Geburt'], 0, 'Der Text nennt den Sturz im Frühjahr als Grund.', undefined, undefined, { case: TEXT1 });
t.sc('ett-03', 2, 'Welche Aussage lässt sich aus dem Text NICHT ableiten?', ['Herr Krause trinkt abends Tee', 'Herr Krause ist handwerklich aktiv', 'Herr Krause bekommt regelmäßig Besuch', 'Herr Krause ist Frühaufsteher'], 0,
  'Über abendliche Getränke steht nichts im Text. Die anderen Aussagen sind belegt.', undefined, undefined, { case: TEXT1 });
t.sc('ett-04', 2, 'Welche Information wäre für die Biografiearbeit mit Herrn Krause am nützlichsten?', ['Er war Tischler und bastelt gern mit Holz', 'Das Haus heißt Lindenhof', 'Das Sommerfest findet statt', 'Er ist 82 Jahre alt'], 0,
  'Beruf und Hobby geben Anknüpfungspunkte für Gespräche und Beschäftigung.', undefined, undefined, { case: TEXT1 });

const TEXT2 = 'Text: Ausreichend zu trinken ist im Alter besonders wichtig. Weil das Durstgefühl nachlässt, trinken viele ältere Menschen zu wenig. Die Folgen können Kopfschmerzen, Verstopfung, Verwirrtheit und Stürze sein. Hilfreich ist es, Getränke gut sichtbar hinzustellen, Lieblingsgetränke anzubieten und das Trinken an feste Gewohnheiten zu koppeln, etwa an jede Mahlzeit. Wer an einer Herz- oder Nierenerkrankung leidet, sollte die Trinkmenge mit der Ärztin oder dem Arzt absprechen.';
t.sc('ett-05', 1, 'Warum trinken viele ältere Menschen zu wenig?', ['Weil das Durstgefühl nachlässt', 'Weil Getränke zu teuer sind', 'Weil sie keine Getränke mögen', 'Weil Ärzte es verbieten'], 0, 'Der zweite Satz nennt den Grund.', undefined, undefined, { case: TEXT2 });
t.mc('ett-06', 2, 'Welche Folgen von zu wenig Trinken nennt der Text? (Mehrere richtig)', ['Verwirrtheit', 'Verstopfung', 'Stürze', 'Kopfschmerzen', 'Hautausschlag'], [0, 1, 2, 3], 'Hautausschlag wird nicht genannt.', undefined, undefined, { case: TEXT2 });
t.sc('ett-07', 2, 'Für wen gilt laut Text eine besondere Regel?', ['Für Menschen mit Herz- oder Nierenerkrankung', 'Für alle Menschen über 90', 'Für Menschen mit Diabetes', 'Für Kinder'], 0, 'Der letzte Satz nennt Herz- und Nierenerkrankungen.', undefined, undefined, { case: TEXT2 });
t.sc('ett-08', 2, 'Was ist die beste Überschrift für den Text?', ['Trinken im Alter – warum es wichtig ist', 'Die besten Kaffeesorten', 'Stürze im Krankenhaus', 'Ernährung von Kindern'], 0, 'Die Überschrift soll das Hauptthema treffen.', undefined, undefined, { case: TEXT2 });

const TEXT3 = 'Text: Die Station 3 hat neue Dienstzeiten. Der Frühdienst beginnt ab dem 1. März um 6:15 Uhr statt um 6:00 Uhr und endet um 14:30 Uhr. Der Spätdienst dauert von 14:00 bis 21:30 Uhr. Der Nachtdienst beginnt um 21:15 Uhr und endet um 6:30 Uhr. Die Übergabezeiten bleiben jeweils 15 Minuten. Fragen beantwortet die Wohnbereichsleitung.';
t.sc('ett-09', 2, 'Wann endet der Nachtdienst nach dem neuen Plan?', ['6:30 Uhr', '6:00 Uhr', '6:15 Uhr', '21:15 Uhr'], 0, 'Im Text steht: Nachtdienst 21:15 bis 6:30 Uhr.', undefined, undefined, { case: TEXT3 });
t.nu('ett-10', 3, 'Wie viele Stunden dauert der Nachtdienst nach dem neuen Plan? (Dezimalzahl, z. B. 9,25)', 9.25, 0.01, 'Stunden',
  '21:15 bis 6:30 Uhr = 9 Stunden 15 Minuten = 9,25 Stunden.', undefined, undefined, { case: TEXT3 });

export default [...d.list, ...t.list];
