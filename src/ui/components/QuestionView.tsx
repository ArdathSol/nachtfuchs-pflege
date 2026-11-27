import { useMemo } from 'preact/hooks';
import type { Answer, Question } from '../../domain/types';
import { hashString, permutation } from '../../domain/random';
import { matchRightOptions, scoreAnswer } from '../../domain/scoring';
import { COMPETENCES, TYPE_LABEL, pathShort, topicLabel, VERIFICATION_LABEL } from '../../data/meta';
import { sourceById } from '../../data/sources';
import { SpeechButton } from './Speech';

interface Props {
  q: Question;
  answer: Answer;
  onChange?: (a: Answer) => void;
  /** Lösung anzeigen */
  reveal: boolean;
  seed: number;
  showMeta?: boolean;
  /** Erwartungshorizont bei Freitext/mündlich zur Selbstbewertung anzeigen */
  allowSelfRate?: boolean;
}

const LETTERS = 'ABCDEFGH';

export function QuestionMeta({ q }: { q: Question }) {
  return (
    <div class="q-meta">
      <span class="badge accent">{TYPE_LABEL[q.type]}</span>
      <span class="badge">{topicLabel(q.topic)}</span>
      <span class="badge" title="Schwierigkeit">{'●'.repeat(q.difficulty)}{'○'.repeat(3 - q.difficulty)}</span>
      {q.paths.map((p) => (
        <span class="badge" key={p}>{pathShort(p)}</span>
      ))}
      <span class="badge warn">Übung</span>
    </div>
  );
}

