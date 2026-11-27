import { useEffect, useState } from 'preact/hooks';
import { useStore } from '../store';
import { QUESTIONS, QUESTION_BY_ID } from '../../data';
import { TOPICS } from '../../data/meta';
import { Bars, TrendLine, fmtDate, pct } from '../components/common';
import type { PracticeLogEntry } from '../../domain/types';
import { inReview } from '../../domain/srs';

export function Stats() {
  const { progress, history, settings, repo } = useStore();
  const [log, setLog] = useState<PracticeLogEntry[]>([]);
  useEffect(() => {
    repo.log().then(setLog);
  }, []);

  const rows = TOPICS.map((t) => {
    const ids = QUESTIONS.filter((q) => q.topic === t.id).map((q) => q.id);
    let n = 0;
    let c = 0;
    let seen = 0;
    for (const id of ids) {
      const p = progress[id];
      if (!p) continue;
      seen++;
      n += p.correct + p.wrong;
      c += p.correct;
    }
    return { topic: t.id, n: seen, score: n ? c / n : 0, total: ids.length, has: n > 0 };
  });
  const withData = rows.filter((r) => r.has).sort((a, b) => a.score - b.score);
  const untouched = rows.filter((r) => !r.has && r.total > 0);
  const days = new Set(log.map((l) => new Date(l.at).toDateString()));
  const last7 = log.filter((l) => l.at > Date.now() - 7 * 86_400_000);
  const totalAnswers = Object.values(progress).reduce((a, p) => a + p.correct + p.wrong, 0);
  const totalCorrect = Object.values(progress).reduce((a, p) => a + p.correct, 0);
  const mastered = Object.values(progress).filter((p) => p.mastered).length;

  return (
    <div>
      <h1>Auswertung</h1>
      <div class="grid2">
        <div class="card tight"><div class="big-number">{Object.keys(progress).filter((id) => QUESTION_BY_ID.has(id)).length}</div><small>von {QUESTIONS.length} Aufgaben bearbeitet</small></div>
        <div class="card tight"><div class="big-number">{totalAnswers ? pct(totalCorrect / totalAnswers) : '–'}</div><small>Trefferquote über {totalAnswers} Antworten</small></div>
        <div class="card tight"><div class="big-number">{inReview(progress).length}</div><small>in der Fehlerkartei · {mastered} gemeistert</small></div>
        <div class="card tight"><div class="big-number">{days.size}</div><small>Lerntage · {last7.length} Antworten in 7 Tagen</small></div>
      </div>

      <div class="card">
        <h2>Themen (schwächste zuerst)</h2>
        <Bars rows={withData} goal={settings.personalGoal} />
        {untouched.length > 0 && <p class="muted" style={{ marginTop: '.6rem' }}>Noch nicht geübt: {untouched.map((r) => TOPICS.find((t) => t.id === r.topic)!.label).join(', ')}</p>}
      </div>

      <div class="card">
        <h2>Prüfungsverlauf</h2>
        <TrendLine values={history.slice(-12).map((h) => Math.round(h.autoPercent * 100))} goal={settings.personalGoal} />
        {history.length > 0 ? (
          <table class="simple" style={{ marginTop: '.6rem' }}>
            <thead><tr><th>Datum</th><th>Art</th><th>Ergebnis</th></tr></thead>
            <tbody>
              {history.slice().reverse().map((h) => (
                <tr key={h.sessionId}>
                  <td><a href={`#/ergebnis/${h.sessionId}`}>{fmtDate(h.submittedAt)}</a></td>
                  <td>{h.label}{h.autoSubmitted ? ' (Zeit abgelaufen)' : ''}</td>
                  <td>{pct(h.autoPercent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p class="muted">Noch keine Prüfung abgegeben.</p>}
      </div>
    </div>
  );
}
