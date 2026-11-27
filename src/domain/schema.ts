import { z } from 'zod';
import type { PracticalScenario, Question } from './types';

const PATHS = ['et', 'aph', 'pfa'] as const;
export const TOPIC_IDS = [
  'anatomie', 'krankheit', 'hygiene', 'prophylaxe', 'vital', 'grundpflege', 'mobil', 'ernaehrung',
  'ausscheidung', 'kommunikation', 'demenz', 'doku', 'recht', 'delegation', 'notfall', 'medikamente',
  'palliativ', 'altersueber', 'et-deutsch', 'et-text', 'et-rechnen', 'et-logik', 'et-ausdruck', 'et-situation',
] as const;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum im Format JJJJ-MM-TT');
const text = z.string().trim().min(2);

const base = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'ID nur a-z, 0-9, Bindestrich'),
  topic: z.enum(TOPIC_IDS),
  paths: z.array(z.enum(PATHS)).min(1),
  competence: z.enum(['KB1', 'KB2', 'KB3', 'KB4', 'KB5', 'ET']),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  case: z.string().optional(),
  stem: text,
  explanation: z.string().trim().min(15, 'Begründung zu kurz'),
  sources: z.array(z.string()).min(1, 'Mindestens eine Quelle'),
  verification: z.enum(['quelle', 'lehrbuch', 'offen']),
  date: isoDate,
});

const single = base.extend({ type: z.literal('single'), options: z.array(text).min(3).max(6), correct: z.number().int().min(0) })
  .refine((q) => q.correct < q.options.length, 'correct außerhalb der Optionen');
const multi = base.extend({ type: z.literal('multi'), options: z.array(text).min(3).max(8), correct: z.array(z.number().int().min(0)).min(1) })
  .refine((q) => q.correct.every((c) => c < q.options.length), 'correct außerhalb der Optionen')
  .refine((q) => new Set(q.correct).size === q.correct.length, 'doppelte Lösungsindizes');
const match = base.extend({ type: z.literal('match'), pairs: z.array(z.object({ left: text, right: text })).min(3).max(7), distractors: z.array(text).optional() })
  .refine((q) => new Set(q.pairs.map((p) => p.right)).size === q.pairs.length, 'rechte Seite nicht eindeutig');
const order = base.extend({ type: z.literal('order'), items: z.array(text).min(3).max(9) });
const numeric = base.extend({ type: z.literal('numeric'), answer: z.number(), tolerance: z.number().min(0), unit: z.string().optional() });
const freetext = base.extend({ type: z.literal('freetext'), expected: z.array(text).min(2), modelAnswer: z.string().optional() });
const oral = base.extend({ type: z.literal('oral'), expected: z.array(text).min(2), followUps: z.array(text).optional(), prepMinutes: z.number().optional() });

export const questionSchema = z.union([single, multi, match, order, numeric, freetext, oral]);

export const practicalSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: text,
  paths: z.array(z.enum(PATHS)).min(1),
  topic: z.enum(TOPIC_IDS),
  competence: z.enum(['KB1', 'KB2', 'KB3', 'KB4', 'KB5', 'ET']),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  situation: text,
  task: text,
  steps: z.array(z.object({ id: z.string(), text, required: z.boolean(), critical: z.boolean().optional(), why: text })).min(5),
  criticalIfMissing: z.array(z.string()),
  reflection: z.array(text).min(1),
  sources: z.array(z.string()).min(1),
  verification: z.enum(['quelle', 'lehrbuch', 'offen']),
  date: isoDate,
}).refine((s) => s.criticalIfMissing.every((id) => s.steps.some((st) => st.id === id && st.required)), 'criticalIfMissing verweist auf keinen Pflichtschritt');

/** Normalisiert Text für den Ähnlichkeitsvergleich */
function tokens(s: string): Set<string> {
  return new Set(
    s.toLowerCase().replace(/[^a-zäöüß0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 || /\d/.test(w)),
  );
}
export function jaccard(a: string, b: string): number {
  const A = tokens(a);
  const B = tokens(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  A.forEach((w) => B.has(w) && inter++);
  return inter / (A.size + B.size - inter);
}

/** Gesamter inhaltlicher Text einer Aufgabe (Fall, Frage, Antworten) für den Dublettenvergleich */
export function contentText(q: Question, withCase = true): string {
  const parts = [withCase ? q.case ?? '' : '', q.stem];
  if (q.type === 'single' || q.type === 'multi') parts.push(...q.options);
  if (q.type === 'match') parts.push(...q.pairs.flatMap((p) => [p.left, p.right]));
  if (q.type === 'order') parts.push(...q.items);
  if (q.type === 'freetext' || q.type === 'oral') parts.push(...q.expected);
  return parts.join(' ');
}

export interface ValidationReport {
  errors: string[];
  warnings: string[];
}

/** Prüft Schema, eindeutige IDs, bekannte Quellen und mögliche bloße Umformulierungen. */
export function validatePool(questions: unknown[], practicals: unknown[], sourceIds: Set<string>): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ids = new Set<string>();
  const ok: Question[] = [];
  questions.forEach((raw, i) => {
    const r = questionSchema.safeParse(raw);
    const id = (raw as { id?: string })?.id ?? `#${i}`;
    if (!r.success) {
      errors.push(`${id}: ${r.error.issues.map((x) => `${x.path.join('.')} ${x.message}`).join('; ')}`);
      return;
    }
    const q = r.data as Question;
    if (ids.has(q.id)) errors.push(`${q.id}: doppelte ID`);
    ids.add(q.id);
    q.sources.forEach((s) => sourceIds.has(s) || errors.push(`${q.id}: unbekannte Quelle „${s}“`));
    if (q.paths.includes('et') && q.competence !== 'ET' && q.topic.startsWith('et-')) warnings.push(`${q.id}: ET-Thema ohne Kompetenz ET`);
    if (q.type === 'single' && new Set(q.options).size !== q.options.length) errors.push(`${q.id}: doppelte Optionen`);
    ok.push(q);
  });
  practicals.forEach((raw, i) => {
    const r = practicalSchema.safeParse(raw);
    const id = (raw as { id?: string })?.id ?? `p#${i}`;
    if (!r.success) {
      errors.push(`${id}: ${r.error.issues.map((x) => `${x.path.join('.')} ${x.message}`).join('; ')}`);
      return;
    }
    if (ids.has(r.data.id)) errors.push(`${r.data.id}: doppelte ID`);
    ids.add(r.data.id);
    r.data.sources.forEach((s) => sourceIds.has(s) || errors.push(`${r.data.id}: unbekannte Quelle „${s}“`));
  });
  // Dubletten-/Umformulierungs-Check
  for (let i = 0; i < ok.length; i++) {
    for (let j = i + 1; j < ok.length; j++) {
      const a = ok[i];
      const b = ok[j];
      // Aufgaben zum selben Fall/Text werden ohne den gemeinsamen Falltext verglichen
      const sameCase = !!a.case && a.case === b.case;
      const sim = jaccard(contentText(a, !sameCase), contentText(b, !sameCase));
      if (sim >= 0.8) errors.push(`${a.id} ↔ ${b.id}: nahezu identische Fragestellung (${sim.toFixed(2)})`);
      else if (sim >= 0.6) warnings.push(`${a.id} ↔ ${b.id}: ähnliche Fragestellung (${sim.toFixed(2)}) – inhaltlich prüfen`);
    }
  }
  return { errors, warnings };
}

export type ValidatedPractical = PracticalScenario;
