import { describe, expect, it } from 'vitest';
import { emptyAnswer, isAnswered, parseNumber, scoreAnswer } from '../../src/domain/scoring';
import { single, multi, match, order, numeric, free } from './fixtures';

describe('Bewertung', () => {
  it('Einfachauswahl: richtig, falsch, unbeantwortet', () => {
    expect(scoreAnswer(single, { kind: 'single', choice: 1 })).toMatchObject({ score: 1, correct: true, answered: true, auto: true });
    expect(scoreAnswer(single, { kind: 'single', choice: 0 })).toMatchObject({ score: 0, correct: false, answered: true });
    expect(scoreAnswer(single, emptyAnswer(single))).toMatchObject({ score: 0, answered: false });
  });
  it('Mehrfachauswahl mit Teilpunkten und Abzug für Falschwahl', () => {
    expect(scoreAnswer(multi, { kind: 'multi', choices: [0, 2] })).toMatchObject({ score: 1, correct: true });
    expect(scoreAnswer(multi, { kind: 'multi', choices: [0] }).score).toBe(0.5);
    expect(scoreAnswer(multi, { kind: 'multi', choices: [0, 1] }).score).toBe(0);
    expect(scoreAnswer(multi, { kind: 'multi', choices: [0, 1, 2] })).toMatchObject({ score: 0.5, correct: false });
    expect(scoreAnswer(multi, { kind: 'multi', choices: [0, 1, 2, 3] }).score).toBe(0);
  });
  it('Zuordnung: Anteil korrekter Paare', () => {
    expect(scoreAnswer(match, { kind: 'match', mapping: [0, 1, 2] })).toMatchObject({ score: 1, correct: true });
    expect(scoreAnswer(match, { kind: 'match', mapping: [0, 3, null] }).score).toBeCloseTo(1 / 3);
  });
  it('Reihenfolge: Startanordnung ist gemischt und zählt erst nach Bearbeitung', () => {
    const a = emptyAnswer(order, 42);
    expect(a.kind).toBe('order');
    if (a.kind !== 'order') return;
    expect(a.order).not.toEqual([0, 1, 2, 3]);
    expect([...a.order].sort()).toEqual([0, 1, 2, 3]);
    expect(isAnswered(order, a)).toBe(false);
    expect(scoreAnswer(order, { kind: 'order', order: [0, 1, 2, 3], touched: true })).toMatchObject({ score: 1, correct: true });
    expect(scoreAnswer(order, { kind: 'order', order: [1, 0, 2, 3], touched: true }).score).toBe(0.5);
  });
  it('Berechnung: Komma, Punkt, Toleranz, ungültige Eingabe', () => {
    expect(parseNumber('1,5')).toBe(1.5);
    expect(parseNumber(' 1.5 ')).toBe(1.5);
    expect(parseNumber('1.500,25')).toBe(1500.25);
    expect(parseNumber('abc')).toBeNull();
    expect(scoreAnswer(numeric, { kind: 'numeric', value: '1,52' }).correct).toBe(true);
    expect(scoreAnswer(numeric, { kind: 'numeric', value: '1,6' }).correct).toBe(false);
    expect(scoreAnswer(numeric, { kind: 'numeric', value: 'x' }).answered).toBe(true);
    expect(scoreAnswer(numeric, { kind: 'numeric', value: 'x' }).score).toBe(0);
  });
  it('Freitext: keine automatische Note, nur Selbstbewertung', () => {
    const pending = scoreAnswer(free, { kind: 'text', text: 'Meine Antwort', selfChecked: [0, 1], selfRated: false });
    expect(pending).toMatchObject({ auto: false, pending: true, score: 0 });
    const rated = scoreAnswer(free, { kind: 'text', text: 'Meine Antwort', selfChecked: [0, 1], selfRated: true });
    expect(rated).toMatchObject({ auto: false, pending: false, score: 0.5 });
  });
});
