import type { Question } from '../../src/domain/types';
const base = { paths: ['aph'] as const, competence: 'KB1' as const, difficulty: 1 as const, explanation: 'Begründung für die Lösung.', sources: ['grundlagen'], verification: 'lehrbuch' as const, date: '2026-11-26' };
export const single: Question = { ...base, paths: ['aph'], id: 't-single', type: 'single', topic: 'hygiene', stem: 'Frage?', options: ['A', 'B', 'C'], correct: 1 };
export const multi: Question = { ...base, paths: ['aph'], id: 't-multi', type: 'multi', topic: 'hygiene', stem: 'Mehrere?', options: ['A', 'B', 'C', 'D'], correct: [0, 2] };
export const match: Question = { ...base, paths: ['aph'], id: 't-match', type: 'match', topic: 'recht', stem: 'Zuordnen', pairs: [{ left: 'a', right: '1' }, { left: 'b', right: '2' }, { left: 'c', right: '3' }], distractors: ['4'] };
export const order: Question = { ...base, paths: ['pfa'], id: 't-order', type: 'order', topic: 'notfall', stem: 'Ordnen', items: ['eins', 'zwei', 'drei', 'vier'] };
export const numeric: Question = { ...base, paths: ['et'], id: 't-num', type: 'numeric', topic: 'et-rechnen', stem: 'Rechne', answer: 1.5, tolerance: 0.05, unit: 'l' };
export const free: Question = { ...base, paths: ['aph'], id: 't-free', type: 'freetext', topic: 'kommunikation', stem: 'Erkläre', expected: ['P1', 'P2', 'P3', 'P4'] };
export const POOL: Question[] = [single, multi, match, order, numeric, free];
