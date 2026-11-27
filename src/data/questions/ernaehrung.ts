import { builder } from './builder';

const b = builder({ topic: 'ernaehrung', paths: ['aph', 'pfa'], competence: 'KB1', sources: ['dnqp-ernaehrung'] });

b.mc('ern-01', 2, 'Welche Zeichen können auf eine Mangelernährung hinweisen? (Mehrere richtig)',
  ['Ungewollter Gewichtsverlust', 'Kleidung sitzt plötzlich lockerer', 'Nachlassende Kraft und Appetit', 'Häufig unvollständig gegessene Mahlzeiten', 'Stabiles Gewicht über Monate'], [0, 1, 2, 3],
  'Der Expertenstandard Ernährungsmanagement verlangt, Hinweise auf Mangelernährung früh zu erkennen und an die Fachkraft weiterzugeben.', undefined, 'lehrbuch');

b.nu('ern-02', 2, 'Berechne den BMI: Körpergewicht 54 kg, Körpergröße 1,60 m. (Auf eine Nachkommastelle runden)', 21.1, 0.1, 'kg/m²',
  'BMI = Gewicht ÷ (Größe × Größe) = 54 ÷ 2,56 ≈ 21,1. Bei älteren Menschen ist der BMI nur ein grober Hinweis; Gewichtsverlauf ist aussagekräftiger.', ['grundlagen'], 'lehrbuch');

b.mc('ern-03', 2, 'Welche Zeichen deuten auf eine Schluckstörung hin? (Mehrere richtig)',
  ['Husten oder Räuspern beim oder nach dem Essen', 'Gurgelnde, „nasse“ Stimme nach dem Schlucken', 'Speisereste bleiben im Mund', 'Häufige Lungenentzündungen', 'Freude am Essen und zügiges, problemloses Schlucken'], [0, 1, 2, 3],
  'Solche Beobachtungen müssen weitergegeben werden; eine Schluckdiagnostik erfolgt durch Ärzte bzw. Logopädie.', ['grundlagen'], 'lehrbuch');

b.sc('ern-04', 2, 'Wie reichst du Essen bei einem Menschen mit Schluckstörung an?',
  ['Aufrecht sitzend, kleine Portionen, Zeit lassen, auf Augenhöhe, Schlucken abwarten', 'Im Liegen, damit er entspannt ist', 'Große Löffel, damit es schneller geht', 'Von oben im Stehen anreichen'], 0,
  'Aufrechte Haltung und leicht nach vorn geneigter Kopf erleichtern das Schlucken. Stehendes Anreichen führt zu Überstrecken des Kopfes und erhöht die Aspirationsgefahr.', ['grundlagen'], 'lehrbuch');

b.sc('ern-05', 2, 'Was bedeutet „angedickte Flüssigkeit“ bei Dysphagie?',
  ['Getränke werden mit Andickungsmittel nach Vorgabe verdickt, damit sie langsamer fließen', 'Getränke werden mit Zucker gesüßt', 'Getränke werden nur noch kalt gegeben', 'Der Mensch bekommt keine Getränke mehr'], 0,
  'Dünne Flüssigkeiten sind am schwersten zu kontrollieren. Die Konsistenz wird ärztlich/logopädisch festgelegt und muss genau eingehalten werden.', ['grundlagen'], 'lehrbuch');

b.sc('ern-06', 2, 'Was ist bei der Nahrungsgabe über eine PEG-Sonde (als delegierte Maßnahme) zur Aspirationsvermeidung wichtig?',
  ['Oberkörper erhöht lagern – während und eine Zeit nach der Gabe', 'Flach auf dem Rücken lagern', 'Sondenkost möglichst schnell einlaufen lassen', 'Keine Mundpflege, da nicht gegessen wird'], 0,
  'Oberkörperhochlage reduziert Reflux. Mundpflege ist gerade bei Sondenernährung wichtig. Art, Menge und Geschwindigkeit sind ärztlich angeordnet.', ['grundlagen'], 'lehrbuch', { competence: 'KB3' });

b.ma('ern-07', 2, 'Ordne die Nährstoffe ihrer Hauptaufgabe zu.',
  [['Kohlenhydrate', 'Schnelle Energielieferanten'], ['Eiweiß (Proteine)', 'Baustoff für Muskeln, Gewebe, Wundheilung'], ['Fette', 'Energiespeicher, Träger fettlöslicher Vitamine'], ['Ballaststoffe', 'Fördern die Darmtätigkeit']],
  'Bei Dekubitus und Wunden ist ausreichend Eiweiß besonders wichtig.', ['grundlagen'], 'lehrbuch', { distractors: ['Erhöhen grundsätzlich den Blutdruck'] });

