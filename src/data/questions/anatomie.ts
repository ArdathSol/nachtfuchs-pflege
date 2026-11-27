import { builder } from './builder';

const b = builder({ topic: 'anatomie', paths: ['aph', 'pfa'], competence: 'KB5' });

b.sc('ana-01', 1, 'Welche Herzkammer pumpt sauerstoffreiches Blut in den Körperkreislauf?',
  ['Linke Herzkammer', 'Rechte Herzkammer', 'Rechter Vorhof', 'Linker Vorhof'], 0,
  'Die linke Kammer pumpt das in der Lunge mit Sauerstoff angereicherte Blut über die Aorta in den Körper. Die rechte Kammer pumpt sauerstoffarmes Blut in die Lunge.');

b.or('ana-02', 2, 'Bringe den Weg des Blutes ab der rechten Herzkammer in die richtige Reihenfolge.',
  ['Rechte Herzkammer', 'Lungenarterie', 'Lungenkapillaren (Gasaustausch)', 'Lungenvenen', 'Linker Vorhof', 'Linke Herzkammer', 'Aorta'],
  'Kleiner Kreislauf (Lunge) und großer Kreislauf (Körper) sind über das Herz verbunden. Merke: Arterien führen vom Herzen weg – auch die Lungenarterie, obwohl sie sauerstoffarmes Blut führt.');

b.ma('ana-03', 1, 'Ordne die Organe ihrer Hauptaufgabe zu.',
  [['Niere', 'Filtert das Blut und bildet Urin'], ['Leber', 'Stoffwechsel, Entgiftung, Galleproduktion'], ['Bauchspeicheldrüse', 'Bildet u. a. Insulin und Verdauungsenzyme'], ['Lunge', 'Gasaustausch von Sauerstoff und Kohlendioxid'], ['Dickdarm', 'Entzieht dem Stuhl Wasser']],
  'Diese Zuordnungen sind Grundlage für das Verständnis vieler Erkrankungen, z. B. Diabetes (Bauchspeicheldrüse) oder Niereninsuffizienz.',
  undefined, undefined, { distractors: ['Bildet rote Blutkörperchen im Erwachsenenalter'] });

b.sc('ana-04', 1, 'Aus welchen drei Schichten besteht die Haut von außen nach innen?',
  ['Oberhaut – Lederhaut – Unterhaut', 'Lederhaut – Oberhaut – Unterhaut', 'Unterhaut – Muskelhaut – Oberhaut', 'Hornhaut – Fettgewebe – Knochenhaut'], 0,
  'Epidermis (Oberhaut), Dermis (Lederhaut) und Subcutis (Unterhaut). Im Alter wird die Haut dünner, trockener und verletzlicher – wichtig für Dekubitus- und Hautpflege.');

b.sc('ana-05', 2, 'Welche Funktion hat das Insulin?',
  ['Es senkt den Blutzucker, indem es die Aufnahme von Glukose in die Zellen ermöglicht', 'Es erhöht den Blutzucker', 'Es regelt den Wasserhaushalt', 'Es steuert die Atmung'], 0,
  'Insulin aus der Bauchspeicheldrüse senkt den Blutzucker. Sein Gegenspieler Glukagon erhöht ihn.');

b.sc('ana-06', 1, 'Wo findet der Gasaustausch in der Lunge statt?',
  ['In den Lungenbläschen (Alveolen)', 'In der Luftröhre', 'Im Kehlkopf', 'In den Bronchien'], 0,
  'In den Alveolen geht Sauerstoff ins Blut über und Kohlendioxid wird abgegeben. Die Atemwege davor leiten die Luft nur.');

b.mc('ana-07', 2, 'Welche Veränderungen sind typisch für den Alterungsprozess? (Mehrere richtig)',
  ['Nachlassendes Durstgefühl', 'Abnahme der Muskelmasse', 'Dünnere, trockenere Haut', 'Nachlassende Seh- und Hörfähigkeit', 'Automatisch fortschreitende Demenz bei allen Menschen'], [0, 1, 2, 3],
  'Viele Veränderungen sind normal, aber Demenz ist eine Erkrankung und keine normale Alterserscheinung. Das verringerte Durstgefühl erklärt die Exsikkosegefahr im Alter.');

