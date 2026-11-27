import type { ProgressMap, QuestionProgress } from './types';

/**
 * Fehlerkartei nach dem Leitner-Prinzip.
 * Falsch beantwortet → Fach 1 (sofort wieder fällig).
 * Richtig in der Wiederholung → nächstes Fach; Abstand wächst.
 * Richtig in Fach 5 → „gemeistert“, verlässt die Fehlerkartei.
 */
export const BOX_INTERVAL_DAYS = [0, 0, 1, 3, 7, 14];
export const MAX_BOX = 5;
const DAY = 86_400_000;

export function emptyProgress(): QuestionProgress {
  return { seen: 0, correct: 0, wrong: 0, lastAt: 0, box: 0, due: 0 };
}

export function recordAnswer(map: ProgressMap, qid: string, correct: boolean, now: number): ProgressMap {
  const p = { ...(map[qid] ?? emptyProgress()) };
  p.seen++;
  p.lastAt = now;
  if (correct) {
    p.correct++;
    if (p.box > 0) {
      if (p.box >= MAX_BOX) {
        p.box = 0;
        p.due = 0;
        p.mastered = true;
      } else {
        p.box++;
        p.due = now + BOX_INTERVAL_DAYS[p.box] * DAY;
      }
    }
  } else {
    p.wrong++;
    p.box = 1;
    p.due = now;
    p.mastered = false;
  }
  return { ...map, [qid]: p };
}

export function inReview(map: ProgressMap): string[] {
  return Object.entries(map)
    .filter(([, p]) => p.box > 0)
    .map(([id]) => id);
}

export function dueForReview(map: ProgressMap, now: number): string[] {
  return Object.entries(map)
    .filter(([, p]) => p.box > 0 && p.due <= now)
    .sort((a, b) => a[1].due - b[1].due || a[1].box - b[1].box)
    .map(([id]) => id);
}

export function nextDue(map: ProgressMap): number | null {
  const dues = Object.values(map).filter((p) => p.box > 0).map((p) => p.due);
  return dues.length ? Math.min(...dues) : null;
}
