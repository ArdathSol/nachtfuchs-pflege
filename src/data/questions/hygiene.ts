import { builder } from './builder';

const b = builder({ topic: 'hygiene', paths: ['aph', 'pfa'], competence: 'KB1', sources: ['krinko-hh'], verification: 'quelle' });

b.sc('hyg-01', 1, 'Wie lange müssen die Hände bei der hygienischen Händedesinfektion mit einem üblichen alkoholischen Präparat mindestens feucht gehalten werden?',
  ['Mindestens 30 Sekunden bzw. so lange, wie der Hersteller angibt', 'Etwa 5 Sekunden, bis das Mittel verteilt ist', 'Genau 2 Minuten', 'Bis die Hände sich kühl anfühlen'], 0,
  'Die KRINKO-Empfehlung verlangt, die vom Hersteller deklarierte Einwirkzeit einzuhalten; bei üblichen Präparaten sind das 30 Sekunden. Die Hände müssen in dieser Zeit vollständig benetzt bleiben, ggf. Mittel nachnehmen.');

b.mc('hyg-02', 1, 'Welche Situationen sind Indikationen für eine hygienische Händedesinfektion nach dem 5-Momente-Modell? (Mehrere richtig)',
  ['Vor dem Kontakt mit der pflegebedürftigen Person', 'Vor einer aseptischen Tätigkeit, z. B. vor dem Anreichen von Augentropfen', 'Nach Kontakt mit potenziell infektiösem Material', 'Nach Kontakt mit der unmittelbaren Umgebung der Person', 'Nur wenn die Hände sichtbar verschmutzt sind'], [0, 1, 2, 3],
  'Die fünf Momente: vor Kontakt, vor aseptischen Tätigkeiten, nach Kontakt mit infektiösem Material, nach Kontakt und nach Kontakt mit der unmittelbaren Umgebung. Sichtbare Verschmutzung ist ein Grund zum Waschen, aber nicht die einzige Indikation.',
  ['krinko-hh', 'who-5m']);

b.sc('hyg-03', 1, 'Warum sind Ringe, Armbanduhren und Armbänder bei Tätigkeiten mit Händedesinfektion nicht erlaubt?',
  ['Unter Schmuck bleiben Erreger zurück und die Desinfektion wirkt dort nicht zuverlässig', 'Schmuck kann vom Desinfektionsmittel beschädigt werden', 'Aus Gründen der Kleiderordnung', 'Nur weil Bewohner sich daran stören könnten'], 0,
  'Laut KRINKO dürfen an Händen und Unterarmen keine Schmuckstücke, Uhren oder Ringe getragen werden, weil darunter die Keimzahl erhöht ist und die Desinfektion nicht sicher erreicht wird.');

b.sc('hyg-04', 2, 'Eine Bewohnerin hat eine nachgewiesene Norovirus-Infektion. Welches Händedesinfektionsmittel ist geeignet?',
  ['Ein Mittel mit Wirkbereich „begrenzt viruzid PLUS“ oder „viruzid“', 'Jedes Mittel mit Wirkbereich „begrenzt viruzid“', 'Nur Seife und Wasser, Desinfektion ist unwirksam', 'Ein Hautpflegemittel mit Alkoholanteil'], 0,
  'Noroviren sind unbehüllte Viren. Das RKI empfiehlt Mittel mit nachgewiesener Wirksamkeit – „begrenzt viruzid PLUS“ oder „viruzid“. „Begrenzt viruzid“ wirkt nur gegen behüllte Viren.',
  ['rki-noro']);

b.sc('hyg-05', 2, 'Bei einer Clostridioides-difficile-Infektion wird zusätzlich zur Händedesinfektion oft das Händewaschen empfohlen. Warum?',
  ['Die Sporen werden von alkoholischen Mitteln nicht sicher abgetötet und können mechanisch abgewaschen werden', 'Weil Händewaschen grundsätzlich wirksamer ist als Desinfektion', 'Weil Alkohol bei Durchfall die Haut reizt', 'Weil das Gesundheitsamt Händewaschen in jedem Fall vorschreibt'], 0,
  'C. difficile bildet Sporen, gegen die Alkohol kaum wirkt. Deshalb wird nach der Desinfektion zusätzlich gewaschen, um Sporen mechanisch zu entfernen. Die genaue Reihenfolge regelt der Hygieneplan der Einrichtung.',
  ['rki-cdiff'], 'lehrbuch');

