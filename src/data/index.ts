import type { Question } from '../domain/types';
import { PRACTICALS } from './practical';

const modules = import.meta.glob<{ default: Question[] }>('./questions/*.ts', { eager: true });

export const QUESTIONS: Question[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('builder.ts'))
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, m]) => m.default ?? []);

export const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
export { PRACTICALS };
