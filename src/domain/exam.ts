import { emptyAnswer, scoreAnswer } from './scoring';
import { rng, shuffle } from './random';
import type { Answer, ExamConfig, ExamResult, ExamSession, Question, QuestionOutcome } from './types';
import { isAutoScored } from './types';

/** Filtert den Fragenpool nach Konfiguration. */
export function eligibleQuestions(pool: Question[], cfg: Pick<ExamConfig, 'paths' | 'topics' | 'includeSelfAssessed'>): Question[] {
  return pool.filter(
    (q) =>
      (cfg.paths.length === 0 || q.paths.some((p) => cfg.paths.includes(p))) &&
      (cfg.topics.length === 0 || cfg.topics.includes(q.topic)) &&
      (cfg.includeSelfAssessed || isAutoScored(q)),
  );
}

/**
 * Zufällige, aber reproduzierbare Auswahl: Fragen je Thema mischen und
 * reihum ziehen, damit die Themen breit gestreut sind; danach Gesamtreihenfolge mischen.
 */
export function selectQuestions(pool: Question[], cfg: ExamConfig): string[] {
  const rand = rng(cfg.seed);
  const eligible = eligibleQuestions(pool, cfg);
  const byTopic = new Map<string, Question[]>();
  for (const q of eligible) {
    const list = byTopic.get(q.topic) ?? [];
    list.push(q);
    byTopic.set(q.topic, list);
  }
  const queues = shuffle([...byTopic.keys()].sort(), rand).map((t) => shuffle(byTopic.get(t)!, rand));
  const picked: Question[] = [];
  const target = Math.min(cfg.count, eligible.length);
  while (picked.length < target) {
    let progressed = false;
    for (const qList of queues) {
      if (picked.length >= target) break;
      const next = qList.shift();
      if (next) {
        picked.push(next);
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return shuffle(picked, rand).map((q) => q.id);
}

export function createSession(pool: Question[], cfg: ExamConfig, now: number, id: string): ExamSession {
  const questionIds = selectQuestions(pool, cfg);
  if (questionIds.length === 0) throw new Error('Keine passenden Fragen für diese Auswahl.');
  const byId = new Map(pool.map((q) => [q.id, q]));
  const answers: Record<string, Answer> = {};
  for (const qid of questionIds) answers[qid] = emptyAnswer(byId.get(qid)!, cfg.seed);
  return {
    id,
    config: cfg,
    questionIds,
    answers,
    flagged: [],
    currentIndex: 0,
    startedAt: now,
    endsAt: cfg.durationMin > 0 ? now + cfg.durationMin * 60_000 : null,
  };
}

export function remainingMs(s: ExamSession, now: number): number | null {
  if (s.endsAt === null) return null;
  return Math.max(0, s.endsAt - now);
}

export function isExpired(s: ExamSession, now: number): boolean {
  return s.endsAt !== null && now >= s.endsAt;
}

export function setAnswer(s: ExamSession, qid: string, a: Answer): ExamSession {
  if (s.submittedAt) return s; // nach Abgabe keine Änderungen
  return { ...s, answers: { ...s.answers, [qid]: a } };
}

/**
 * Nach der Abgabe darf nur noch die Selbstbewertung von Freitext/mündlichen
 * Antworten ergänzt werden – der Antworttext selbst bleibt unverändert.
 */
export function applySelfRating(s: ExamSession, qid: string, checked: number[], rated: boolean): ExamSession {
  const a = s.answers[qid];
  if (!s.submittedAt || !a || a.kind !== 'text' || a.selfRated) return s;
  return { ...s, answers: { ...s.answers, [qid]: { ...a, selfChecked: checked, selfRated: rated } } };
}

export function toggleFlag(s: ExamSession, qid: string): ExamSession {
  const flagged = s.flagged.includes(qid) ? s.flagged.filter((f) => f !== qid) : [...s.flagged, qid];
  return { ...s, flagged };
}

export function goTo(s: ExamSession, index: number): ExamSession {
  const i = Math.max(0, Math.min(s.questionIds.length - 1, index));
  return { ...s, currentIndex: i };
}

export function submitSession(s: ExamSession, now: number, auto: boolean): ExamSession {
  if (s.submittedAt) return s;
  // Bei automatischer Abgabe zählt der Zeitpunkt des Zeitablaufs
  const at = auto && s.endsAt !== null ? Math.min(now, s.endsAt) : now;
  return { ...s, submittedAt: at, autoSubmitted: auto };
}

export function evaluateSession(s: ExamSession, pool: Question[]): ExamResult {
  if (!s.submittedAt) throw new Error('Prüfung wurde noch nicht abgegeben.');
  const byId = new Map(pool.map((q) => [q.id, q]));
  const outcomes: QuestionOutcome[] = s.questionIds.map((qid) => {
    const q = byId.get(qid);
    if (!q) return { id: qid, topic: 'anatomie', type: 'single', score: 0, correct: false, answered: false, auto: true, pending: false };
    const r = scoreAnswer(q, s.answers[qid]);
    return { id: qid, topic: q.topic, type: q.type, score: r.score, correct: r.correct, answered: r.answered, auto: r.auto, pending: !!r.pending };
  });
  const auto = outcomes.filter((o) => o.auto);
  const self = outcomes.filter((o) => !o.auto);
  const selfRated = self.filter((o) => !o.pending);
  return {
    sessionId: s.id,
    label: s.config.label ?? 'Prüfung',
    startedAt: s.startedAt,
    submittedAt: s.submittedAt,
    autoSubmitted: !!s.autoSubmitted,
    durationMin: s.config.durationMin,
    outcomes,
    autoPercent: auto.length ? auto.reduce((a, o) => a + o.score, 0) / auto.length : 0,
    autoCount: auto.length,
    selfPercent: selfRated.length ? selfRated.reduce((a, o) => a + o.score, 0) / selfRated.length : null,
    selfCount: self.length,
  };
}

export function topicBreakdown(outcomes: QuestionOutcome[]): { topic: string; n: number; score: number }[] {
  const m = new Map<string, { n: number; sum: number }>();
  for (const o of outcomes) {
    if (!o.auto && o.pending) continue;
    const e = m.get(o.topic) ?? { n: 0, sum: 0 };
    e.n++;
    e.sum += o.score;
    m.set(o.topic, e);
  }
  return [...m.entries()].map(([topic, e]) => ({ topic, n: e.n, score: e.sum / e.n })).sort((a, b) => a.score - b.score);
}

export function formatMs(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