b.sc('hyg-06', 1, 'Was gilt nach TRBA 250 für eine gebrauchte Kanüle (z. B. nach einer delegierten Blutzuckermessung mit Pen-Nadel)?',
  ['Sofort ohne Zurückstecken der Schutzkappe in einen durchstichsicheren Abwurfbehälter', 'Schutzkappe wieder aufsetzen und in den Hausmüll', 'Im Zimmer ablegen und später gesammelt entsorgen', 'In eine leere Plastikflasche stecken'], 0,
  'Das Zurückstecken (Recapping) ist wegen Stichverletzungsgefahr verboten. Gebrauchte spitze und scharfe Gegenstände kommen direkt in einen stich- und bruchfesten Abwurfbehälter.',
  ['trba250']);

b.or('hyg-07', 2, 'Bringe die Schritte zum Anlegen der Schutzausrüstung vor dem Betreten eines Isolierzimmers in eine sinnvolle Reihenfolge.',
  ['Hygienische Händedesinfektion', 'Schutzkittel anlegen und schließen', 'Mund-Nasen-Schutz bzw. Atemschutzmaske anlegen', 'Ggf. Schutzbrille aufsetzen', 'Einmalhandschuhe anziehen (über die Kittelbündchen)'],
  'Handschuhe werden zuletzt angezogen, damit sie sauber bleiben und die Bündchen des Kittels überdecken. Die genaue Reihenfolge kann im Hygieneplan der Einrichtung abweichend geregelt sein.',
  ['krinko-basis', 'grundlagen'], 'offen');

b.sc('hyg-08', 1, 'Wann ist das Tragen medizinischer Einmalhandschuhe angezeigt?',
  ['Bei möglichem Kontakt mit Blut, Ausscheidungen, Sekreten oder Schleimhäuten', 'Bei jeder Begrüßung per Handschlag', 'Grundsätzlich während der ganzen Schicht', 'Nur bei Personen mit bekannter Infektion'], 0,
  'Handschuhe schützen vor Kontamination bei erwartbarem Kontakt mit Körperflüssigkeiten. Die KRINKO warnt vor unnötigem Tragen; Handschuhe ersetzen nicht die Händedesinfektion vor und nach dem Tragen.',
  ['krinko-handschuhe', 'krinko-hh']);

b.sc('hyg-09', 2, 'Du hast Einmalhandschuhe für die Intimpflege getragen und musst jetzt das Bett frisch beziehen. Was ist richtig?',
  ['Handschuhe ausziehen, Hände desinfizieren, dann mit dem sauberen Arbeitsschritt fortfahren', 'Handschuhe anlassen und nur mit Desinfektionsmittel abreiben', 'Handschuhe anlassen, das spart Material', 'Handschuhe ausziehen, ohne Desinfektion weiterarbeiten'], 0,
  'Nach Tätigkeiten an unreinen Bereichen werden Handschuhe abgelegt und die Hände desinfiziert, bevor saubere Tätigkeiten folgen. Handschuhe können Mikroperforationen haben.',
  ['krinko-hh', 'krinko-handschuhe']);

b.sc('hyg-10', 2, 'Wie werden patientennahe Flächen (z. B. Nachttisch) in der Regel desinfiziert?',
  ['Als Wischdesinfektion mit gelistetem Mittel unter Beachtung der Einwirkzeit', 'Durch Aufsprühen und sofortiges Trockenreiben', 'Durch Abwischen mit Wasser und Spülmittel', 'Durch Lüften des Zimmers'], 0,
  'Die Wischdesinfektion ist Standard, weil sie die Fläche mechanisch erfasst. Sprühdesinfektion erreicht Flächen ungleichmäßig und belastet die Atemwege; sie ist nur für schwer zugängliche Stellen vorgesehen.',
  ['krinko-basis'], 'lehrbuch');

b.mc('hyg-11', 2, 'Ein Bewohner ist mit MRSA besiedelt und lebt im Pflegeheim. Welche Maßnahmen gehören typischerweise zur Basishygiene bzw. zu erweiterten Maßnahmen? (Mehrere richtig)',
  ['Konsequente Händedesinfektion', 'Schutzkittel und Handschuhe bei engem Körperkontakt, z. B. Körperpflege, nach Hygieneplan', 'Information des Teams und Weitergabe bei Verlegung', 'Komplettes Verbot der Teilnahme an Gemeinschaftsaktivitäten in jedem Fall', 'Antibiotikagabe durch die Pflege ohne Anordnung'], [0, 1, 2],
  'Händehygiene ist die wichtigste Maßnahme. Erweiterte Maßnahmen richten sich nach Risikobewertung und Hygieneplan. Pauschale soziale Isolation ist im Heim meist nicht angezeigt; Medikamente gibt es nur auf ärztliche Anordnung.',
  ['krinko-mrsa'], 'lehrbuch');

