import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { useStore } from '../store';
import { QUESTIONS, QUESTION_BY_ID } from '../../data';
import { PATHS, TOPICS, topicLabel, TYPE_LABEL } from '../../data/meta';
import { applySelfRating, createSession, eligibleQuestions, evaluateSession, formatMs, goTo, isExpired, remainingMs, setAnswer, toggleFlag, topicBreakdown } from '../../domain/exam';
import { isAnswered } from '../../domain/scoring';
import { newSeed } from '../../domain/random';
import type { ExamConfig, ExamResult, ExamSession, PathId, TopicId } from '../../domain/types';
import { Feedback, QuestionView, SelfAssess } from '../components/QuestionView';
import { Bars, Modal, fmtDate, pct } from '../components/common';
import { navigate } from '../router';
import { finalizeExam } from '../examFlow';

const PRESETS = [
  { id: 'p15', label: 'Kurz', min: 15, count: 10 },
  { id: 'p30', label: 'Mittel', min: 30, count: 20 },
  { id: 'p60', label: 'Lang', min: 60, count: 40 },
  { id: 'full', label: 'Vollprüfung (frei)', min: 120, count: 60 },
];

export function ExamSetup() {
  const { repo } = useStore();
  const [preset, setPreset] = useState('p30');
  const [minutes, setMinutes] = useState(30);
  const [count, setCount] = useState(20);
  const [paths, setPaths] = useState<PathId[]>(['aph', 'pfa']);
  const [topics, setTopics] = useState<TopicId[]>([]);
  const [self, setSelf] = useState(false);
  const [hasActive, setHasActive] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    repo.activeExam().then((s) => setHasActive(!!s && !s.submittedAt));
  }, []);

  const eligible = useMemo(() => eligibleQuestions(QUESTIONS, { paths, topics, includeSelfAssessed: self }).length, [paths, topics, self]);
  const applyPreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id)!;
    setPreset(id);
    setMinutes(p.min);
    setCount(p.count);
  };
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const start = async () => {
    const cfg: ExamConfig = {
      durationMin: Math.max(0, Math.round(minutes)),
      count: Math.max(1, Math.round(count)),
      paths,
      topics,
      includeSelfAssessed: self,
      seed: newSeed(),
      label: `${PRESETS.find((p) => p.id === preset)?.label ?? 'Prüfung'} · ${minutes > 0 ? minutes + ' Min.' : 'ohne Zeit'}`,
    };
    try {
      const s = createSession(QUESTIONS, cfg, Date.now(), `ex-${Date.now().toString(36)}`);
      await repo.saveActiveExam(s);
      navigate('/pruefung/laufend');
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <h1>Prüfung simulieren</h1>
      <p class="muted">Während der Prüfung werden keine Lösungen angezeigt. Bei Zeitablauf wird automatisch abgegeben. Neuladen oder Schließen der App unterbricht die Zeit nicht.</p>

      <fieldset>
        <legend>Umfang</legend>
        <div class="chips" role="radiogroup" aria-label="Voreinstellung">
          {PRESETS.map((p) => (
            <label class="chip" key={p.id}>
              <input type="radio" name="preset" checked={preset === p.id} onChange={() => applyPreset(p.id)} />
              {p.label} · {p.min} Min.
            </label>
          ))}
        </div>
        <div class="row" style={{ marginTop: '.75rem' }}>
          <label class="field" style={{ flex: 1 }}>
            <span>Dauer in Minuten (0 = ohne Zeitlimit)</span>
            <input type="number" min={0} max={300} value={minutes} onInput={(e) => setMinutes(Number((e.target as HTMLInputElement).value))} />
          </label>
          <label class="field" style={{ flex: 1 }}>
            <span>Anzahl Aufgaben</span>
            <input type="number" min={1} max={300} value={count} onInput={(e) => setCount(Number((e.target as HTMLInputElement).value))} />
          </label>
        </div>
        {preset === 'full' && (
          <p class="muted">Zur Orientierung laut Verordnungen: Altenpflegehilfe BB schriftlich 2 × 60 Min. (§ 12a AltPflHilfeAPrV), Pflegefachassistenz schriftlich 2 × 120 Min. mit fallbezogenen Aufgaben (§ 27 PflFAssAPrV-Entwurf). Diese Simulation bildet das Format nicht 1 : 1 ab.</p>
        )}
      </fieldset>

      <fieldset>
        <legend>Prüfungsweg</legend>
        <div class="chips">
          {PATHS.map((p) => (
            <label class="chip" key={p.id}>
              <input type="checkbox" checked={paths.includes(p.id)} onChange={() => setPaths(toggle(paths, p.id))} />
              {p.short}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Themen (keine Auswahl = alle)</legend>
        <details>
          <summary>{topics.length ? `${topics.length} Themen gewählt` : 'Alle Themen'}</summary>
          <div class="chips">
            {TOPICS.map((t) => (
              <label class="chip" key={t.id}>
                <input type="checkbox" checked={topics.includes(t.id)} onChange={() => setTopics(toggle(topics, t.id))} />
                {t.label}
              </label>
            ))}
          </div>
        </details>
        <label class="switch" style={{ marginTop: '.5rem' }}>
          <span>Freitext- und mündliche Aufgaben einbeziehen (Selbstbewertung nach Abgabe)</span>
          <input type="checkbox" checked={self} onChange={() => setSelf(!self)} />
        </label>
      </fieldset>

      <p>Passende Aufgaben im Pool: <strong>{eligible}</strong>{eligible < count && eligible > 0 ? ` – es werden alle ${eligible} verwendet.` : ''}</p>
      {error && <div class="notice bad">{error}</div>}
      <button class="btn primary block" disabled={eligible === 0 || paths.length === 0} onClick={() => (hasActive ? setConfirm(true) : start())}>
        Prüfung starten
      </button>

      {confirm && (
        <Modal title="Laufende Prüfung verwerfen?" onClose={() => setConfirm(false)}>
          <p>Es gibt noch eine nicht abgegebene Prüfung. Wenn du eine neue startest, wird die alte ohne Wertung verworfen.</p>
          <div class="bottom-actions">
            <a class="btn" href="#/pruefung/laufend">Alte fortsetzen</a>
            <button class="btn danger" onClick={start}>Verwerfen & neu starten</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function ExamRunning() {
  const { repo, record, reload } = useStore();
  const [s, setS] = useState<ExamSession | null | undefined>(undefined);
  const [now, setNow] = useState(Date.now());
  const [overview, setOverview] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const submitting = useRef(false);
  // Immer aktuelle Sitzung, damit schnelle Eingaben nacheinander nichts überschreiben
  const latest = useRef<ExamSession | null>(null);

  useEffect(() => {
    repo.activeExam().then((x) => {
      const v = x && !x.submittedAt ? x : null;
      latest.current = v;
      setS(v);
    });
  }, []);

  const finish = async (session: ExamSession, auto: boolean) => {
    if (submitting.current) return;
    submitting.current = true;
    const { result } = await finalizeExam(repo, session, QUESTIONS, auto, record);
    await reload();
    navigate(`/ergebnis/${result.sessionId}${auto ? '?auto=1' : ''}`);
  };

  useEffect(() => {
    if (!s) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (isExpired(s, t)) finish(latest.current ?? s, true);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [s]);

  if (s === undefined) return <p>Lade …</p>;
  if (s === null)
    return (
      <div>
        <h1>Keine laufende Prüfung</h1>
        <a class="btn primary" href="#/pruefung">Neue Prüfung einrichten</a>
      </div>
    );

  const update = (fn: (cur: ExamSession) => ExamSession) => {
    const cur = latest.current;
    if (!cur || submitting.current) return;
    const next = fn(cur);
    latest.current = next;
    setS(next);
    repo.saveActiveExam(next);
  };
  const qid = s.questionIds[s.currentIndex];
  const q = QUESTION_BY_ID.get(qid)!;
  const rem = remainingMs(s, now);
  const answeredCount = s.questionIds.filter((id) => isAnswered(QUESTION_BY_ID.get(id)!, s.answers[id])).length;
  const unanswered = s.questionIds.length - answeredCount;
  const timerCls = rem === null ? '' : rem <= 60_000 ? 'crit' : rem <= 5 * 60_000 ? 'low' : '';
  const flagged = s.flagged.includes(qid);

  return (
    <div>
      <div class="exam-bar">
        <span class={`timer ${timerCls}`} role="timer" aria-label="Restzeit">{rem === null ? 'ohne Zeit' : formatMs(rem)}</span>
        <div class="progressbar" aria-hidden="true"><div style={{ width: `${(answeredCount / s.questionIds.length) * 100}%` }} /></div>
        <button class="btn small" onClick={() => setOverview(true)} aria-label="Übersicht aller Aufgaben">
          {s.currentIndex + 1}/{s.questionIds.length}
        </button>
      </div>
      <div class="sr-only" aria-live="assertive">{rem !== null && rem <= 60_000 && rem > 59_000 ? 'Noch eine Minute.' : rem !== null && rem <= 300_000 && rem > 299_000 ? 'Noch fünf Minuten.' : ''}</div>

      <div class="card">
        <QuestionView key={qid} q={q} answer={s.answers[qid]} seed={s.config.seed} reveal={false} onChange={(a) => update((c) => setAnswer(c, qid, a))} />
      </div>

      <button class={`btn block ${flagged ? 'primary' : ''}`} aria-pressed={flagged} onClick={() => update((c) => toggleFlag(c, qid))}>
        {flagged ? '⚑ Markiert – Markierung entfernen' : '⚐ Zum Wiederansehen markieren'}
      </button>
      <div class="bottom-actions">
        <button class="btn" disabled={s.currentIndex === 0} onClick={() => update((c) => goTo(c, c.currentIndex - 1))}>← Zurück</button>
        {s.currentIndex < s.questionIds.length - 1 ? (
          <button class="btn primary" onClick={() => update((c) => goTo(c, c.currentIndex + 1))}>Weiter →</button>
        ) : (
          <button class="btn primary" onClick={() => setConfirm(true)}>Abgeben</button>
        )}
      </div>
      <button class="btn ghost block" style={{ marginTop: '.6rem' }} onClick={() => setConfirm(true)}>Prüfung abgeben …</button>

      {overview && (
        <Modal title="Übersicht" onClose={() => setOverview(false)}>
          <p class="muted">{answeredCount} beantwortet · {unanswered} offen · {s.flagged.length} markiert</p>
          <div class="qgrid">
            {s.questionIds.map((id, i) => {
              const ans = isAnswered(QUESTION_BY_ID.get(id)!, s.answers[id]);
              return (
                <button
                  key={id}
                  class={`${ans ? 'answered' : ''} ${i === s.currentIndex ? 'current' : ''} ${s.flagged.includes(id) ? 'flagged' : ''}`}
                  aria-label={`Aufgabe ${i + 1}${ans ? ', beantwortet' : ', offen'}${s.flagged.includes(id) ? ', markiert' : ''}`}
                  onClick={() => {
                    update((c) => goTo(c, i));
                    setOverview(false);
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <button class="btn block" style={{ marginTop: '1rem' }} onClick={() => setOverview(false)}>Schließen</button>
        </Modal>
      )}
      {confirm && (
        <Modal title="Prüfung abgeben?" onClose={() => setConfirm(false)}>
          {unanswered > 0 && <p class="notice warn">{unanswered} Aufgabe(n) sind noch unbeantwortet und werden als falsch gewertet.</p>}
          {s.flagged.length > 0 && <p>{s.flagged.length} Aufgabe(n) sind markiert.</p>}
          <p>Nach der Abgabe kannst du die Antworten nicht mehr ändern.</p>
          <div class="bottom-actions">
            <button class="btn" onClick={() => setConfirm(false)}>Weiter bearbeiten</button>
            <button class="btn primary" onClick={() => latest.current && finish(latest.current, false)}>Jetzt abgeben</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function ExamResultScreen({ id, auto }: { id: string; auto: boolean }) {
  const { repo, history, settings, reload } = useStore();
  const [session, setSession] = useState<ExamSession | null>(null);
  const [result, setResult] = useState<ExamResult | null>(history.find((h) => h.sessionId === id) ?? null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const s = await repo.activeExam();
      if (s && s.id === id && s.submittedAt) setSession(s);
      const h = (await repo.history()).find((x) => x.sessionId === id);
      if (h) setResult(h);
    })();
  }, [id]);

  if (!result) return <p>Ergebnis nicht gefunden.</p>;

  const rateSelf = async (qid: string, checked: number[], rated: boolean) => {
    if (!session) return;
    const next = applySelfRating(session, qid, checked, rated);
    setSession(next);
    await repo.saveActiveExam(next);
    if (rated) {
      const r = evaluateSession(next, QUESTIONS);
      await repo.addHistory(r);
      const q = QUESTION_BY_ID.get(qid);
      if (q && (q.type === 'freetext' || q.type === 'oral')) await repo.addSelfRating({ at: Date.now(), questionId: qid, checked, total: q.expected.length });
      setResult(r);
      await reload();
    }
  };

  const breakdown = topicBreakdown(result.outcomes.filter((o) => o.auto));
  const correct = result.outcomes.filter((o) => o.auto && o.correct).length;
  const pendingSelf = result.outcomes.filter((o) => !o.auto && o.pending).length;
  const goal = settings.personalGoal;

  return (
    <div>
      <h1>Ergebnis</h1>
      {auto && <div class="notice warn" role="alert">Die Zeit ist abgelaufen – die Prüfung wurde automatisch abgegeben.</div>}
      <div class="card">
        <p class="muted">{result.label} · abgegeben {fmtDate(result.submittedAt)}{result.autoSubmitted ? ' (automatisch)' : ''}</p>
        <div class="row spread">
          <div>
            <div class="big-number">{pct(result.autoPercent)}</div>
            <small>{correct} von {result.autoCount} automatisch bewerteten Aufgaben vollständig richtig (Teilpunkte eingerechnet)</small>
          </div>
          <span class={`badge ${result.autoPercent * 100 >= goal ? 'ok' : 'warn'}`}>Persönliches Ziel {goal} %</span>
        </div>
        {result.selfCount > 0 && (
          <p style={{ marginTop: '.6rem' }}>Selbstbewertete Aufgaben: {result.selfCount}{result.selfPercent !== null ? ` · Selbsteinschätzung ${pct(result.selfPercent)}` : ''}{pendingSelf ? ` · ${pendingSelf} noch offen` : ''}</p>
        )}
        <p class="muted" style={{ fontSize: '.88em' }}>Die Prozentzahl ist eine Übungsauswertung. Echte Prüfungsteile werden mit Noten (1–6) bewertet; eine amtliche Prozent-Bestehensgrenze gibt es nicht.</p>
      </div>

      <div class="card">
        <h2>Nach Themen</h2>
        <Bars rows={breakdown} goal={goal} />
      </div>

      <div class="card">
        <h2>Aufgaben im Einzelnen</h2>
        {!session && <p class="muted">Detailansicht mit deinen Antworten ist nur für die zuletzt abgegebene Prüfung verfügbar.</p>}
        <div class="qgrid" style={{ marginBottom: '1rem' }}>
          {result.outcomes.map((o, i) => (
            <button key={o.id} class={o.auto ? (o.correct ? 'ok' : 'bad') : ''} disabled={!session} aria-label={`Aufgabe ${i + 1}: ${o.auto ? (o.correct ? 'richtig' : 'nicht vollständig richtig') : o.pending ? 'Selbstbewertung offen' : 'selbstbewertet'}`} onClick={() => setOpen(open === o.id ? null : o.id)}>
              {i + 1}
            </button>
          ))}
        </div>
        {session && open && (() => {
          const q = QUESTION_BY_ID.get(open);
          if (!q) return null;
          const a = session.answers[open];
          return (
            <div class="card tight">
              <QuestionView q={q} answer={a} seed={session.config.seed} reveal allowSelfRate={false} />
              {(q.type === 'freetext' || q.type === 'oral') && a.kind === 'text' ? (
                <SelfAssess q={q} answer={a} onChange={(na) => na.kind === 'text' && rateSelf(open, na.selfChecked, na.selfRated)} />
              ) : null}
              <Feedback q={q} answer={a} />
            </div>
          );
        })()}
        {session && (
          <details>
            <summary>Liste aller Aufgaben</summary>
            <table class="simple">
              <tbody>
                {result.outcomes.map((o, i) => (
                  <tr key={o.id}>
                    <td>{i + 1}</td>
                    <td>{topicLabel(o.topic)}<br /><small>{TYPE_LABEL[o.type]}</small></td>
                    <td>{o.auto ? (o.correct ? '✓' : o.answered ? pct(o.score) : 'offen') : o.pending ? 'Selbstbew. offen' : pct(o.score)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        )}
      </div>
      <div class="bottom-actions">
        <a class="btn" href="#/kartei">Zur Fehlerkartei</a>
        <a class="btn primary" href="#/pruefung">Neue Prüfung</a>
      </div>
    </div>
  );
}
