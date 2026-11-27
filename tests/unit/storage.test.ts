import { describe, expect, it, beforeEach } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { openIdbKV, memoryKV } from '../../src/storage/kv';
import { Repo } from '../../src/storage/repo';
import { createSession, setAnswer, isExpired } from '../../src/domain/exam';
import { finalizeExam } from '../../src/ui/examFlow';
import { recordAnswer, inReview } from '../../src/domain/srs';
import { POOL } from './fixtures';

beforeEach(() => {
  (globalThis as { indexedDB: IDBFactory }).indexedDB = new IDBFactory();
});

const T0 = 1_800_000_000_000;

function recorderFor(repo: Repo) {
  return async (items: { id: string; correct: boolean }[]) => {
    let p = await repo.progress();
    for (const it of items) p = recordAnswer(p, it.id, it.correct, T0);
    await repo.saveProgress(p);
  };
}

describe('Speicher & Wiederaufnahme', () => {
  it('laufende Prüfung übersteht Neuladen (neue Verbindung zur IndexedDB)', async () => {
    const repo1 = new Repo(await openIdbKV());
    let s = createSession(POOL, { durationMin: 30, count: 5, paths: [], topics: [], includeSelfAssessed: false, seed: 3 }, T0, 'resume');
    s = setAnswer(s, 't-single', { kind: 'single', choice: 1 });
    s = { ...s, currentIndex: 2, flagged: ['t-multi'] };
    await repo1.saveActiveExam(s);
    const repo2 = new Repo(await openIdbKV());
    const loaded = await repo2.activeExam();
    expect({ ...loaded, savedSeq: undefined }).toEqual({ ...s, savedSeq: undefined });
    expect(isExpired(loaded!, T0 + 10 * 60_000)).toBe(false);
  });

  it('abgelaufene Prüfung wird nach Neuladen automatisch abgegeben, Fehler gehen in die Kartei', async () => {
    const repo = new Repo(await openIdbKV());
    let s = createSession(POOL, { durationMin: 15, count: 5, paths: [], topics: [], includeSelfAssessed: false, seed: 3 }, T0, 'expired');
    s = setAnswer(s, 't-single', { kind: 'single', choice: 1 });
    await repo.saveActiveExam(s);
    const later = T0 + 2 * 3_600_000;
    const loaded = (await new Repo(await openIdbKV()).activeExam())!;
    expect(isExpired(loaded, later)).toBe(true);
    const { session, result } = await finalizeExam(repo, loaded, POOL, true, recorderFor(repo), later);
    expect(session.submittedAt).toBe(T0 + 15 * 60_000);
    expect(result.autoSubmitted).toBe(true);
    expect((await repo.history()).map((h) => h.sessionId)).toEqual(['expired']);
    const prog = await repo.progress();
    expect(prog['t-single'].box).toBe(0);
    expect(inReview(prog).sort()).toEqual(['t-match', 't-multi', 't-num', 't-order']);
    expect((await repo.activeExam())?.submittedAt).toBeDefined();
  });

  it('Sicherungskopie in localStorage gewinnt, wenn sie neuer ist (abruptes Neuladen)', async () => {
    localStorage.clear();
    const kv = await openIdbKV();
    const repo = new Repo(kv);
    const s = createSession(POOL, { durationMin: 30, count: 5, paths: [], topics: [], includeSelfAssessed: false, seed: 3 }, T0, 'bk');
    await repo.saveActiveExam(s);
    // Simuliert: localStorage wurde schon aktualisiert, IndexedDB-Schreiben ging verloren
    const newer = { ...s, currentIndex: 3, savedSeq: Number.MAX_SAFE_INTEGER };
    localStorage.setItem('nachtfuchs:activeExamBackup', JSON.stringify(newer));
    expect((await new Repo(kv).activeExam())?.currentIndex).toBe(3);
    await repo.clearActiveExam();
    expect(await repo.activeExam()).toBeUndefined();
  });

  it('Export/Import-Rundreise und Ablehnung fremder Dateien', async () => {
    const a = new Repo(memoryKV());
    await a.saveSettings({ ...(await a.settings()), mascot: false, personalGoal: 80 });
    await a.saveProgress(recordAnswer({}, 'q1', false, T0));
    await a.appendLog([{ at: T0, mode: 'learn', questionId: 'q1', correct: false }]);
    const dump = JSON.parse(JSON.stringify(await a.exportAll()));
    const b = new Repo(memoryKV());
    expect(await b.importAll(dump)).toEqual({ ok: true });
    expect((await b.settings()).personalGoal).toBe(80);
    expect((await b.progress()).q1.box).toBe(1);
    expect((await b.log()).length).toBe(1);
    const bad = await b.importAll({ format: 'etwas-anderes' });
    expect(bad.ok).toBe(false);
    const future = await b.importAll({ ...dump, version: 99 });
    expect(future.ok).toBe(false);
    expect((await b.progress()).q1.box).toBe(1);
  });

  it('Löschen entfernt alle Daten', async () => {
    const r = new Repo(await openIdbKV());
    await r.saveProgress(recordAnswer({}, 'q', false, T0));
    await r.wipe();
    expect(await r.progress()).toEqual({});
  });
});
