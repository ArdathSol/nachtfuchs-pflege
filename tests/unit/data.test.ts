import { describe, expect, it } from 'vitest';
import { QUESTIONS, PRACTICALS } from '../../src/data';
import { validatePool } from '../../src/domain/schema';
import { SOURCE_IDS } from '../../src/data/sources';
import { TOPICS } from '../../src/data/meta';
import { emptyAnswer, scoreAnswer } from '../../src/domain/scoring';
import type { Answer, Question } from '../../src/domain/types';

function perfect(q: Question): Answer {
  switch (q.type) {
    case 'single': return { kind: 'single', choice: q.correct };
    case 'multi': return { kind: 'multi', choices: q.correct };
    case 'match': return { kind: 'match', mapping: q.pairs.map((_, i) => i) };
    case 'order': return { kind: 'order', order: q.items.map((_, i) => i), touched: true };
    case 'numeric': return { kind: 'numeric', value: String(q.answer).replace('.', ',') };
    default: return { kind: 'text', text: 'x', selfChecked: q.expected.map((_, i) => i), selfRated: true };
  }
}

describe('Fragenpool', () => {
  it('besteht die Schema- und Dublettenprüfung ohne Fehler', () => {
    const rep = validatePool(QUESTIONS, PRACTICALS, SOURCE_IDS);
    expect(rep.errors).toEqual([]);
  });
  it('erreicht den Zielumfang von mindestens 300 Aufgaben', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(300);
  });
  it('deckt jedes Thema und alle Aufgabentypen ab', () => {
    for (const t of TOPICS) expect(QUESTIONS.filter((q) => q.topic === t.id).length, t.id).toBeGreaterThanOrEqual(8);
    for (const ty of ['single', 'multi', 'match', 'order', 'numeric', 'freetext', 'oral']) expect(QUESTIONS.some((q) => q.type === ty), ty).toBe(true);
    expect(QUESTIONS.filter((q) => q.case).length).toBeGreaterThanOrEqual(20);
  });
  it('jede Musterlösung erreicht volle Punktzahl, jede leere Antwort 0', () => {
    for (const q of QUESTIONS) {
      expect(scoreAnswer(q, perfect(q)).score, q.id).toBe(1);
      expect(scoreAnswer(q, emptyAnswer(q, 5)).score, q.id).toBe(0);
    }
  });
  it('Eignungstest-Aufgaben gehören nur zum Prüfungsweg „et“', () => {
    for (const q of QUESTIONS.filter((x) => x.topic.startsWith('et-'))) expect(q.paths, q.id).toEqual(['et']);
  });
});
