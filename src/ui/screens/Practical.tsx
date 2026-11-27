import { useMemo, useState } from 'preact/hooks';
import { PRACTICALS } from '../../data';
import { pathShort, topicLabel } from '../../data/meta';
import { evaluatePractical } from '../../domain/practical';
import { hashString, rng, shuffle } from '../../domain/random';
import { useStore } from '../store';
import { SourceList } from '../components/QuestionView';
import { pct } from '../components/common';

export function PracticalList() {
  return (
    <div>
      <h1>Praktische Simulation</h1>
      <p class="muted">Stelle aus gemischten Schritten eine Handlungsfolge zusammen. Gefährliche Schritte oder fehlende Sicherheitsschritte werden als <strong>kritische Sicherheitsfehler</strong> markiert. Das ersetzt kein Üben am Menschen oder in der Praxisanleitung.</p>
      {PRACTICALS.map((p) => (
        <a class="tile" style={{ marginBottom: '.7rem' }} href={`#/praxis/${p.id}`} key={p.id}>
          <strong>{p.title}</strong>
          <span>{topicLabel(p.topic)} · {p.paths.map(pathShort).join(', ')} · {'●'.repeat(p.difficulty)}</span>
        </a>
      ))}
    </div>
  );
}

export function PracticalRun({ id }: { id: string }) {
  const { repo } = useStore();
  const s = PRACTICALS.find((p) => p.id === id);
  const [chosen, setChosen] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [notes, setNotes] = useState('');
  const pool = useMemo(() => (s ? shuffle(s.steps, rng(hashString(s.id + Date.now()))) : []), [id]);
  if (!s) return <p>Simulation nicht gefunden.</p>;

  const ev = done ? evaluatePractical(s, chosen) : null;
  const move = (i: number, d: -1 | 1) => {
    const c = chosen.slice();
    const t = i + d;
    if (t < 0 || t >= c.length) return;
    [c[i], c[t]] = [c[t], c[i]];
    setChosen(c);
  };
  const text = (sid: string) => s.steps.find((x) => x.id === sid)!.text;
  const finish = async () => {
    setDone(true);
    const e = evaluatePractical(s, chosen);
    await repo.appendLog([{ at: Date.now(), mode: 'practical', questionId: s.id, correct: e.passedSafety && e.completeness === 1 && e.orderQuality === 1 }]);
  };

  return (
    <div>
      <a href="#/praxis">← Alle Simulationen</a>
      <h1 style={{ marginTop: '.5rem' }}>{s.title}</h1>
      <div class="q-case"><strong>Situation: </strong>{s.situation}</div>
      <p class="q-stem">{s.task}</p>

      <div class="card">
        <h2>Deine Handlungsfolge</h2>
        {!chosen.length && <p class="muted">Noch leer – wähle unten Schritte aus.</p>}
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {chosen.map((sid, i) => (
            <li class="order-item" key={sid}>
              <span class="num">{i + 1}</span>
              <span class="txt">{text(sid)}</span>
              {!done && (
                <span class="moves">
                  <button class="btn small" aria-label="nach oben" disabled={i === 0} onClick={() => move(i, -1)}>▲</button>
                  <button class="btn small" aria-label="nach unten" disabled={i === chosen.length - 1} onClick={() => move(i, 1)}>▼</button>
                  <button class="btn small" aria-label="entfernen" onClick={() => setChosen(chosen.filter((x) => x !== sid))}>✕</button>
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {!done && (
        <div class="card">
          <h2>Mögliche Schritte</h2>
          <div class="options">
            {pool.filter((st) => !chosen.includes(st.id)).map((st) => (
              <button class="option" key={st.id} onClick={() => setChosen([...chosen, st.id])}>
                <span class="mark">+</span><span>{st.text}</span>
              </button>
            ))}
          </div>
          <button class="btn primary block" style={{ marginTop: '1rem' }} disabled={!chosen.length} onClick={finish}>Auswerten</button>
        </div>
      )}

      {ev && (
        <div class="card">
          <h2>Auswertung</h2>
          {ev.passedSafety ? (
            <div class="notice ok">Keine kritischen Sicherheitsfehler erkannt.</div>
          ) : (
            <div class="notice bad" role="alert">
              <strong>Kritische Sicherheitsfehler ({ev.criticalErrors.length})</strong> – in einer echten praktischen Prüfung kann so etwas allein zum Nichtbestehen führen.
              <ul>{ev.criticalErrors.map((c) => <li key={c.stepId}><strong>{c.kind === 'fehlt' ? 'Fehlt: ' : 'Gefährlich: '}</strong>{c.text} – {c.why}</li>)}</ul>
            </div>
          )}
          <p>Vollständigkeit der Pflichtschritte: <strong>{pct(ev.completeness)}</strong> · Reihenfolge der gewählten Pflichtschritte: <strong>{pct(ev.orderQuality)}</strong></p>
          {ev.missing.length > 0 && (<><h3>Fehlende Schritte</h3><ul>{ev.missing.map((m) => <li key={m.stepId}>{m.text} – <small>{m.why}</small></li>)}</ul></>)}
          {ev.wrongIncluded.length > 0 && (<><h3>Unpassende Schritte</h3><ul>{ev.wrongIncluded.map((m) => <li key={m.stepId}>{m.text} – <small>{m.why}</small></li>)}</ul></>)}
          <h3>Musterlösung</h3>
          <ol>{s.steps.filter((st) => st.required).map((st) => <li key={st.id}>{st.text}<br /><small>{st.why}</small></li>)}</ol>
          <h3>Reflexion (wie im Reflexionsgespräch)</h3>
          <ul>{s.reflection.map((r, i) => <li key={i}>{r}</li>)}</ul>
          <label class="field"><span>Deine Reflexion (wird nicht gespeichert)</span><textarea value={notes} onInput={(e) => setNotes((e.target as HTMLTextAreaElement).value)} /></label>
          <SourceList ids={s.sources} />
          <button class="btn block" onClick={() => { setChosen([]); setDone(false); setNotes(''); }}>Noch einmal</button>
        </div>
      )}
    </div>
  );
}