b.sc('ana-08', 2, 'Was versteht man unter dem Begriff „distal“?',
  ['Weiter vom Rumpf entfernt', 'Näher am Rumpf', 'Zur Körpermitte hin', 'Auf der Rückseite'], 0,
  'Distal = rumpffern (z. B. Finger), proximal = rumpfnah (z. B. Schulter). Die Begriffe brauchst du bei Wund- und Schmerzbeschreibungen.');

b.ma('ana-09', 2, 'Ordne die Fachbegriffe der Lagebezeichnung zu.',
  [['ventral', 'bauchwärts / vorne'], ['dorsal', 'rückenwärts / hinten'], ['lateral', 'seitlich, von der Mitte weg'], ['kranial', 'kopfwärts']],
  'Lagebezeichnungen sorgen für eine eindeutige Dokumentation, z. B. „Rötung dorsal am Steiß“.',
  undefined, undefined, { distractors: ['in der Mitte des Körpers'] });

b.sc('ana-10', 2, 'Welche Aufgabe hat das Rückenmark?',
  ['Es leitet Nervensignale zwischen Gehirn und Körper und vermittelt Reflexe', 'Es bildet die Gallenflüssigkeit', 'Es speichert Kalzium für die Knochen', 'Es pumpt die Gehirnflüssigkeit'], 0,
  'Das Rückenmark ist Teil des zentralen Nervensystems. Verletzungen können Lähmungen und Gefühlsstörungen unterhalb der Verletzung verursachen.');

b.sc('ana-11', 1, 'Wie viele Liter Urin bildet ein gesunder Erwachsener ungefähr pro Tag?',
  ['Etwa 1,5 Liter', 'Etwa 0,2 Liter', 'Etwa 5 Liter', 'Etwa 10 Liter'], 0,
  'Die normale Tagesurinmenge liegt etwa zwischen 1 und 2 Litern, abhängig von der Trinkmenge. Deutlich weniger kann auf Flüssigkeitsmangel oder Nierenprobleme hinweisen.');

b.sc('ana-12', 2, 'Was ist die Hauptaufgabe der roten Blutkörperchen (Erythrozyten)?',
  ['Sauerstofftransport mit Hilfe des Hämoglobins', 'Abwehr von Krankheitserregern', 'Blutgerinnung', 'Hormonproduktion'], 0,
  'Erythrozyten transportieren Sauerstoff. Leukozyten wehren ab, Thrombozyten sind an der Gerinnung beteiligt.');

b.ma('ana-13', 2, 'Ordne die Blutbestandteile ihrer Funktion zu.',
  [['Erythrozyten', 'Sauerstofftransport'], ['Leukozyten', 'Infektabwehr'], ['Thrombozyten', 'Blutstillung / Gerinnung'], ['Blutplasma', 'Flüssiger Anteil, transportiert Nährstoffe und Stoffwechselprodukte']],
  'Wer Antikoagulanzien („Blutverdünner“) einnimmt, hat eine verlängerte Blutungsneigung – wichtig etwa bei der Rasur oder nach Stürzen.');

b.sc('ana-14', 3, 'Warum sind ältere Menschen besonders anfällig für Stürze durch Blutdruckabfall beim Aufstehen?',
  ['Die Kreislaufregulation passt sich langsamer an Lagewechsel an (orthostatische Reaktion)', 'Weil das Herz im Alter grundsätzlich schneller schlägt', 'Weil die Muskeln im Alter mehr Sauerstoff speichern', 'Weil die Knochen leichter werden'], 0,
  'Beim schnellen Aufstehen versackt Blut in den Beinen; im Alter (und durch Medikamente) wird das schlechter ausgeglichen. Deshalb erst an der Bettkante sitzen, dann aufstehen.');

b.oral('ana-15', 2, 'Mündlich: Erkläre einer Bewohnerin in einfachen Worten, warum sie trotz fehlendem Durst regelmäßig trinken sollte.',
  ['Durstgefühl lässt im Alter nach', 'Der Körper braucht Flüssigkeit für Kreislauf, Nieren, Verdauung und Denken', 'Folgen von zu wenig Trinken: Verwirrtheit, Verstopfung, Schwindel/Sturzgefahr, Harnwegsinfekt', 'Verständliche Sprache, keine Fachbegriffe', 'Vorlieben erfragen, Getränke sichtbar anbieten', 'Wertschätzend und ohne Druck'],
  'Prüfende achten auf fachliche Richtigkeit und auf eine adressatengerechte, wertschätzende Erklärung.',
  undefined, undefined, { competence: 'KB2' });

export default b.list;
