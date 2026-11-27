import type { CompetenceId, Difficulty, PathId, Question, TopicId, Verification } from '../../domain/types';

/**
 * Kompakte Schreibhilfen für Fragen. Jede Themendatei legt Standardwerte fest
 * (Thema, Prüfungswege, Kompetenzbereich). Die eigentliche Prüfung der Daten
 * erfolgt per Schema in scripts/validate-questions.ts und in den Unit-Tests.
 */
export const STAND = '2026-11-26';

export interface Defaults {
  topic: TopicId;
  paths: PathId[];
  competence: CompetenceId;
  sources?: string[];
  verification?: Verification;
}
export interface Extra {
  case?: string;
  paths?: PathId[];
  competence?: CompetenceId;
  distractors?: string[];
  modelAnswer?: string;
  followUps?: string[];
  prepMinutes?: number;
}
type D = Difficulty;
type Src = string[] | undefined;

export function builder(def: Defaults) {
  const list: Question[] = [];
  const base = (id: string, type: Question['type'], difficulty: D, stem: string, explanation: string, src: Src, ver: Verification | undefined, extra?: Extra) => ({
    id,
    type,
    topic: def.topic,
    paths: extra?.paths ?? def.paths,
    competence: extra?.competence ?? def.competence,
    difficulty,
    ...(extra?.case ? { case: extra.case } : {}),
    stem,
    explanation,
    sources: src ?? def.sources ?? ['grundlagen'],
    verification: ver ?? def.verification ?? 'lehrbuch',
    date: STAND,
  });
  const push = (q: unknown) => {
    list.push(q as Question);
  };
  return {
    list,
    /** Einfachauswahl */
    sc(id: string, d: D, stem: string, options: string[], correct: number, why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'single', d, stem, why, src, ver, extra), options, correct });
    },
    /** Mehrfachauswahl */
    mc(id: string, d: D, stem: string, options: string[], correct: number[], why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'multi', d, stem, why, src, ver, extra), options, correct });
    },
    /** Zuordnung */
    ma(id: string, d: D, stem: string, pairs: [string, string][], why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'match', d, stem, why, src, ver, extra), pairs: pairs.map(([left, right]) => ({ left, right })), ...(extra?.distractors ? { distractors: extra.distractors } : {}) });
    },
    /** Reihenfolge (items in korrekter Reihenfolge angeben) */
    or(id: string, d: D, stem: string, items: string[], why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'order', d, stem, why, src, ver, extra), items });
    },
    /** Berechnung */
    nu(id: string, d: D, stem: string, answer: number, tolerance: number, unit: string | undefined, why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'numeric', d, stem, why, src, ver, extra), answer, tolerance, ...(unit ? { unit } : {}) });
    },
    /** Freitext mit Erwartungshorizont */
    ft(id: string, d: D, stem: string, expected: string[], why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({ ...base(id, 'freetext', d, stem, why, src, ver, extra), expected, ...(extra?.modelAnswer ? { modelAnswer: extra.modelAnswer } : {}) });
    },
    /** Mündliche Prüfungssituation */
    oral(id: string, d: D, stem: string, expected: string[], why: string, src?: Src, ver?: Verification, extra?: Extra) {
      push({
        ...base(id, 'oral', d, stem, why, src, ver, extra),
        expected,
        ...(extra?.followUps ? { followUps: extra.followUps } : {}),
        prepMinutes: extra?.prepMinutes ?? 5,
      });
    },
  };
}
