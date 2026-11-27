import { describe, expect, it } from 'vitest';
import { evaluatePractical, lisLength } from '../../src/domain/practical';
import { PRACTICALS } from '../../src/data/practical';

const s = PRACTICALS.find((p) => p.id === 'prak-transfer')!;
const req = s.steps.filter((x) => x.required).map((x) => x.id);

describe('Praktische Simulation', () => {
  it('LIS', () => {
    expect(lisLength([0, 1, 2])).toBe(3);
    expect(lisLength([2, 0, 1])).toBe(2);
    expect(lisLength([])).toBe(0);
  });
  it('Musterlösung ist vollständig und sicher', () => {
    const e = evaluatePractical(s, req);
    expect(e).toMatchObject({ passedSafety: true, completeness: 1, orderQuality: 1 });
  });
  it('gefährlicher Schritt ist kritischer Sicherheitsfehler', () => {
    const e = evaluatePractical(s, [...req, 'x1']);
    expect(e.passedSafety).toBe(false);
    expect(e.criticalErrors[0]).toMatchObject({ stepId: 'x1', kind: 'eingefügt' });
  });
  it('fehlender Sicherheitsschritt ist kritisch, andere fehlende nur unvollständig', () => {
    const e1 = evaluatePractical(s, req.filter((id) => id !== 's3'));
    expect(e1.criticalErrors.some((c) => c.stepId === 's3' && c.kind === 'fehlt')).toBe(true);
    const e2 = evaluatePractical(s, req.filter((id) => id !== 's9'));
    expect(e2.passedSafety).toBe(true);
    expect(e2.completeness).toBeLessThan(1);
  });
  it('falsche Reihenfolge senkt Ordnungsqualität', () => {
    const swapped = [...req];
    [swapped[0], swapped[5]] = [swapped[5], swapped[0]];
    expect(evaluatePractical(s, swapped).orderQuality).toBeLessThan(1);
  });
  it('alle Simulationen: Musterlösung besteht', () => {
    for (const p of PRACTICALS) {
      const e = evaluatePractical(p, p.steps.filter((x) => x.required).map((x) => x.id));
      expect(e.passedSafety, p.id).toBe(true);
      expect(p.steps.some((x) => x.critical), `${p.id} hat mind. einen kritischen Fehler-Schritt`).toBe(true);
    }
  });
});
