import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { topicLabel } from '../../data/meta';

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ComponentChildren }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button, [href], input, select, textarea')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, []);
  return (
    <div class="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="modal" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function Bars({ rows, goal }: { rows: { topic: string; n: number; score: number }[]; goal: number }) {
  if (!rows.length) return <p class="muted">Noch keine Daten.</p>;
  return (
    <div class="bars">
      {rows.map((r) => {
        const pct = Math.round(r.score * 100);
        const cls = pct >= goal ? 'good' : pct < 50 ? 'weak' : '';
        return (
          <div class="bar-row" key={r.topic}>
            <span>{topicLabel(r.topic)} <small>({r.n})</small></span>
            <strong style={{ textAlign: 'right' }}>{pct} %</strong>
            <div class="track" role="img" aria-label={`${topicLabel(r.topic)}: ${pct} Prozent`}>
              <div class={`fill ${cls}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Einfache Verlaufskurve als SVG. */
export function TrendLine({ values, goal }: { values: number[]; goal: number }) {
  if (values.length < 2) return <p class="muted">Ab zwei abgegebenen Prüfungen wird hier ein Verlauf angezeigt.</p>;
  const w = 320;
  const h = 120;
  const pad = 10;
  const x = (i: number) => pad + (i * (w - 2 * pad)) / (values.length - 1);
  const y = (v: number) => h - pad - (v / 100) * (h - 2 * pad);
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label={`Verlauf der letzten ${values.length} Prüfungen: ${values.map((v) => v + ' %').join(', ')}`}>
      <line x1={pad} x2={w - pad} y1={y(goal)} y2={y(goal)} stroke="#6b5413" stroke-dasharray="4 4" />
      <path d={d} fill="none" stroke="#f5a04a" stroke-width="3" stroke-linejoin="round" />
      {values.map((v, i) => <circle cx={x(i)} cy={y(v)} r="4" fill="#f5a04a" key={i} />)}
    </svg>
  );
}

export const fmtDate = (t: number) =>
  new Date(t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export const pct = (v: number) => `${Math.round(v * 100)} %`;
