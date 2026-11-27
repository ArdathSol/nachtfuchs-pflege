import { describe, expect, it } from 'vitest';
import { dueForReview, inReview, nextDue, recordAnswer } from '../../src/domain/srs';

const DAY = 86_400_000;
const T = 1_800_000_000_000;

describe('Fehlerkartei (Leitner)', () => {
  it('richtige Erstantwort landet nicht in der Kartei', () => {
    const p = recordAnswer({}, 'q', true, T);
    expect(p.q).toMatchObject({ seen: 1, correct: 1, box: 0 });
    expect(inReview(p)).toEqual([]);
  });
  it('falsche Antwort → Fach 1, sofort fällig', () => {
    const p = recordAnswer({}, 'q', false, T);
    expect(p.q.box).toBe(1);
    expect(dueForReview(p, T)).toEqual(['q']);
  });
  it('steigt bei richtigen Wiederholungen auf und wird gemeistert', () => {
    let p = recordAnswer({}, 'q', false, T);
    p = recordAnswer(p, 'q', true, T);
    expect(p.q).toMatchObject({ box: 2, due: T + DAY });
    expect(dueForReview(p, T)).toEqual([]);
    expect(dueForReview(p, T + DAY)).toEqual(['q']);
    p = recordAnswer(p, 'q', true, T + DAY);
    expect(p.q.box).toBe(3);
    p = recordAnswer(p, 'q', true, T + 5 * DAY);
    p = recordAnswer(p, 'q', true, T + 20 * DAY);
    expect(p.q.box).toBe(5);
    p = recordAnswer(p, 'q', true, T + 40 * DAY);
    expect(p.q).toMatchObject({ box: 0, mastered: true });
    expect(inReview(p)).toEqual([]);
  });
  it('Fehler in höherem Fach → zurück in Fach 1', () => {
    let p = recordAnswer({}, 'q', false, T);
    p = recordAnswer(p, 'q', true, T);
    p = recordAnswer(p, 'q', true, T + DAY);
    p = recordAnswer(p, 'q', false, T + 2 * DAY);
    expect(p.q.box).toBe(1);
    expect(nextDue(p)).toBe(T + 2 * DAY);
  });
  it('fällige werden nach Fälligkeit sortiert', () => {
    let p = recordAnswer({}, 'b', false, T + 10);
    p = recordAnswer(p, 'a', false, T);
    expect(dueForReview(p, T + 100)).toEqual(['a', 'b']);
  });
});
