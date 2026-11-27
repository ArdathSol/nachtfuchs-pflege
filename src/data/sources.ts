/**
 * Quellenregister. „checked“ = Datum, an dem die Quelle für diese App
 * abgerufen bzw. abgeglichen wurde. Fragen verweisen über die ID hierauf.
 */
export interface Source {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  /** Stand des Dokuments laut Quelle */
  edition?: string;
  checked: string;
  kind: 'gesetz' | 'verordnung' | 'behörde' | 'leitlinie' | 'standard' | 'empfehlung' | 'grundlagen' | 'nutzerangabe';
  note?: string;
}

const C = '2026-11-26';

export const SOURCES: Source[] = [
  // --- Recht: Pflegefachassistenz (neu, ab 1.1.2027) ---
  { id: 'pflfassg', title: 'Pflegefachassistenzgesetz (PflFAssG)', publisher: 'Bund, BGBl. 2025 I Nr. 259', url: 'https://www.gesetze-im-internet.de/pflfassg/', edition: 'vom 28.10.2025, überwiegend in Kraft ab 01.01.2027', checked: C, kind: 'gesetz', note: 'Genutzt: § 10 (Zugang, auch per positiver Prognose der Pflegeschule), § 11 (Anrechnung/Verkürzung), § 52 (Übergang landesrechtlicher Ausbildungen).' },
  { id: 'pflfassaprv', title: 'Pflegefachassistenz-Ausbildungs- und -Prüfungsverordnung (PflFAssAPrV)', publisher: 'Bund, BGBl. 2026 I Nr. 166', url: 'https://www.gesetze-im-internet.de/pflfassaprv/', edition: 'vom 02.06.2026, überwiegend in Kraft ab 01.01.2027', checked: C, kind: 'verordnung', note: 'Prüfungsdetails wurden aus der Bundesrats-Drucksache 46/26 entnommen, weil der amtliche Text bei Abruf noch als „zukünftig in Kraft“ ohne Wortlaut angezeigt wurde. Abweichungen der Endfassung (Bundesrats-Maßgaben) sind möglich.' },
  { id: 'brdrs-46-26', title: 'Bundesrats-Drucksache 46/26: Entwurf PflFAssAPrV', publisher: 'Bundesrat', url: 'https://dserver.bundestag.de/brd/2026/0046-26.pdf', edition: '22.01.2026', checked: C, kind: 'verordnung', note: 'Schriftlich 2 × 120 Min. (§ 27), mündlich 20–30 Min. (§ 34), praktisch max. 120 Min. (§§ 38–39); Kompetenzbereiche I–V (Anlage 1); Stunden Anlage 2.' },
  { id: 'bibb-rp-pfa', title: 'Rahmenpläne der Fachkommission nach § 53 PflBG für die Pflegefachassistenz', publisher: 'BIBB / Fachkommission', url: 'https://www.bibb.de/de/86562.php', edition: 'online seit Juli 2026 (empfehlende Wirkung)', checked: C, kind: 'empfehlung', note: 'Inhalte nicht vollständig ausgewertet; dienen als Orientierung für die Kompetenzbereiche.' },
  { id: 'bibb-kopro', title: 'Empfehlungen zu Kompetenzfeststellung und Prognoseentscheidungen in der Pflegefachassistenz', publisher: 'BIBB', url: 'https://www.bibb.de/dokumente/pdf/AB26_KoPro-Empfehlungen_Pflegefachassistenz.pdf', edition: '2026', checked: C, kind: 'empfehlung', note: 'Nur Existenz und Gliederung geprüft (Verfahren nach §§ 10, 11 PflFAssG).' },
  { id: 'pflbg', title: 'Pflegeberufegesetz (PflBG), § 4 Vorbehaltene Tätigkeiten', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/pflbg/__4.html', checked: C, kind: 'gesetz' },

  // --- Recht: Brandenburg (alt, Altenpflegehilfe) ---
  { id: 'bbg-altpflhg', title: 'Brandenburgisches Altenpflegehilfegesetz (BbgAltPflHG)', publisher: 'Land Brandenburg', url: 'https://bravors.brandenburg.de/gesetze/bbgaltpflhg', edition: 'zuletzt geändert 24.03.2026', checked: C, kind: 'gesetz', note: '§ 4: Zugang grundsätzlich mit Berufsbildungsreife oder gleichgestelltem Abschluss; § 3 Abs. 7: Nichtschülerprüfung möglich.' },
  { id: 'altpflhilfeaprv', title: 'Altenpflegehilfe-Ausbildungs-Prüfungsverordnung Brandenburg (AltPflHilfeAPrV)', publisher: 'Land Brandenburg', url: 'https://bravors.brandenburg.de/verordnungen/altpflhilfeaprv', edition: 'vom 27.04.2012, zuletzt geändert 24.02.2020', checked: C, kind: 'verordnung', note: '§ 12a schriftlich (2 Aufsichtsarbeiten à 60 Min.), § 13 mündlich (3 Bereiche, je ca. 10 Min.), § 14 praktisch (i. d. R. max. 90 Min.), § 8 Bestehen (jeder Teil mind. „ausreichend“), §§ 15–17 Nichtschülerprüfung.' },
  { id: 'lavg-nsp', title: 'Hinweise zur staatlichen Prüfung in der Altenpflegehilfe für Nichtschülerinnen und Nichtschüler', publisher: 'LAVG Brandenburg', url: 'https://lavg.brandenburg.de/sixcms/media.php/9/NSP_Hinweise.pdf', edition: 'Stand November 2023', checked: C, kind: 'behörde', note: 'Voraussetzungen: Berufsbildungsreife o. gleichgestellt, 2 Jahre Praxis in den letzten 4 Jahren, ärztliches Attest (≤ 3 Monate), Vorbereitung bis 350 UStd. + mind. 4 Wochen Praxis, Wohnsitz Brandenburg; Anträge bis 30.06. bzw. 31.12.' },
  { id: 'bb-umsetzung-2026', title: 'Gesetz zur Umsetzung der Pflegefachassistenzausbildung im Land Brandenburg', publisher: 'GVBl. I Nr. 26/2026', url: 'https://bravors.brandenburg.de/fm/76/GVBl_I_26_2026.pdf', edition: 'vom 15.10.2026', checked: C, kind: 'gesetz', note: 'Ermächtigt zu einer Verordnung nach § 52 Abs. 2 PflFAssG (Beginn landesrechtlicher Helferausbildungen 2027). Ob eine solche Verordnung erlassen wurde, war bei Abruf nicht feststellbar.' },
  { id: 'lasv-2026', title: 'LASV: Informationsveranstaltung PflFAssG (13.05.2026)', publisher: 'Landesamt für Soziales und Versorgung Brandenburg', url: 'https://lasv.brandenburg.de/sixcms/media.php/9/Dokumentation%20Informationveranstaltung%20PflFAssG%20vom%2013.05.2026.pdf', checked: C, kind: 'behörde', note: 'Start PFA in Brandenburg geplant 01.10.2027; 2027 zunächst keine verkürzte Ausbildung und keine Vorbereitungskurse.' },
  { id: 'lavg-schulen', title: 'Schulen für Gesundheitsfachberufe im Land Brandenburg (Schulübersicht)', publisher: 'LAVG Brandenburg', url: 'https://lavg.brandenburg.de/sixcms/media.php/9/Schul%C3%BCbersicht%20Stand%202025-20-10.pdf', edition: 'Stand 20.10.2025', checked: C, kind: 'behörde', note: 'Diakonisches Bildungszentrum Lobetal, Zepernicker Chaussee 9, 16321 Bernau: u. a. Altenpflegehilfe und Nichtschülerprüfung.' },
  { id: 'schulmail', title: 'E-Mail der Pflegeschule (Angabe des Nutzers)', publisher: 'Nutzerangabe', checked: C, kind: 'nutzerangabe', note: 'Kursbeginn 01.04.2027, Unterlagenfrist 30.04.2027 – nicht unabhängig überprüfbar.' },

  // --- Allgemeines Recht ---
  { id: 'bgb', title: 'Bürgerliches Gesetzbuch (§§ 630d, 1358, 1820, 1827, 1831)', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/bgb/', checked: C, kind: 'gesetz', note: 'Betreuungsrecht in der seit 01.01.2023 geltenden Nummerierung.' },
  { id: 'stgb', title: 'Strafgesetzbuch (§§ 34, 203, 223, 239, 323c)', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/stgb/', checked: C, kind: 'gesetz' },
  { id: 'ifsg', title: 'Infektionsschutzgesetz (IfSG)', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/ifsg/', checked: C, kind: 'gesetz' },
  { id: 'sgb11', title: 'Sozialgesetzbuch XI – Soziale Pflegeversicherung', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/sgb_11/', checked: C, kind: 'gesetz' },
  { id: 'sgb5', title: 'Sozialgesetzbuch V, § 37b Spezialisierte ambulante Palliativversorgung', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/sgb_5/__37b.html', checked: C, kind: 'gesetz' },
  { id: 'arbzg', title: 'Arbeitszeitgesetz (§§ 2, 5, 6)', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/arbzg/', checked: C, kind: 'gesetz' },
  { id: 'btmvv', title: 'Betäubungsmittel-Verschreibungsverordnung (§ 13 Nachweisführung)', publisher: 'Bund', url: 'https://www.gesetze-im-internet.de/btmvv_1998/', checked: C, kind: 'verordnung' },
  { id: 'dsgvo', title: 'Datenschutz-Grundverordnung, Art. 9 (Gesundheitsdaten)', publisher: 'EU', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', checked: C, kind: 'gesetz' },
  { id: 'charta', title: 'Charta der Rechte hilfe- und pflegebedürftiger Menschen', publisher: 'BMFSFJ / BMG', url: 'https://www.wege-zur-pflege.de/pflege-charta', checked: C, kind: 'empfehlung' },

  // --- Hygiene ---
  { id: 'krinko-hh', title: 'KRINKO: Händehygiene in Einrichtungen des Gesundheitswesens', publisher: 'RKI', url: 'https://edoc.rki.de/bitstream/handle/176904/268/25swY5bmx6i3dQ.pdf', edition: 'Bundesgesundheitsbl. 2016;59:1189', checked: C, kind: 'empfehlung', note: 'Einwirkzeit gemäß Hersteller, üblich 30 s; 5 Indikationen; keine Ringe/Uhren an Händen und Unterarmen.' },
  { id: 'krinko-handschuhe', title: 'KRINKO: Kommentar zum indikationsgerechten Einsatz medizinischer Einmalhandschuhe', publisher: 'RKI', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/Empfehlungen-der-KRINKO/Basishygiene/Tabelle_Haendehyg_Rili.html', edition: '2024', checked: C, kind: 'empfehlung' },
  { id: 'krinko-basis', title: 'KRINKO: Infektionsprävention im Rahmen der Pflege und Behandlung von Patienten mit übertragbaren Krankheiten', publisher: 'RKI', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/krinko_node.html', edition: '2015', checked: C, kind: 'empfehlung' },
  { id: 'krinko-mrsa', title: 'KRINKO: Empfehlungen zur Prävention und Kontrolle von MRSA', publisher: 'RKI', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/krinko_node.html', edition: '2014', checked: C, kind: 'empfehlung' },
  { id: 'rki-noro', title: 'RKI-Ratgeber Noroviren', publisher: 'RKI', url: 'https://www.rki.de/DE/Content/Infekt/EpidBull/Merkblaetter/Ratgeber_Noroviren.html', checked: C, kind: 'behörde', note: 'Hände- und Flächendesinfektion mit „begrenzt viruzid PLUS“ oder „viruzid“ wirksamen Mitteln.' },
  { id: 'rki-cdiff', title: 'RKI-Ratgeber Clostridioides difficile', publisher: 'RKI', url: 'https://www.rki.de/DE/Content/Infekt/EpidBull/Merkblaetter/Ratgeber_Clostridium.html', checked: C, kind: 'behörde' },
  { id: 'rki-skabies', title: 'RKI-Ratgeber Skabies (Krätze)', publisher: 'RKI', url: 'https://www.rki.de/DE/Content/Infekt/EpidBull/Merkblaetter/Ratgeber_Skabies.html', checked: C, kind: 'behörde' },
  { id: 'trba250', title: 'TRBA 250: Biologische Arbeitsstoffe im Gesundheitswesen und in der Wohlfahrtspflege', publisher: 'BAuA / ABAS', url: 'https://www.baua.de/DE/Angebote/Regelwerk/TRBA/TRBA-250.html', checked: C, kind: 'standard', note: 'Kein Zurückstecken (Recapping) gebrauchter Kanülen, sichere Abwurfbehälter.' },
  { id: 'who-5m', title: 'WHO: My 5 Moments for Hand Hygiene', publisher: 'WHO', url: 'https://www.who.int/campaigns/world-hand-hygiene-day', checked: C, kind: 'empfehlung' },

  // --- Notfall ---
  { id: 'erc-bls-2025', title: 'ERC Guidelines 2025 Adult Basic Life Support', publisher: 'European Resuscitation Council, Resuscitation 2025;215 Suppl 1:110771', url: 'https://doi.org/10.1016/j.resuscitation.2025.110771', checked: C, kind: 'leitlinie', note: 'Drucktiefe ca. 5–6 cm, Frequenz 100–120/min, 30:2 für geschulte Helfer.' },
  { id: 'erc-pls-2025', title: 'ERC Guidelines 2025 Paediatric Life Support', publisher: 'European Resuscitation Council', url: 'https://doi.org/10.1016/j.resuscitation.2025.110767', checked: C, kind: 'leitlinie', note: 'Kinder: 5 initiale Beatmungen; in PBLS Geschulte 15:2.' },
  { id: 'erc-fa-2025', title: 'ERC Guidelines 2025 First Aid', publisher: 'European Resuscitation Council', url: 'https://www.cprguidelines.eu/', checked: C, kind: 'leitlinie' },
  { id: 'grc', title: 'GRC: Reanimation 2025 – Leitlinien kompakt', publisher: 'German Resuscitation Council', url: 'https://www.grc-org.de/', edition: '2. Auflage 2026', checked: C, kind: 'leitlinie' },

  // --- Pflegequalität ---
  { id: 'dnqp', title: 'DNQP-Expertenstandards (Übersicht)', publisher: 'Deutsches Netzwerk für Qualitätsentwicklung in der Pflege', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', checked: C, kind: 'standard', note: 'Expertenstandards sind fachliche Qualitätsinstrumente, nicht automatisch gesetzlich verpflichtend.' },
  { id: 'dnqp-dekubitus', title: 'Expertenstandard Dekubitusprophylaxe in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2. Aktualisierung 2017', checked: C, kind: 'standard' },
  { id: 'dnqp-sturz', title: 'Expertenstandard Sturzprophylaxe in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2. Aktualisierung 2022', checked: C, kind: 'standard' },
  { id: 'dnqp-schmerz', title: 'Expertenstandard Schmerzmanagement in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: 'Aktualisierung 2020', checked: C, kind: 'standard' },
  { id: 'dnqp-ernaehrung', title: 'Expertenstandard Ernährungsmanagement zur Sicherung und Förderung der oralen Ernährung', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '1. Aktualisierung 2017', checked: C, kind: 'standard' },
  { id: 'dnqp-kontinenz', title: 'Expertenstandard Förderung der Harnkontinenz in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '1. Aktualisierung 2014', checked: C, kind: 'standard' },
  { id: 'dnqp-mobil', title: 'Expertenstandard Erhaltung und Förderung der Mobilität in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2020', checked: C, kind: 'standard' },
  { id: 'dnqp-demenz', title: 'Expertenstandard Beziehungsgestaltung in der Pflege von Menschen mit Demenz', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2018; Aktualisierung für Herbst 2026 angekündigt', checked: C, kind: 'standard' },
  { id: 'dnqp-mund', title: 'Expertenstandard Förderung der Mundgesundheit in der Pflege', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2021', checked: C, kind: 'standard' },
  { id: 'dnqp-wunden', title: 'Expertenstandard Pflege von Menschen mit chronischen Wunden', publisher: 'DNQP', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/', edition: '2. Aktualisierung 2025', checked: C, kind: 'standard' },
  { id: 'sis', title: 'Strukturmodell zur Effizienzsteigerung der Pflegedokumentation (SIS)', publisher: 'Projektbüro Ein-STEP', url: 'https://www.ein-step.de/', checked: C, kind: 'empfehlung' },

  // --- Medizinische Leitlinien ---
  { id: 'esc-bp-2024', title: 'ESC Guidelines for the management of elevated blood pressure and hypertension', publisher: 'European Society of Cardiology', url: 'https://www.escardio.org/Guidelines', edition: '2024', checked: C, kind: 'leitlinie', note: 'Hypertonie ab ≥ 140/90 mmHg (Praxismessung).' },
  { id: 'nvl-diabetes', title: 'Nationale VersorgungsLeitlinie Typ-2-Diabetes', publisher: 'BÄK, KBV, AWMF', url: 'https://www.leitlinien.de/themen/diabetes', checked: C, kind: 'leitlinie' },
  { id: 's3-demenz', title: 'S3-Leitlinie Demenzen (AWMF 038-013)', publisher: 'DGPPN / DGN', url: 'https://register.awmf.org/de/leitlinien/detail/038-013', edition: '2023', checked: C, kind: 'leitlinie' },
  { id: 's3-palliativ', title: 'S3-Leitlinie Palliativmedizin für Patienten mit einer nicht-heilbaren Krebserkrankung', publisher: 'Leitlinienprogramm Onkologie', url: 'https://www.leitlinienprogramm-onkologie.de/leitlinien/palliativmedizin/', checked: C, kind: 'leitlinie' },
  { id: 'dge-wasser', title: 'DGE-Referenzwerte: Wasser', publisher: 'Deutsche Gesellschaft für Ernährung', url: 'https://www.dge.de/wissenschaft/referenzwerte/wasser/', checked: C, kind: 'empfehlung' },
  { id: 'fachinfo', title: 'Fachinformation / Packungsbeilage des jeweiligen Arzneimittels', publisher: 'Hersteller (z. B. über Apotheke)', checked: C, kind: 'grundlagen', note: 'Lagerung, Teilbarkeit und Einnahmehinweise sind präparatspezifisch.' },
  { id: 'bgw', title: 'BGW: Rückengerechtes Arbeiten / Hautschutz in der Pflege', publisher: 'Berufsgenossenschaft für Gesundheitsdienst und Wohlfahrtspflege', url: 'https://www.bgw-online.de/', checked: C, kind: 'empfehlung' },

  // --- Sammelquellen ---
  { id: 'grundlagen', title: 'Pflegerisches Grundlagenwissen (Lehrbuchstandard, keine Einzelquelle)', publisher: '—', checked: C, kind: 'grundlagen', note: 'Allgemein gelehrtes Wissen. Inhalte sind nicht einzeln gegen eine Primärquelle geprüft; Einrichtungsstandards haben Vorrang.' },
  { id: 'eignung-eigen', title: 'Eigenständig erstellte Übungsaufgabe', publisher: 'Nachtfuchs', checked: C, kind: 'grundlagen', note: 'Die tatsächlichen Inhalte des Eignungstests der Schule sind unbekannt. Reine Übung.' },
];

export const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);
