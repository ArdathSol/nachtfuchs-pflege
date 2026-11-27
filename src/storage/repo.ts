import { z } from 'zod';
import type { KV } from './kv';
import type { ExamResult, ExamSession, PracticeLogEntry, ProgressMap, Settings } from '../domain/types';
import { DEFAULT_SETTINGS } from '../domain/types';

export const KEYS = {
  settings: 'settings',
  progress: 'progress',
  history: 'history',
  activeExam: 'activeExam',
  log: 'practiceLog',
  selfRatings: 'selfRatings',
} as const;

export const EXPORT_FORMAT = 'nachtfuchs-export';
export const EXPORT_VERSION = 1;
const MAX_LOG = 5000;

export interface SelfRating {
  at: number;
  questionId: string;
  checked: number[];
  total: number;
}

export class Repo {
  constructor(private kv: KV) {}

  get storageKind() {
    return this.kv.kind;
  }

  async settings(): Promise<Settings> {
    return { ...DEFAULT_SETTINGS, ...((await this.kv.get<Partial<Settings>>(KEYS.settings)) ?? {}) };
  }
  saveSettings(s: Settings) {
    return this.kv.set(KEYS.settings, s);
  }

  async progress(): Promise<ProgressMap> {
    return (await this.kv.get<ProgressMap>(KEYS.progress)) ?? {};
  }
  saveProgress(p: ProgressMap) {
    return this.kv.set(KEYS.progress, p);
  }

  async history(): Promise<ExamResult[]> {
    return (await this.kv.get<ExamResult[]>(KEYS.history)) ?? [];
  }
  async addHistory(r: ExamResult) {
    const h = await this.history();
    const without = h.filter((x) => x.sessionId !== r.sessionId);
    await this.kv.set(KEYS.history, [...without, r].sort((a, b) => a.submittedAt - b.submittedAt));
  }

  /**
   * Laufende Prüfung. Zusätzlich zur IndexedDB wird synchron eine Kopie in
   * localStorage geschrieben: Wird die Seite direkt nach einer Eingabe neu
   * geladen, kann ein noch offener IndexedDB-Schreibvorgang verloren gehen.
   * Beim Laden gewinnt die Kopie mit dem höheren Speicherstempel.
   */
  async activeExam(): Promise<ExamSession | undefined> {
    const main = await this.kv.get<ExamSession>(KEYS.activeExam);
    const backup = readBackup();
    if (backup && (!main || (backup.id === main.id && (backup.savedSeq ?? 0) > (main.savedSeq ?? 0)))) return backup;
    return main;
  }
  saveActiveExam(s: ExamSession) {
    const stamped: ExamSession = { ...s, savedSeq: nextSeq() };
    writeBackup(stamped);
    return this.kv.set(KEYS.activeExam, stamped);
  }
  clearActiveExam() {
    writeBackup(null);
    return this.kv.del(KEYS.activeExam);
  }

  async log(): Promise<PracticeLogEntry[]> {
    return (await this.kv.get<PracticeLogEntry[]>(KEYS.log)) ?? [];
  }
  async appendLog(entries: PracticeLogEntry[]) {
    const l = await this.log();
    await this.kv.set(KEYS.log, [...l, ...entries].slice(-MAX_LOG));
  }

  async selfRatings(): Promise<SelfRating[]> {
    return (await this.kv.get<SelfRating[]>(KEYS.selfRatings)) ?? [];
  }
  async addSelfRating(r: SelfRating) {
    const l = await this.selfRatings();
    await this.kv.set(KEYS.selfRatings, [...l, r].slice(-MAX_LOG));
  }

  async exportAll(): Promise<ExportFile> {
    return {
      format: EXPORT_FORMAT,
      version: EXPORT_VERSION,
      exportedAt: new Date().toISOString(),
      settings: await this.settings(),
      progress: await this.progress(),
      history: await this.history(),
      log: await this.log(),
      selfRatings: await this.selfRatings(),
    };
  }

  async importAll(data: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
    const parsed = exportSchema.safeParse(data);
    if (!parsed.success) return { ok: false, error: 'Datei ist keine gültige Nachtfuchs-Sicherung: ' + parsed.error.issues[0]?.message };
    const d = parsed.data;
    await this.kv.set(KEYS.settings, { ...DEFAULT_SETTINGS, ...d.settings });
    await this.kv.set(KEYS.progress, d.progress);
    await this.kv.set(KEYS.history, d.history);
    await this.kv.set(KEYS.log, d.log);
    await this.kv.set(KEYS.selfRatings, d.selfRatings ?? []);
    return { ok: true };
  }

  async wipe() {
    writeBackup(null);
    for (const k of Object.values(KEYS)) await this.kv.del(k);
  }
}

const BACKUP_KEY = 'nachtfuchs:activeExamBackup';
let seq = 0;
function nextSeq(): number {
  seq = Math.max(seq + 1, Date.now() * 1000);
  return seq;
}
function readBackup(): ExamSession | undefined {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(BACKUP_KEY) : null;
    return raw ? (JSON.parse(raw) as ExamSession) : undefined;
  } catch {
    return undefined;
  }
}
function writeBackup(s: ExamSession | null) {
  try {
    if (typeof localStorage === 'undefined') return;
    if (s) localStorage.setItem(BACKUP_KEY, JSON.stringify(s));
    else localStorage.removeItem(BACKUP_KEY);
  } catch {
    /* Speicher voll oder gesperrt – IndexedDB bleibt maßgeblich */
  }
}

const progressEntry = z.object({
  seen: z.number(), correct: z.number(), wrong: z.number(), lastAt: z.number(), box: z.number().int().min(0).max(5), due: z.number(), mastered: z.boolean().optional(),
});
const outcome = z.object({
  id: z.string(), topic: z.string(), type: z.string(), score: z.number().min(0).max(1), correct: z.boolean(), answered: z.boolean(), auto: z.boolean(), pending: z.boolean(),
});
const result = z.object({
  sessionId: z.string(), label: z.string(), startedAt: z.number(), submittedAt: z.number(), autoSubmitted: z.boolean(), durationMin: z.number(),
  outcomes: z.array(outcome), autoPercent: z.number(), autoCount: z.number(), selfPercent: z.number().nullable(), selfCount: z.number(),
});
export const exportSchema = z.object({
  format: z.literal(EXPORT_FORMAT, { message: 'falsches Format' }),
  version: z.number().int().max(EXPORT_VERSION, { message: 'neuere Version – App aktualisieren' }),
  exportedAt: z.string(),
  settings: z.record(z.string(), z.unknown()),
  progress: z.record(z.string(), progressEntry),
  history: z.array(result),
  log: z.array(z.object({ at: z.number(), mode: z.enum(['learn', 'review', 'exam', 'practical', 'oral']), questionId: z.string(), correct: z.boolean() })),
  selfRatings: z.array(z.object({ at: z.number(), questionId: z.string(), checked: z.array(z.number()), total: z.number() })).optional(),
});
export type ExportFile = Omit<z.infer<typeof exportSchema>, "settings"> & { settings: Settings };
