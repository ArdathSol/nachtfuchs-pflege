import { useMemo, useState } from 'preact/hooks';
import { useStore } from '../store';
import { QUESTIONS, QUESTION_BY_ID } from '../../data';
import { PATHS, TOPICS, TYPE_LABEL } from '../../data/meta';
import { emptyAnswer, isAnswered, scoreAnswer } from '../../domain/scoring';
import { newSeed, rng, shuffle } from '../../domain/random';
import { BOX_INTERVAL_DAYS, dueForReview, inReview, nextDue } from '../../domain/srs';
import type { Answer, PathId, Question, QuestionType, TopicId } from '../../domain/types';
import { isAutoScored } from '../../domain/types';
import { Feedback, QuestionView } from '../components/QuestionView';
import { Fox } from '../components/Fox';
import { fmtDate } from '../components/common';

/** Eine Folge von Aufgaben mit sofortiger Rückmeldung. */
export function PracticeRun({ ids, mode, onDone }: { ids: string[]; mode: 'learn' | 'review'; onDone: () => void }) {
  const { record, repo } = useStore();
  const [seed] = useState(newSeed());
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [stats, setStats] = useState({ right: 0, total: 0 });

  if (i >= ids.length) {
    return (
      <div class="card">
        <h2>Durchgang beendet</h2>
        <p>{stats.right} von {stats.total} automatisch bewerteten Aufgaben richtig.</p>
        <button class="btn primary" onClick={onDone}>Zurück zur Auswahl</button>
      </div>
    );
  }
  const q = QUESTION_BY_ID.get(ids[i])!;
  const a = answers[q.id] ?? emptyAnswer(q, seed);
  const shown = !!revealed[q.id];

  const check = async () => {
    setRevealed({ ...revealed, [q.id]: true });
    if (isAutoScored(q)) {
      const r = scoreAnswer(q, a);
      setStats({ right: stats.right + (r.correct ? 1 : 0), total: stats.total + 1 });
      await record([{ id: q.id, correct: r.correct }], mode);
    }
  };
  const onChange = async (na: Answer) => {
    setAnswers({ ...answers, [q.id]: na });
    if (shown && na.kind === 'text' && na.selfRated && (q.type === 'freetext' || q.type === 'oral')) {
      await repo.addSelfRating({ at: Date.now(), questionId: q.id, checked: na.selfChecked, total: q.expected.length });
    }
  };

  return (
    <div>
      <p class="muted">Aufgabe {i + 1} von {ids.length}</p>
      <div class="card">
        <QuestionView key={q.id + seed} q={q} answer={a} seed={seed} reveal={shown} onChange={shown ? (q.type === 'freetext' || q.type === 'oral' ? onChange : undefined) : onChange} />
        {shown && <Feedback q={q} answer={a} />}
      </div>
      <div class="bottom-actions">
        <button class="btn" onClick={onDone}>Beenden</button>
        {!shown ? (
          <button class="btn primary" disabled={!isAnswered(q, a) && isAutoScored(q)} onClick={check}>
            {isAutoScored(q) ? 'Prüfen' : 'Erwartungshorizont zeigen'}
          </button>
        ) : (
          <button class="btn primary" onClick={() => setI(i + 1)}>Weiter →</button>
        )}
      </div>
    </div>
  );
}

const TYPE_FILTERS: { id: string; label: string; types: QuestionType[] | null; caseOnly?: boolean }[] = [
  { id: 'all', label: 'Alle Typen', types: null },
  { id: 'auto', label: 'Nur automatisch bewertbar', types: ['single', 'multi', 'match', 'order', 'numeric'] },
  { id: 'case', label: 'Fallaufgaben', types: null, caseOnly: true },
  { id: 'numeric', label: 'Berechnungen', types: ['numeric'] },
  { id: 'match', label: 'Zuordnung & Reihenfolge', types: ['match', 'order'] },
  { id: 'free', label: 'Freitext', types: ['freetext'] },
];

