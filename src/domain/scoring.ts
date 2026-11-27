import type { Answer, Question, ScoreResult } from './types';
import { hashString, permutation } from './random';

/** Komma oder Punkt als Dezimaltrenner, Leerzeichen und Tausenderpunkte bei Bedarf entfernen. */
export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/\s/g, '');
  if (s === '') return null;
  let norm = s;
  if (norm.includes(',')) norm = norm.replace(/\./g, '').replace(',', '.');
  if (!/^[-+]?\d*\.?\d+$/.test(norm)) return null;
  const v = Number(norm);
  return Number.isFinite(v) ? v : null;
}

/** Rechte Spalte einer Zuordnungsaufgabe: richtige Partner + Ablenker (Index = Position im Array). */
export function matchRightOptions(q: Extract<Question, { type: 'match' }>): string[] {
  return [...q.pairs.map((p) => p.right), ...(q.distractors ?? [])];
}

/**
 * Leere Startantwort. Bei Reihenfolge-Aufgaben wird mit einer gemischten
 * (garantiert nicht korrekten) Anordnung begonnen, sonst wäre die Lösung sichtbar.
 */
export function emptyAnswer(q: Question, seed = 1): Answer {
  switch (q.type) {
    case 'single':
      return { kind: 'single', choice: null };
    case 'multi':
      return { kind: 'multi', choices: [] };
    case 'match':
      return { kind: 'match', mapping: q.pairs.map(() => null) };
    case 'order':
      return { kind: 'order', order: permutation(q.items.length, hashString(q.id) ^ seed), touched: false };
    case 'numeric':
      return { kind: 'numeric', value: '' };
    case 'freetext':
    case 'oral':
      return { kind: 'text', text: '', selfChecked: [], selfRated: false };
  }
}

export function isAnswered(q: Question, a: Answer | undefined): boolean {
  if (!a) return false;
  switch (a.kind) {
    case 'single':
      return a.choice !== null;
    case 'multi':
      return a.choices.length > 0;
    case 'match':
      return a.mapping.some((m) => m !== null);
    case 'order':
      return a.touched;
    case 'numeric':
      return a.value.trim() !== '';
    case 'text':
      return a.text.trim() !== '' || (q.type === 'oral' && a.selfRated);
  }
}

/**
 * Bewertet eine Antwort. Teilpunkte:
 *  - Mehrfachauswahl: (richtig gewählt − falsch gewählt) / Anzahl richtiger, min. 0
 *  - Zuordnung / Reihenfolge: Anteil korrekt zugeordneter Positionen
 *  - Freitext / mündlich: nur Selbstbewertung (Anteil abgehakter Erwartungspunkte)
 * „correct“ ist nur bei voller Punktzahl wahr.
 */
export function scoreAnswer(q: Question, a: Answer | undefined): ScoreResult {
  const answered = isAnswered(q, a);
  const none = (auto: boolean, pending = false): ScoreResult => ({ score: 0, correct: false, answered, auto, pending });

  switch (q.type) {
    case 'single': {
      if (!a || a.kind !== 'single' || a.choice === null) return none(true);
      const ok = a.choice === q.correct;
      return { score: ok ? 1 : 0, correct: ok, answered, auto: true };
    }
    case 'multi': {
      if (!a || a.kind !== 'multi' || a.choices.length === 0) return none(true);
      const sel = new Set(a.choices);
      const corr = new Set(q.correct);
      let tp = 0;
      let fp = 0;
      sel.forEach((c) => (corr.has(c) ? tp++ : fp++));
      const score = Math.max(0, (tp - fp) / corr.size);
      const ok = fp === 0 && tp === corr.size;
      return { score: ok ? 1 : score, correct: ok, answered, auto: true };
    }
    case 'match': {
      if (!a || a.kind !== 'match') return none(true);
      const n = q.pairs.length;
      const hits = a.mapping.filter((m, i) => m === i).length;
      return { score: hits / n, correct: hits === n, answered, auto: true };
    }
    case 'order': {
      if (!a || a.kind !== 'order' || !a.touched) return none(true);
      const n = q.items.length;
      const hits = a.order.filter((v, i) => v === i).length;
      return { score: hits / n, correct: hits === n, answered, auto: true };
    }
    case 'numeric': {
      if (!a || a.kind !== 'numeric') return none(true);
      const v = parseNumber(a.value);
      if (v === null) return none(true);
      const ok = Math.abs(v - q.answer) <= q.tolerance + 1e-9;
      return { score: ok ? 1 : 0, correct: ok, answered, auto: true };
    }
    case 'freetext':
    case 'oral': {
      if (!a || a.kind !== 'text') return none(false, true);
      if (!a.selfRated) return none(false, true);
      const score = q.expected.length ? a.selfChecked.length / q.expected.length : 0;
      return { score, correct: score >= 1, answered, auto: false, pending: false };
    }
  }
}