export function QuestionView({ q, answer, onChange, reveal, seed, showMeta = true, allowSelfRate = true }: Props) {
  const locked = reveal || !onChange;
  const set = (a: Answer) => !locked && onChange?.(a);
  const perm = useMemo(() => {
    const n = q.type === 'single' || q.type === 'multi' ? q.options.length : q.type === 'match' ? matchRightOptions(q).length : 0;
    return permutation(n, hashString(q.id) ^ seed);
  }, [q.id, seed]);

  return (
    <div>
      {showMeta && <QuestionMeta q={q} />}
      {q.case && (
        <div class="q-case">
          <strong>Fallsituation: </strong>
          {q.case}
        </div>
      )}
      <p class="q-stem" id={`stem-${q.id}`}>{q.stem}</p>

      {q.type === 'single' && answer.kind === 'single' && (
        <div class="options" role="radiogroup" aria-labelledby={`stem-${q.id}`}>
          {perm.map((oi, pos) => {
            const sel = answer.choice === oi;
            const cls = reveal ? (oi === q.correct ? 'is-correct' : sel ? 'is-wrong' : '') : '';
            return (
              <button type="button" key={oi} role="radio" aria-checked={sel} class={`option ${cls}`} disabled={locked} onClick={() => set({ kind: 'single', choice: oi })}>
                <span class="mark">{LETTERS[pos]}</span>
                <span>{q.options[oi]}{reveal && oi === q.correct && <span class="sr-only"> (richtige Antwort)</span>}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'multi' && answer.kind === 'multi' && (
        <>
          <p class="muted">Mehrere Antworten können richtig sein.</p>
          <div class="options" role="group" aria-labelledby={`stem-${q.id}`}>
            {perm.map((oi, pos) => {
              const sel = answer.choices.includes(oi);
              const isC = q.correct.includes(oi);
              const cls = reveal ? (isC ? 'is-correct' : sel ? 'is-wrong' : '') : '';
              return (
                <button
                  type="button"
                  key={oi}
                  role="checkbox"
                  aria-checked={sel}
                  class={`option multi ${cls}`}
                  disabled={locked}
                  onClick={() => set({ kind: 'multi', choices: sel ? answer.choices.filter((c) => c !== oi) : [...answer.choices, oi] })}
                >
                  <span class="mark">{sel ? '✓' : LETTERS[pos]}</span>
                  <span>{q.options[oi]}{reveal && isC && <span class="sr-only"> (richtig)</span>}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {q.type === 'match' && answer.kind === 'match' && (
        <div>
          {q.pairs.map((p, li) => {
            const rights = matchRightOptions(q);
            const val = answer.mapping[li];
            const ok = val === li;
            return (
              <div class="match-row" key={li} style={reveal ? { borderColor: ok ? 'var(--ok)' : 'var(--bad)' } : undefined}>
                <label for={`m-${q.id}-${li}`}><strong>{p.left}</strong></label>
                <select
                  id={`m-${q.id}-${li}`}
                  value={val === null ? '' : String(val)}
                  disabled={locked}
                  onChange={(e) => {
                    const v = (e.target as HTMLSelectElement).value;
                    const mapping = answer.mapping.slice();
                    mapping[li] = v === '' ? null : Number(v);
                    set({ kind: 'match', mapping });
                  }}
                >
                  <option value="">– bitte wählen –</option>
                  {perm.map((ri) => (
                    <option value={String(ri)} key={ri}>{rights[ri]}</option>
                  ))}
                </select>
                {reveal && !ok && <small>Richtig: {p.right}</small>}
              </div>
            );
          })}
        </div>
      )}

      {q.type === 'order' && answer.kind === 'order' && (
        <div>
          <p class="muted">Mit den Pfeilen sortieren. Oben steht der erste Schritt.</p>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {answer.order.map((itemIdx, pos) => {
              const move = (dir: -1 | 1) => {
                const o = answer.order.slice();
                const t = pos + dir;
                if (t < 0 || t >= o.length) return;
                [o[pos], o[t]] = [o[t], o[pos]];
                set({ kind: 'order', order: o, touched: true });
              };
              const cls = reveal ? (itemIdx === pos ? 'is-correct' : 'is-wrong') : '';
              return (
                <li class={`order-item ${cls}`} key={itemIdx}>
                  <span class="num" aria-hidden="true">{pos + 1}</span>
                  <span class="txt">{q.items[itemIdx]}</span>
                  {!locked && (
                    <span class="moves">
                      <button type="button" class="btn small" aria-label={`„${q.items[itemIdx]}“ nach oben`} disabled={pos === 0} onClick={() => move(-1)}>▲</button>
                      <button type="button" class="btn small" aria-label={`„${q.items[itemIdx]}“ nach unten`} disabled={pos === answer.order.length - 1} onClick={() => move(1)}>▼</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          {!locked && !answer.touched && (
            <button type="button" class="btn small ghost" style={{ marginTop: '.5rem' }} onClick={() => set({ ...answer, touched: true })}>
              Reihenfolge so übernehmen
            </button>
          )}
          {reveal && (
            <details style={{ marginTop: '.6rem' }} open>
              <summary>Richtige Reihenfolge</summary>
              <ol>{q.items.map((t, i) => <li key={i}>{t}</li>)}</ol>
            </details>
          )}
        </div>
      )}

      {q.type === 'numeric' && answer.kind === 'numeric' && (
        <div>
          <label class="field">
            <span>Ergebnis{q.unit ? ` (in ${q.unit})` : ''}</span>
            <input type="text" inputMode="decimal" autocomplete="off" value={answer.value} disabled={locked} onInput={(e) => set({ kind: 'numeric', value: (e.target as HTMLInputElement).value })} />
          </label>
          {reveal && <p><strong>Lösung:</strong> {String(q.answer).replace('.', ',')} {q.unit ?? ''}{q.tolerance > 0 ? ` (Toleranz ± ${String(q.tolerance).replace('.', ',')})` : ''}</p>}
        </div>
      )}

      {(q.type === 'freetext' || q.type === 'oral') && answer.kind === 'text' && (
        <div>
          {q.type === 'oral' && <p class="muted">Sprich die Antwort laut, als säßest du in der Prüfung. Stichworte oder Spracheingabe sind optional.</p>}
          <label class="field">
            <span>{q.type === 'oral' ? 'Notizen / Transkript (optional)' : 'Deine Antwort'}</span>
            <textarea value={answer.text} disabled={locked} onInput={(e) => set({ ...answer, text: (e.target as HTMLTextAreaElement).value })} />
          </label>
          {!locked && <SpeechButton onText={(t) => set({ ...answer, text: (answer.text ? answer.text + ' ' : '') + t })} />}
          {reveal && allowSelfRate && <SelfAssess q={q} answer={answer} onChange={onChange} />}
        </div>
      )}
    </div>
  );
}

/** Selbstbewertung anhand des transparenten Erwartungshorizonts – keine automatische Note. */
export function SelfAssess({ q, answer, onChange }: { q: Extract<Question, { type: 'freetext' | 'oral' }>; answer: Extract<Answer, { kind: 'text' }>; onChange?: (a: Answer) => void }) {
  const toggle = (i: number) => {
    if (!onChange) return;
    const has = answer.selfChecked.includes(i);
    onChange({ ...answer, selfChecked: has ? answer.selfChecked.filter((x) => x !== i) : [...answer.selfChecked, i] });
  };
  return (
    <div class="card" style={{ marginTop: '1rem' }}>
      <h3>Erwartungshorizont – Selbstbewertung</h3>
      <p class="muted">Hake ehrlich ab, welche Punkte deine Antwort enthält. Die App vergibt hier keine automatische Note.</p>
      <ul class="checklist">
        {q.expected.map((e, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" checked={answer.selfChecked.includes(i)} disabled={!onChange || answer.selfRated} onChange={() => toggle(i)} />
              <span>{e}</span>
            </label>
          </li>
        ))}
      </ul>
      {q.type === 'oral' && q.followUps && (
        <details>
          <summary>Mögliche Nachfragen der Prüfenden</summary>
          <ul>{q.followUps.map((f, i) => <li key={i}>{f}</li>)}</ul>
        </details>
      )}
      {q.type === 'freetext' && q.modelAnswer && (
        <details>
          <summary>Beispielantwort</summary>
          <p>{q.modelAnswer}</p>
        </details>
      )}
      {onChange && !answer.selfRated && (
        <button type="button" class="btn primary" onClick={() => onChange({ ...answer, selfRated: true })}>
          Selbstbewertung speichern ({answer.selfChecked.length}/{q.expected.length})
        </button>
      )}
      {answer.selfRated && <p class="badge ok">Selbstbewertung: {answer.selfChecked.length} von {q.expected.length} Punkten</p>}
    </div>
  );
}

export function Feedback({ q, answer }: { q: Question; answer: Answer }) {
  const r = scoreAnswer(q, answer);
  const cls = !r.auto ? '' : r.correct ? 'ok' : r.score > 0 ? 'partial' : 'bad';
  const status = !r.auto
    ? r.pending
      ? 'Selbstbewertung offen'
      : `Selbstbewertung: ${Math.round(r.score * 100)} %`
    : !r.answered
      ? 'Nicht beantwortet'
      : r.correct
        ? 'Richtig'
        : r.score > 0
          ? `Teilweise richtig (${Math.round(r.score * 100)} %)`
          : 'Falsch';
  return (
    <div class={`feedback ${cls}`} role="status">
      <p><strong>{status}</strong></p>
      <p>{q.explanation}</p>
      <SourceList ids={q.sources} />
      <p class="muted" style={{ fontSize: '.85em', margin: '.4rem 0 0' }}>
        {COMPETENCES[q.competence]} · Stand {q.date} · {VERIFICATION_LABEL[q.verification]}
      </p>
    </div>
  );
}

export function SourceList({ ids }: { ids: string[] }) {
  return (
    <ul class="sources-list">
      {ids.map((id) => {
        const s = sourceById(id);
        if (!s) return <li key={id}>{id}</li>;
        return (
          <li key={id}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
            ) : (
              s.title
            )}
            {s.edition ? ` (${s.edition})` : ''}
          </li>
        );
      })}
    </ul>
  );
}
