import { useEffect, useState } from 'preact/hooks';
import { QUESTIONS } from '../../data';
import type { Answer, OralQuestion } from '../../domain/types';
import { emptyAnswer } from '../../domain/scoring';
import { formatMs } from '../../domain/exam';
import { newSeed, rng, shuffle } from '../../domain/random';
import { QuestionView, SourceList } from '../components/QuestionView';
import { useStore } from '../store';
import { topicLabel } from '../../data/meta';

const ORALS = QUESTIONS.filter((q): q is OralQuestion => q.type === 'oral');

export function Oral() {
  const { repo } = useStore();
  const [q, setQ] = useState<OralQuestion | null>(null);
  const [phase, setPhase] = useState<'prep' | 'speak' | 'rate'>('prep');
  const [t0, setT0] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [a, setA] = useState<Answer | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);

  const start = (next: OralQuestion) => {
    setQ(next);
    setPhase('prep');
    setT0(Date.now());
    setA(emptyAnswer(next));
  };

  if (!q || !a) {
    return (
      <div>
        <h1>Mündlich üben</h1>
        <p class="muted">Ablauf: kurze Vorbereitungszeit, dann laut antworten (am besten mit Stoppuhr), danach ehrliche Selbstbewertung am Erwartungshorizont. Zur Orientierung: Altenpflegehilfe BB je Prüfungsbereich ca. 10 Min. (§ 13 AltPflHilfeAPrV); Pflegefachassistenz 20–30 Min. zu einer komplexen Fallsituation (§ 34 PflFAssAPrV-Entwurf).</p>
        <button class="btn primary block" disabled={!ORALS.length} onClick={() => start(shuffle(ORALS, rng(newSeed()))[0])}>Zufällige Prüfungsfrage</button>
        <h2 style={{ marginTop: '1.2rem' }}>Alle mündlichen Aufgaben ({ORALS.length})</h2>
        {ORALS.map((o) => (
          <button class="option" style={{ marginBottom: '.5rem' }} key={o.id} onClick={() => start(o)}>
            <span class="mark">🎙</span><span><small>{topicLabel(o.topic)}</small><br />{o.stem.slice(0, 120)}{o.stem.length > 120 ? '…' : ''}</span>
          </button>
        ))}
      </div>
    );
  }

  const prepMs = (q.prepMinutes ?? 5) * 60_000;
  const elapsed = now - t0;
  return (
    <div>
      <button class="btn small ghost" onClick={() => setQ(null)}>← Übersicht</button>
      <div class="card" style={{ marginTop: '.6rem' }}>
        {phase === 'prep' && (
          <div class="row spread" style={{ marginBottom: '.6rem' }}>
            <span class="timer">{elapsed < prepMs ? formatMs(prepMs - elapsed) : '00:00'}</span>
            <span class="muted">Vorbereitung</span>
          </div>
        )}
        {phase === 'speak' && (
          <div class="row spread" style={{ marginBottom: '.6rem' }}>
            <span class="timer">{formatMs(elapsed)}</span>
            <span class="muted">Sprechzeit läuft</span>
          </div>
        )}
        <QuestionView q={q} answer={a} seed={1} reveal={phase === 'rate'} onChange={async (na) => {
          setA(na);
          if (phase === 'rate' && na.kind === 'text' && na.selfRated) {
            await repo.addSelfRating({ at: Date.now(), questionId: q.id, checked: na.selfChecked, total: q.expected.length });
            await repo.appendLog([{ at: Date.now(), mode: 'oral', questionId: q.id, correct: na.selfChecked.length === q.expected.length }]);
          }
        }} />
        {phase === 'rate' && <SourceList ids={q.sources} />}
      </div>
      {phase === 'prep' && <button class="btn primary block" onClick={() => { setPhase('speak'); setT0(Date.now()); }}>Ich bin bereit – Sprechzeit starten</button>}
      {phase === 'speak' && <button class="btn primary block" onClick={() => setPhase('rate')}>Fertig – Erwartungshorizont zeigen</button>}
      {phase === 'rate' && <button class="btn block" onClick={() => start(shuffle(ORALS.filter((o) => o.id !== q.id), rng(newSeed()))[0] ?? q)}>Nächste Frage</button>}
    </div>
  );
}
