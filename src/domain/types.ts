/**
 * Zentrale Datentypen. Alle Fragen sind Übungsmaterial – keine amtlichen
 * Prüfungsfragen. Die Felder `sources`, `verification` und `date` machen
 * transparent, worauf eine Frage beruht und wie belastbar sie ist.
 */

/** Prüfungswege */
export type PathId = 'et' | 'aph' | 'pfa';

export type TopicId =
  | 'anatomie'
  | 'krankheit'
  | 'hygiene'
  | 'prophylaxe'
  | 'vital'
  | 'grundpflege'
  | 'mobil'
  | 'ernaehrung'
  | 'ausscheidung'
  | 'kommunikation'
  | 'demenz'
  | 'doku'
  | 'recht'
  | 'delegation'
  | 'notfall'
  | 'medikamente'
  | 'palliativ'
  | 'altersueber'
  | 'et-deutsch'
  | 'et-text'
  | 'et-rechnen'
  | 'et-logik'
  | 'et-ausdruck'
  | 'et-situation';

/**
 * Kompetenzbereiche I–V nach Anlage 1 PflFAssAPrV (Fassung BR-Drs. 46/26),
 * plus „ET“ für Eignungstest-Übungen.
 */
export type CompetenceId = 'KB1' | 'KB2' | 'KB3' | 'KB4' | 'KB5' | 'ET';

/**
 * quelle   – Kernaussage gegen die genannte offizielle Quelle abgeglichen
 * lehrbuch – allgemein gelehrtes Grundlagenwissen; Quelle dient der Orientierung,
 *            Wortlaut nicht einzeln gegen Primärquelle geprüft
 * offen    – nicht verifiziert oder abhängig vom Einrichtungsstandard
 */
export type Verification = 'quelle' | 'lehrbuch' | 'offen';

export type Difficulty = 1 | 2 | 3;

export type QuestionType = 'single' | 'multi' | 'match' | 'order' | 'numeric' | 'freetext' | 'oral';

export interface QuestionBase {
  id: string;
  type: QuestionType;
  topic: TopicId;
  paths: PathId[];
  competence: CompetenceId;
  difficulty: Difficulty;
  /** Optionale Fallbeschreibung (Fallaufgabe) */
  case?: string;
  stem: string;
  explanation: string;
  sources: string[];
  verification: Verification;
  /** Stand der fachlichen Prüfung (ISO-Datum) */
  date: string;
}

export interface SingleQuestion extends QuestionBase {
  type: 'single';
  options: string[];
  correct: number;
}
export interface MultiQuestion extends QuestionBase {
  type: 'multi';
  options: string[];
  correct: number[];
}
export interface MatchQuestion extends QuestionBase {
  type: 'match';
  pairs: { left: string; right: string }[];
  /** Zusätzliche falsche Antwortmöglichkeiten auf der rechten Seite */
  distractors?: string[];
}
export interface OrderQuestion extends QuestionBase {
  type: 'order';
  /** Elemente in der richtigen Reihenfolge */
  items: string[];
}
export interface NumericQuestion extends QuestionBase {
  type: 'numeric';
  answer: number;
  tolerance: number;
  unit?: string;
}
export interface FreeTextQuestion extends QuestionBase {
  type: 'freetext';
  /** Erwartungshorizont – Punkte, die eine gute Antwort enthalten sollte */
  expected: string[];
  modelAnswer?: string;
}
export interface OralQuestion extends QuestionBase {
  type: 'oral';
  expected: string[];
  followUps?: string[];
  prepMinutes?: number;
}

export type Question =
  | SingleQuestion
  | MultiQuestion
  | MatchQuestion
  | OrderQuestion
  | NumericQuestion
  | FreeTextQuestion
  | OralQuestion;

export const AUTO_TYPES: QuestionType[] = ['single', 'multi', 'match', 'order', 'numeric'];
export const SELF_TYPES: QuestionType[] = ['freetext', 'oral'];
export const isAutoScored = (q: Question): boolean => AUTO_TYPES.includes(q.type);

