import type { CompetenceId, PathId, TopicId } from '../domain/types';

export const TOPICS: { id: TopicId; label: string; group: 'fach' | 'eignung' }[] = [
  { id: 'anatomie', label: 'Anatomie & Physiologie', group: 'fach' },
  { id: 'krankheit', label: 'Krankheitslehre', group: 'fach' },
  { id: 'hygiene', label: 'Hygiene', group: 'fach' },
  { id: 'prophylaxe', label: 'Prophylaxen', group: 'fach' },
  { id: 'vital', label: 'Vitalzeichen & Beobachtung', group: 'fach' },
  { id: 'grundpflege', label: 'Grundpflege', group: 'fach' },
  { id: 'mobil', label: 'Mobilisation', group: 'fach' },
  { id: 'ernaehrung', label: 'Ernährung', group: 'fach' },
  { id: 'ausscheidung', label: 'Ausscheidung', group: 'fach' },
  { id: 'kommunikation', label: 'Kommunikation', group: 'fach' },
  { id: 'demenz', label: 'Demenz', group: 'fach' },
  { id: 'doku', label: 'Dokumentation', group: 'fach' },
  { id: 'recht', label: 'Recht', group: 'fach' },
  { id: 'delegation', label: 'Delegation & Zuständigkeit', group: 'fach' },
  { id: 'notfall', label: 'Notfälle', group: 'fach' },
  { id: 'medikamente', label: 'Medikamente', group: 'fach' },
  { id: 'palliativ', label: 'Palliativpflege', group: 'fach' },
  { id: 'altersueber', label: 'Altersübergreifende Pflege', group: 'fach' },
  { id: 'et-deutsch', label: 'Deutsch (Eignungstest)', group: 'eignung' },
  { id: 'et-text', label: 'Textverständnis (Eignungstest)', group: 'eignung' },
  { id: 'et-rechnen', label: 'Grundrechnen (Eignungstest)', group: 'eignung' },
  { id: 'et-logik', label: 'Logik (Eignungstest)', group: 'eignung' },
  { id: 'et-ausdruck', label: 'Schriftlicher Ausdruck (Eignungstest)', group: 'eignung' },
  { id: 'et-situation', label: 'Berufliche Situationen (Eignungstest)', group: 'eignung' },
];
export const topicLabel = (id: string) => TOPICS.find((t) => t.id === id)?.label ?? id;

export const PATHS: { id: PathId; short: string; label: string; law: 'alt' | 'neu' | 'schule' }[] = [
  { id: 'et', short: 'Eignungstest', label: 'Eignungstest Pflegeschule Bernau/Lobetal (Übung)', law: 'schule' },
  { id: 'aph', short: 'Altenpflegehilfe BB', label: 'Nichtschülerprüfung Altenpflegehilfe Brandenburg (bisheriges Landesrecht)', law: 'alt' },
  { id: 'pfa', short: 'Pflegefachassistenz', label: 'Pflegefachassistenz nach PflFAssG (neues Bundesrecht ab 2027)', law: 'neu' },
];
export const pathShort = (id: string) => PATHS.find((p) => p.id === id)?.short ?? id;

/** Kompetenzbereiche nach Anlage 1 PflFAssAPrV (BR-Drs. 46/26). */
export const COMPETENCES: Record<CompetenceId, string> = {
  KB1: 'KB I – Pflegeprozesse in nicht komplexen Situationen planen und durchführen',
  KB2: 'KB II – Personen- und situationsorientiert kommunizieren, informieren, anleiten',
  KB3: 'KB III – Intra- und interprofessionell zusammenarbeiten (inkl. ärztlich übertragener Maßnahmen)',
  KB4: 'KB IV – Eigenes Handeln an qualitätssichernden und rechtlichen Vorgaben reflektieren',
  KB5: 'KB V – Eigenes Handeln an fachlichen Grundlagen orientieren, Entwicklung reflektieren',
  ET: 'Eignungstest – allgemeine Fähigkeiten',
};

export const TYPE_LABEL: Record<string, string> = {
  single: 'Einfachauswahl',
  multi: 'Mehrfachauswahl',
  match: 'Zuordnung',
  order: 'Reihenfolge',
  numeric: 'Berechnung',
  freetext: 'Freitext',
  oral: 'Mündlich',
};

export const VERIFICATION_LABEL: Record<string, string> = {
  quelle: 'gegen Quelle abgeglichen',
  lehrbuch: 'Lehrbuchwissen – nicht einzeln geprüft',
  offen: 'nicht verifiziert / Einrichtungsstandard',
};