export function Learn() {
  const { progress } = useStore();
  const [paths, setPaths] = useState<PathId[]>(['aph', 'pfa', 'et']);
  const [topic, setTopic] = useState<TopicId | ''>('');
  const [typeF, setTypeF] = useState('all');
  const [onlyNew, setOnlyNew] = useState(false);
  const [count, setCount] = useState(10);
  const [run, setRun] = useState<string[] | null>(null);

  const pool = useMemo(() => {
    const tf = TYPE_FILTERS.find((t) => t.id === typeF)!;
    return QUESTIONS.filter(
      (q: Question) =>
        q.type !== 'oral' &&
        q.paths.some((p) => paths.includes(p)) &&
        (!topic || q.topic === topic) &&
        (!tf.types || tf.types.includes(q.type)) &&
        (!tf.caseOnly || !!q.case) &&
        (!onlyNew || !(progress[q.id]?.seen > 0)),
    );
  }, [paths, topic, typeF, onlyNew, progress]);

  if (run) return <PracticeRun ids={run} mode="learn" onDone={() => setRun(null)} />;

  return (
    <div>
      <h1>Üben</h1>
      <Fox text="Hier siehst du nach jeder Aufgabe sofort die Lösung mit Begründung und Quelle." />
      <fieldset>
        <legend>Prüfungsweg</legend>
        <div class="chips">
          {PATHS.map((p) => (
            <label class="chip" key={p.id}>
              <input type="checkbox" checked={paths.includes(p.id)} onChange={() => setPaths(paths.includes(p.id) ? paths.filter((x) => x !== p.id) : [...paths, p.id])} />
              {p.short}
            </label>
          ))}
        </div>
      </fieldset>
      <label class="field">
        <span>Thema</span>
        <select value={topic} onChange={(e) => setTopic((e.target as HTMLSelectElement).value as TopicId | '')}>
          <option value="">Alle Themen</option>
          {TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      <label class="field">
        <span>Aufgabentyp</span>
        <select value={typeF} onChange={(e) => setTypeF((e.target as HTMLSelectElement).value)}>
          {TYPE_FILTERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      <label class="switch"><span>Nur noch nicht bearbeitete Aufgaben</span><input type="checkbox" checked={onlyNew} onChange={() => setOnlyNew(!onlyNew)} /></label>
      <label class="field">
        <span>Anzahl</span>
        <select value={String(count)} onChange={(e) => setCount(Number((e.target as HTMLSelectElement).value))}>
          {[5, 10, 20, 40].map((n) => <option key={n} value={n}>{n}</option>)}
          <option value="9999">Alle</option>
        </select>
      </label>
      <p>Verfügbar: <strong>{pool.length}</strong> Aufgaben</p>
      <button class="btn primary block" disabled={!pool.length} onClick={() => setRun(shuffle(pool, rng(newSeed())).slice(0, count).map((q) => q.id))}>Los geht’s</button>
      <p class="muted" style={{ marginTop: '1rem' }}>Mündliche Aufgaben findest du unter „Mündlich üben“.</p>
    </div>
  );
}

export function Review() {
  const { progress } = useStore();
  const [run, setRun] = useState<string[] | null>(null);
  const now = Date.now();
  const valid = (id: string) => QUESTION_BY_ID.has(id);
  const due = dueForReview(progress, now).filter(valid);
  const all = inReview(progress).filter(valid);
  const nd = nextDue(progress);
  const boxes = [1, 2, 3, 4, 5].map((b) => all.filter((id) => progress[id].box === b).length);

  if (run) return <PracticeRun ids={run} mode="review" onDone={() => setRun(null)} />;

  return (
    <div>
      <h1>Fehlerkartei</h1>
      <p class="muted">Falsch oder nicht beantwortete Aufgaben kommen in Fach 1. Jede richtige Wiederholung schiebt sie ein Fach weiter (Abstand: {BOX_INTERVAL_DAYS.slice(2).join(', ')} Tage). Richtig in Fach 5 = gemeistert.</p>
      <div class="card">
        <div class="row spread">
          <div><div class="big-number">{due.length}</div><small>jetzt fällig</small></div>
          <div><div class="big-number">{all.length}</div><small>in der Kartei</small></div>
        </div>
        <table class="simple" style={{ marginTop: '.8rem' }}>
          <thead><tr>{boxes.map((_, i) => <th key={i}>Fach {i + 1}</th>)}</tr></thead>
          <tbody><tr>{boxes.map((n, i) => <td key={i}>{n}</td>)}</tr></tbody>
        </table>
        {!due.length && nd && <p style={{ marginTop: '.6rem' }}>Nächste Wiederholung fällig: {fmtDate(nd)}</p>}
      </div>
      <button class="btn primary block" disabled={!due.length} onClick={() => setRun(due.slice(0, 30))}>Fällige wiederholen ({Math.min(due.length, 30)})</button>
      <button class="btn block" style={{ marginTop: '.6rem' }} disabled={!all.length} onClick={() => setRun(shuffle(all, rng(newSeed())).slice(0, 30))}>Alle aus der Kartei üben</button>
      {all.length > 0 && (
        <details style={{ marginTop: '1rem' }}>
          <summary>Aufgaben in der Kartei</summary>
          <ul>
            {all.map((id) => {
              const q = QUESTION_BY_ID.get(id)!;
              return <li key={id}><small>Fach {progress[id].box} · {TYPE_LABEL[q.type]}</small><br />{q.stem.slice(0, 110)}{q.stem.length > 110 ? '…' : ''}</li>;
            })}
          </ul>
        </details>
      )}
    </div>
  );
}
