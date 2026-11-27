import type { PracticalScenario } from './types';

export interface PracticalEvaluation {
  /** Kritische Sicherheitsfehler (eingefügte gefährliche Schritte oder fehlende Pflichtschritte) */
  criticalErrors: { stepId: string; text: string; why: string; kind: 'eingefügt' | 'fehlt' }[];
  missing: { stepId: string; text: string; why: string }[];
  wrongIncluded: { stepId: string; text: string; why: string }[];
  /** Anteil der Pflichtschritte, die enthalten sind (0..1) */
  completeness: number;
  /** Anteil der enthaltenen Pflichtschritte, die in korrekter relativer Reihenfolge stehen (0..1) */
  orderQuality: number;
  passedSafety: boolean;
}

/** Länge der längsten streng steigenden Teilfolge – misst, wie viel der Reihenfolge stimmt. */
export function lisLength(seq: number[]): number {
  const tails: number[] = [];
  for (const x of seq) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
}

export function evaluatePractical(s: PracticalScenario, chosen: string[]): PracticalEvaluation {
  const byId = new Map(s.steps.map((st) => [st.id, st]));
  const required = s.steps.filter((st) => st.required);
  const reqIndex = new Map(required.map((st, i) => [st.id, i]));
  const chosenSet = new Set(chosen);

  const criticalErrors: PracticalEvaluation['criticalErrors'] = [];
  const wrongIncluded: PracticalEvaluation['wrongIncluded'] = [];
  for (const id of chosen) {
    const st = byId.get(id);
    if (!st || st.required) continue;
    if (st.critical) criticalErrors.push({ stepId: id, text: st.text, why: st.why, kind: 'eingefügt' });
    else wrongIncluded.push({ stepId: id, text: st.text, why: st.why });
  }
  const missing = required.filter((st) => !chosenSet.has(st.id)).map((st) => ({ stepId: st.id, text: st.text, why: st.why }));
  for (const m of missing) if (s.criticalIfMissing.includes(m.stepId)) criticalErrors.push({ ...m, kind: 'fehlt' });

  const seq = chosen.filter((id) => reqIndex.has(id)).map((id) => reqIndex.get(id)!);
  const completeness = required.length ? seq.length / required.length : 1;
  const orderQuality = seq.length ? lisLength(seq) / seq.length : 0;

  return { criticalErrors, missing, wrongIncluded, completeness, orderQuality, passedSafety: criticalErrors.length === 0 };
}