b.sc('hyg-12', 1, 'Welche Aussage zur Hautpflege der eigenen Hände ist richtig?',
  ['Regelmäßige Hautpflege schützt vor Hautschäden; geschädigte Haut ist schwer zu desinfizieren', 'Hautpflege ist unnötig, weil Desinfektionsmittel rückfettend sind', 'Hände sollten möglichst oft gewaschen statt desinfiziert werden', 'Risse in der Haut sind hygienisch unbedenklich'], 0,
  'Desinfektion ist hautschonender als häufiges Waschen. Hautschutz und -pflege beugen Rissen vor, in denen sich Erreger halten können.',
  ['krinko-hh', 'bgw']);

b.sc('hyg-13', 2, 'Bei einer Bewohnerin wird Skabies (Krätze) festgestellt. Was ist eine typische Schutzmaßnahme für Pflegende?',
  ['Schutzkittel und Handschuhe bei Körperkontakt; Wäsche nach Plan behandeln', 'Nur eine FFP2-Maske tragen', 'Keine besonderen Maßnahmen, Krätze ist nicht übertragbar', 'Händedesinfektion reicht allein immer aus'], 0,
  'Skabies wird vor allem durch längeren Hautkontakt übertragen. Schutzkittel und Handschuhe sowie der richtige Umgang mit Wäsche sind wichtig. Händedesinfektionsmittel wirken gegen Milben nicht sicher.',
  ['rki-skabies'], 'lehrbuch');

b.ma('hyg-14', 2, 'Ordne die Begriffe ihrer Bedeutung zu.',
  [['Desinfektion', 'Abtöten bzw. Inaktivieren krankmachender Erreger bis auf ein ungefährliches Maß'], ['Sterilisation', 'Abtötung aller Mikroorganismen einschließlich Sporen'], ['Reinigung', 'Entfernen von Schmutz, meist mit Wasser und Reinigungsmittel'], ['Antiseptik', 'Keimreduktion auf Haut, Schleimhaut oder Wunden']],
  'Diese Grundbegriffe tauchen in fast jeder Hygieneprüfung auf. Sterilisation ist das „Höchste“; Desinfektion reduziert gezielt Krankheitserreger.',
  ['grundlagen'], 'lehrbuch', { distractors: ['Lüften eines Raumes zur Geruchsbeseitigung'] });

b.sc('hyg-15', 2, 'Was ist der Hauptzweck eines Hygieneplans in einer Pflegeeinrichtung?',
  ['Er legt innerbetriebliche Verfahren zur Infektionshygiene verbindlich fest', 'Er ersetzt die Fortbildung der Mitarbeitenden', 'Er dient nur der Heimaufsicht als Nachweis', 'Er regelt die Dienstplanung'], 0,
  'Nach § 36 IfSG müssen u. a. Pflegeeinrichtungen innerbetriebliche Verfahrensweisen zur Infektionshygiene in Hygieneplänen festlegen. Er ist für alle Mitarbeitenden verbindlich.',
  ['ifsg'], 'quelle');

b.ft('hyg-16', 2, 'Erkläre einer neuen Kollegin in eigenen Worten, warum die Händedesinfektion die wichtigste Einzelmaßnahme gegen Infektionen in der Pflege ist und worauf sie bei der Durchführung achten muss.',
  ['Hände sind der Hauptübertragungsweg für Erreger', 'Desinfektion wirkt schnell und ist hautschonender als Waschen', 'Ausreichend Mittel, alle Handbereiche (Fingerkuppen, Daumen, Zwischenräume)', 'Einwirkzeit einhalten (meist 30 s, Herstellerangabe)', 'Kein Schmuck, kurze Nägel, kein Nagellack/künstliche Nägel', 'Richtige Momente/Indikationen nennen'],
  'Eine gute Antwort verbindet das „Warum“ (Übertragungsweg Hände) mit dem „Wie“ (Technik, Zeit, Voraussetzungen) und nennt die Indikationen.',
  ['krinko-hh', 'who-5m'], 'quelle', { competence: 'KB2' });

export default b.list;
