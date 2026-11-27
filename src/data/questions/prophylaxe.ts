import { builder } from './builder';

const b = builder({ topic: 'prophylaxe', paths: ['aph', 'pfa'], competence: 'KB1' });

b.sc('pro-01', 1, 'Wie prüfst du, ob eine Hautrötung an der Ferse bereits ein Dekubitus der Kategorie 1 ist?',
  ['Fingertest: Rötung leicht eindrücken – bleibt sie rot, ist sie nicht wegdrückbar', 'Rötung kräftig massieren', 'Mit Eis kühlen und abwarten', 'Mit Desinfektionsmittel abreiben'], 0,
  'Eine nicht wegdrückbare Rötung bei intakter Haut entspricht Kategorie 1. Massage schädigt das Gewebe zusätzlich und ist kontraindiziert.',
  ['dnqp-dekubitus'], 'lehrbuch');

b.mc('pro-02', 2, 'Welche Maßnahmen gehören zur Dekubitusprophylaxe? (Mehrere richtig)',
  ['Bewegungsförderung und individuell geplante Positionswechsel', 'Druckverteilende Hilfsmittel nach Einschätzung', 'Haut regelmäßig inspizieren, besonders an Knochenvorsprüngen', 'Gefährdete Stellen kräftig massieren', 'Fönen und Eisen („Eisen und Föhnen“)'], [0, 1, 2],
  'Der Expertenstandard betont Bewegungsförderung, Druckentlastung und regelmäßige Hautinspektion. Massage sowie „Eisen und Föhnen“ sind überholt und schädlich.',
  ['dnqp-dekubitus'], 'lehrbuch');

b.ma('pro-03', 2, 'Ordne den Prophylaxen jeweils eine passende Maßnahme zu.',
  [['Pneumonieprophylaxe', 'Atemvertiefende Übungen und frühe Mobilisation'], ['Thromboseprophylaxe', 'Bewegungsübungen der Füße, ggf. Kompression nach ärztlicher Anordnung'], ['Kontrakturenprophylaxe', 'Gelenke regelmäßig im physiologischen Ausmaß bewegen'], ['Soor- und Parotitisprophylaxe', 'Gründliche Mundpflege, Kauen anregen'], ['Obstipationsprophylaxe', 'Ausreichend Flüssigkeit, Ballaststoffe, Bewegung']],
  'Die Zuordnung zeigt: Viele Prophylaxen hängen eng mit Bewegung und Flüssigkeit zusammen.',
  undefined, undefined, { distractors: ['Haut täglich mit Franzbranntwein einreiben'] });

b.sc('pro-04', 2, 'Bei welcher Vorerkrankung ist ein medizinischer Thromboseprophylaxestrumpf in der Regel kontraindiziert und darf nicht ohne ärztliche Abklärung angelegt werden?',
  ['Periphere arterielle Verschlusskrankheit (pAVK)', 'Kurzsichtigkeit', 'Leichte Arthrose der Hände', 'Hörminderung'], 0,
  'Bei Durchblutungsstörungen der Arterien kann Kompression das Gewebe gefährden. Kompressionsstrümpfe gibt es nur auf ärztliche Anordnung.',
  ['grundlagen'], 'lehrbuch');

b.mc('pro-05', 2, 'Welche Faktoren erhöhen das Sturzrisiko älterer Menschen? (Mehrere richtig)',
  ['Gang- und Gleichgewichtsstörungen', 'Bestimmte Medikamente, z. B. Schlaf- oder Beruhigungsmittel', 'Häufiger nächtlicher Harndrang', 'Schlecht sitzendes Schuhwerk', 'Gut beleuchtete Wege ohne Stolperfallen'], [0, 1, 2, 3],
  'Der Expertenstandard Sturzprophylaxe unterscheidet personen-, medikamenten- und umgebungsbezogene Risikofaktoren.',
  ['dnqp-sturz'], 'lehrbuch');

b.sc('pro-06', 2, 'Welche Lagerung bevorzugt man zur Druckentlastung des Kreuzbeins im Bett häufig?',
  ['Die 30°-Schräglagerung', 'Die 90°-Seitenlagerung direkt auf dem Hüftknochen', 'Die flache Rückenlage über Stunden', 'Die Bauchlage für alle Bewohner'], 0,
  'Die 30°-Lage entlastet Kreuzbein und Trochanter. Die 90°-Seitenlage belastet den Hüftknochen stark. Bewegungsintervalle werden individuell festgelegt.',
  ['dnqp-dekubitus'], 'lehrbuch');

b.sc('pro-07', 2, 'Warum sollte ein Mensch mit Schluckstörung nach dem Essen noch eine Weile aufrecht sitzen bleiben?',
  ['Um das Zurückfließen von Nahrung und eine Aspiration zu vermeiden', 'Damit er besser einschläft', 'Weil Liegen den Blutzucker erhöht', 'Damit die Zähne geschont werden'], 0,
  'Aufrechtes Sitzen während und etwa 30 Minuten nach dem Essen reduziert das Aspirationsrisiko. Die genaue Dauer richtet sich nach Pflegeplanung und ärztlicher bzw. logopädischer Empfehlung.',
  ['dnqp-ernaehrung', 'grundlagen'], 'lehrbuch');

