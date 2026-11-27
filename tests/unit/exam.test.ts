import { describe, expect, it } from 'vitest';
import { applySelfRating, createSession, evaluateSession, formatMs, isExpired, remainingMs, selectQuestions, setAnswer, submitSession, toggleFlag, goTo } from '../../src/domain/exam';
import type { ExamConfig } from '../../src/domain/types';
import { POOL } from './fixtures';

const cfg = (o: Partial<ExamConfig> = {}): ExamConfig => ({ durationMin: 15, count: 5, paths: [], topics: [], includeSelfAssessed: false, seed: 7, ...o });
const T0 = 1_800_000_000_000;

describe('Prüfungsauswahl', () => {
  it('ist reproduzierbar und filtert Selbstbewertungsaufgaben ohne Option heraus', () => {
    const a = selectQuestions(POOL, cfg());
    expect(a).toEqual(selectQuestions(POOL, cfg()));
    expect(a).not.toContain('t-free');
    expect(a).toHaveLength(5);
    expect(new Set(a).size).toBe(a.length);
  });
  it('filtert nach Prüfungsweg und Thema', () => {
    expect(selectQuestions(POOL, cfg({ paths: ['pfa'] }))).toEqual(['t-order']);
    expect(selectQuestions(POOL, cfg({ topics: ['hygiene'] })).sort()).toEqual(['t-multi', 't-single']);
  });
  it('verschiedene Seeds ergeben (meist) andere Reihenfolgen', () => {
    const orders = new Set([1, 2, 3, 4, 5, 6].map((s) => selectQuestions(POOL, cfg({ seed: s })).join()));
    expect(orders.size).toBeGreaterThan(1);
  });
  it('wirft Fehler bei leerer Auswahl', () => {
    expect(() => createSession(POOL, cfg({ paths: ['pfa'], topics: ['hygiene'] }), T0, 'x')).toThrow();
  });
});

describe('Timer und Abgabe', () => {
  it('berechnet Restzeit und Ablauf', () => {
    const s = createSession(POOL, cfg(), T0, 's1');
    expect(s.endsAt).toBe(T0 + 15 * 60_000);
    expect(remainingMs(s, T0 + 60_000)).toBe(14 * 60_000);
    expect(isExpired(s, T0 + 15 * 60_000 - 1)).toBe(false);
    expect(isExpired(s, T0 + 15 * 60_000)).toBe(true);
    expect(remainingMs(s, T0 + 99 * 60_000)).toBe(0);
    expect(formatMs(14 * 60_000 + 5_000)).toBe('14:05');
    expect(formatMs(3_600_000)).toBe('1:00:00');
  });
  it('ohne Zeitlimit läuft nie ab', () => {
    const s = createSession(POOL, cfg({ durationMin: 0 }), T0, 's2');
    expect(s.endsAt).toBeNull();
    expect(isExpired(s, T0 + 1e12)).toBe(false);
  });
  it('automatische Abgabe nutzt den Zeitpunkt des Zeitablaufs, auch nach langer Abwesenheit', () => {
    const s = createSession(POOL, cfg(), T0, 's3');
    const sub = submitSession(s, T0 + 3 * 3_600_000, true);
    expect(sub.submittedAt).toBe(s.endsAt);
    expect(sub.autoSubmitted).toBe(true);
  });
  it('nach der Abgabe sind Antworten gesperrt und doppelte Abgabe ändert nichts', () => {
    let s = createSession(POOL, cfg(), T0, 's4');
    s = setAnswer(s, 't-single', { kind: 'single', choice: 1 });
    const sub = submitSession(s, T0 + 1000, false);
    expect(setAnswer(sub, 't-single', { kind: 'single', choice: 0 })).toBe(sub);
    expect(submitSession(sub, T0 + 5000, true)).toBe(sub);
  });
  it('Markieren und Navigation', () => {
    let s = createSession(POOL, cfg(), T0, 's5');
    s = toggleFlag(s, 't-single');
    expect(s.flagged).toEqual(['t-single']);
    s = toggleFlag(s, 't-single');
    expect(s.flagged).toEqual([]);
    expect(goTo(s, 99).currentIndex).toBe(s.questionIds.length - 1);
    expect(goTo(s, -3).currentIndex).toBe(0);
  });
  it('wertet aus: unbeantwortet zählt 0, Selbstbewertung separat', () => {
    let s = createSession(POOL, cfg({ includeSelfAssessed: true, count: 6 }), T0, 's6');
    s = setAnswer(s, 't-single', { kind: 'single', choice: 1 });
    s = setAnswer(s, 't-multi', { kind: 'multi', choices: [0] });
    s = setAnswer(s, 't-free', { kind: 'text', text: 'Antwort', selfChecked: [], selfRated: false });
    const sub = submitSession(s, T0 + 1000, false);
    const r = evaluateSession(sub, POOL);
    expect(r.autoCount).toBe(5);
    expect(r.autoPercent).toBeCloseTo((1 + 0.5) / 5);
    expect(r.selfCount).toBe(1);
    expect(r.selfPercent).toBeNull();
    const rated = applySelfRating(sub, 't-free', [0, 1, 2], true);
    expect(evaluateSession(rated, POOL).selfPercent).toBeCloseTo(0.75);
    expect(applySelfRating(rated, 't-free', [0], true)).toBe(rated);
  });
  it('Auswertung vor Abgabe ist nicht möglich', () => {
    expect(() => evaluateSession(createSession(POOL, cfg(), T0, 's7'), POOL)).toThrow();
  });
});