b.sc('ern-08', 2, 'Ein Bewohner mit Demenz läuft beim Essen ständig herum und isst kaum. Was kann helfen?',
  ['Fingerfood anbieten, das im Gehen gegessen werden kann', 'Ihn am Stuhl festbinden', 'Mahlzeiten streichen, bis er sitzt', 'Nur noch hochkalorische Trinknahrung ohne Rücksprache'], 0,
  'Fingerfood (Eat-by-walking) ermöglicht Nahrungsaufnahme trotz Bewegungsdrang und erhält Selbstständigkeit.', ['dnqp-ernaehrung', 's3-demenz'], 'lehrbuch');

b.sc('ern-09', 1, 'Was ist ein Trinkprotokoll?',
  ['Eine Aufzeichnung der tatsächlich getrunkenen Mengen über den Tag', 'Ein Plan, wann Getränke gekauft werden', 'Eine Liste der Lieblingsgetränke', 'Ein ärztliches Rezept'], 0,
  'Nur tatsächlich Getrunkenes eintragen, nicht das Angebotene. Ein Trinkprotokoll ist nur sinnvoll, wenn es zeitnah und genau geführt wird.', ['grundlagen'], 'lehrbuch');

b.nu('ern-10', 2, 'Frau M. hat bis 18 Uhr getrunken: 2 Tassen Tee à 150 ml, 1 Glas Wasser à 200 ml, 1 Becher Kakao à 250 ml und eine halbe Flasche Saftschorle (Flasche 500 ml). Wie viele Milliliter sind das?', 1000, 0, 'ml',
  '300 + 200 + 250 + 250 = 1000 ml. Bis zum Orientierungswert von etwa 1,3 l fehlen noch rund 300 ml.', ['dge-wasser'], 'lehrbuch');

b.mc('ern-11', 2, 'Wie kannst du die Trinkmenge bei älteren Menschen fördern? (Mehrere richtig)',
  ['Getränke sichtbar und in Reichweite stellen', 'Lieblingsgetränke anbieten', 'Regelmäßig aktiv anbieten, z. B. bei jedem Kontakt', 'Gefäße nutzen, die gut zu halten sind', 'Abends grundsätzlich nichts mehr anbieten'], [0, 1, 2, 3],
  'Gerade wenn Durst nachlässt, braucht es aktive Angebote. Nächtliche Toilettengänge werden besser durch Verteilung über den Tag als durch Verbot reduziert.', ['dge-wasser', 'grundlagen'], 'lehrbuch');

b.sc('ern-12', 3, 'Warum ist der Gewichtsverlauf bei älteren Menschen oft aussagekräftiger als ein einzelner BMI-Wert?',
  ['Ein ungewollter Gewichtsverlust zeigt ein Ernährungsrisiko auch bei „normalem“ BMI früh an', 'Weil Waagen im Alter ungenau sind', 'Weil der BMI nur für Kinder gilt', 'Weil Gewicht im Alter keine Bedeutung hat'], 0,
  'Ein Verlust von mehreren Prozent in wenigen Monaten ist ein Warnsignal – unabhängig vom Ausgangsgewicht.', undefined, 'lehrbuch');

b.sc('ern-13', 2, 'Welche Kost ist bei einer ärztlich festgelegten Diabetes-Ernährung heute in der Regel richtig?',
  ['Ausgewogene Mischkost mit Rücksicht auf Kohlenhydratmenge und -art, keine speziellen „Diabetikerprodukte“ nötig', 'Strikt zuckerfreie Spezialprodukte zu jeder Mahlzeit', 'Möglichst keine Kohlenhydrate', 'Nur Obst und Gemüse'], 0,
  'Spezielle Diabetikerlebensmittel gelten als überholt. Wichtig sind regelmäßige Mahlzeiten und das Zusammenspiel mit der Medikation.', ['nvl-diabetes'], 'lehrbuch');

b.ft('ern-14', 2, 'Fallaufgabe: Frau M. hat in vier Wochen 3 kg abgenommen und lässt das Abendbrot oft stehen. Was beobachtest du, was tust du, was gibst du weiter?',
  ['Mögliche Ursachen beobachten: Kauprobleme/Prothese, Schluckstörung, Schmerzen, Stimmung, Vorlieben', 'Essgewohnheiten und Lieblingsspeisen erfragen', 'Essen ansprechend und in Ruhe anbieten, ggf. kleine Zwischenmahlzeiten', 'Ess- und Trinkmengen dokumentieren', 'Gewichtsverlust an Pflegefachkraft melden (Ernährungsassessment)', 'Keine eigenmächtige Trinknahrung ohne Absprache'],
  'Der Gewichtsverlust ist ein Warnsignal. Die Antwort soll Ursachen, Unterstützung und Weitergabe verbinden.', undefined, 'lehrbuch', { case: 'Frau M., 88, lebt seit einem Jahr im Pflegeheim. Ihr Mann ist vor zwei Monaten gestorben.' });

export default b.list;