b.sc('pro-08', 1, 'Was ist Intertrigo?',
  ['Entzündliche Hautschädigung in Hautfalten durch Feuchtigkeit und Reibung', 'Eine Gelenkversteifung', 'Ein Blutgerinnsel in der Vene', 'Eine Pilzinfektion der Mundschleimhaut'], 0,
  'Prophylaxe: Hautfalten nach dem Waschen gut trocknen, Haut-auf-Haut-Kontakt vermeiden (z. B. mit Baumwollstreifen), Feuchtigkeit reduzieren.');

b.mc('pro-09', 2, 'Welche Maßnahmen können einem Sturz in der Nacht vorbeugen? (Mehrere richtig)',
  ['Nachtlicht bzw. Orientierungslicht', 'Klingel und Hilfsmittel in Reichweite', 'Feste, rutschfeste Hausschuhe neben dem Bett', 'Bett in niedrige Position', 'Routinemäßiges Hochziehen der Bettgitter ohne Einwilligung oder Genehmigung'], [0, 1, 2, 3],
  'Bettgitter sind freiheitsentziehende Maßnahmen und erhöhen teils die Verletzungsgefahr (Überklettern). Sie brauchen Einwilligung oder gerichtliche Genehmigung.',
  ['dnqp-sturz', 'bgb'], 'lehrbuch');

b.sc('pro-10', 2, 'Was ist das wichtigste Ziel der Pneumonieprophylaxe bei bettlägerigen Menschen?',
  ['Belüftung der Lunge fördern und Sekretstau vermeiden', 'Den Blutzucker senken', 'Gelenke beweglich halten', 'Die Darmtätigkeit anregen'], 0,
  'Mobilisation, Atemübungen, Oberkörperhochlagerung, Mundpflege und Aspirationsschutz sind Kernelemente.');

b.or('pro-11', 2, 'Bringe die Schritte der Dekubitusprophylaxe im Pflegeprozess in eine sinnvolle Reihenfolge.',
  ['Risiko einschätzen (durch Pflegefachkraft)', 'Maßnahmen planen (Bewegungsplan, Hilfsmittel)', 'Maßnahmen durchführen', 'Haut regelmäßig beobachten und dokumentieren', 'Wirksamkeit überprüfen und anpassen'],
  'Einschätzung, Planung und Evaluation sind Aufgaben der Pflegefachperson (§ 4 PflBG). Assistenzkräfte führen Maßnahmen durch und liefern wichtige Beobachtungen.',
  ['dnqp-dekubitus', 'pflbg'], 'lehrbuch');

b.sc('pro-12', 3, 'Eine Bewohnerin liegt viel und hat eine Spitzfußstellung entwickelt. Welche Prophylaxe wurde offenbar nicht ausreichend durchgeführt?',
  ['Kontrakturenprophylaxe', 'Soorprophylaxe', 'Intertrigoprophylaxe', 'Zystitisprophylaxe'], 0,
  'Spitzfuß ist eine typische Kontraktur bei Bettlägerigkeit, u. a. durch Druck der Bettdecke und fehlende Bewegung. Physiologische Fußstellung und Bewegungsübungen beugen vor.');

b.sc('pro-13', 2, 'Welche Trinkmenge gilt nach DGE als Orientierungswert über Getränke für Erwachsene ab 65 Jahren pro Tag?',
  ['Etwa 1,3 Liter', 'Etwa 0,5 Liter', 'Etwa 4 Liter', 'Etwa 3 Liter'], 0,
  'Die DGE nennt für Menschen ab 65 rund 1,3 Liter Getränke pro Tag (zusätzlich zum Wasser aus fester Nahrung). Bei Herz- oder Nierenerkrankungen legt der Arzt ggf. andere Mengen fest.',
  ['dge-wasser'], 'lehrbuch');

b.ft('pro-14', 2, 'Erläutere, warum frühe und regelmäßige Mobilisation gleich mehreren Prophylaxen dient. Nenne mindestens vier.',
  ['Dekubitus: Druckentlastung', 'Thrombose: Muskelpumpe fördert Rückfluss', 'Pneumonie: bessere Belüftung', 'Kontraktur: Gelenke bleiben beweglich', 'Obstipation: Darmtätigkeit wird angeregt', 'Sturz: Kraft und Gleichgewicht bleiben erhalten'],
  'Mobilisation ist eine „Mehrzweck-Prophylaxe“. Eine gute Antwort erklärt jeweils den Wirkmechanismus.',
  ['dnqp-mobil'], 'lehrbuch', { competence: 'KB5' });

export default b.list;