/* ---------- Antworten ---------- */
export type Answer =
  | { kind: 'single'; choice: number | null }
  | { kind: 'multi'; choices: number[] }
  | { kind: 'match'; mapping: (number | null)[] }
  | { kind: 'order'; order: number[]; touched: boolean }
  | { kind: 'numeric'; value: string }
  | { kind: 'text'; text: string; selfChecked: number[]; selfRated: boolean };

export interface ScoreResult {
  /** 0..1 */
  score: number;
  correct: boolean;
  answered: boolean;
  /** automatisch bewertet (true) oder Selbstbewertung (false) */
  auto: boolean;
  /** Selbstbewertung noch ausstehend */
  pending?: boolean;
}

/* ---------- Praktische Simulation ---------- */
export interface PracticalStep {
  id: string;
  text: string;
  /** Teil der korrekten Handlungsfolge? */
  required: boolean;
  /** Falls nicht erforderlich: ist das Einfügen ein kritischer Sicherheitsfehler? */
  critical?: boolean;
  /** Begründung, warum der Schritt (nicht) dazugehört */
  why: string;
}
export interface PracticalScenario {
  id: string;
  title: string;
  paths: PathId[];
  topic: TopicId;
  competence: CompetenceId;
  difficulty: Difficulty;
  situation: string;
  task: string;
  /** Korrekte Reihenfolge = Reihenfolge der required-Schritte in diesem Array */
  steps: PracticalStep[];
  /** Kritische Unterlassungen: Pflicht-Schritte, deren Fehlen ein Sicherheitsfehler ist */
  criticalIfMissing: string[];
  reflection: string[];
  sources: string[];
  verification: Verification;
  date: string;
}

/* ---------- Prüfung ---------- */
export interface ExamConfig {
  /** Minuten; 0 = ohne Zeitlimit */
  durationMin: number;
  count: number;
  paths: PathId[];
  /** leer = alle Themen */
  topics: TopicId[];
  includeSelfAssessed: boolean;
  seed: number;
  label?: string;
}

export interface ExamSession {
  id: string;
  config: ExamConfig;
  questionIds: string[];
  answers: Record<string, Answer>;
  flagged: string[];
  currentIndex: number;
  startedAt: number;
  /** null = ohne Zeitlimit */
  endsAt: number | null;
  submittedAt?: number;
  autoSubmitted?: boolean;
  /** Monoton steigender Speicherstempel (für die Wiederherstellung nach abruptem Neuladen) */
  savedSeq?: number;
}

export interface QuestionOutcome {
  id: string;
  topic: TopicId;
  type: QuestionType;
  score: number;
  correct: boolean;
  answered: boolean;
  auto: boolean;
  pending: boolean;
}

export interface ExamResult {
  sessionId: string;
  label: string;
  startedAt: number;
  submittedAt: number;
  autoSubmitted: boolean;
  durationMin: number;
  outcomes: QuestionOutcome[];
  /** Anteil 0..1 nur über automatisch bewertete Fragen */
  autoPercent: number;
  autoCount: number;
  /** Anteil 0..1 über selbstbewertete Fragen (falls bewertet) */
  selfPercent: number | null;
  selfCount: number;
}

/* ---------- Lernfortschritt ---------- */
export interface QuestionProgress {
  seen: number;
  correct: number;
  wrong: number;
  lastAt: number;
  /** 0 = nicht in Fehlerkartei; 1..5 = Leitner-Fach */
  box: number;
  due: number;
  mastered?: boolean;
}
export type ProgressMap = Record<string, QuestionProgress>;

export interface PracticeLogEntry {
  at: number;
  mode: 'learn' | 'review' | 'exam' | 'practical' | 'oral';
  questionId: string;
  correct: boolean;
}

export interface Settings {
  mascot: boolean;
  fontScale: number;
  reduceMotion: boolean;
  speechInput: boolean;
  /** persönliche Zielmarke in Prozent – ausdrücklich keine amtliche Bestehensgrenze */
  personalGoal: number;
  disclaimerAccepted: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  mascot: true,
  fontScale: 1,
  reduceMotion: false,
  speechInput: false,
  personalGoal: 75,
  disclaimerAccepted: false,
};
