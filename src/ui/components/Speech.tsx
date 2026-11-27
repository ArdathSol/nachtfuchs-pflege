import { useEffect, useRef, useState } from 'preact/hooks';
import { useStore } from '../store';

/* Web Speech API – in Chrome wird die Audioaufnahme zur Erkennung an Server des Browserherstellers übertragen. */
type Rec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

function getRecognition(): (new () => Rec) | null {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function SpeechButton({ onText }: { onText: (t: string) => void }) {
  const { settings } = useStore();
  const [active, setActive] = useState(false);
  const [err, setErr] = useState('');
  const rec = useRef<Rec | null>(null);
  const Ctor = typeof window !== 'undefined' ? getRecognition() : null;

  useEffect(() => () => rec.current?.stop(), []);

  if (!settings.speechInput) return null;
  if (!Ctor) return <p class="muted">Spracheingabe wird von diesem Browser nicht unterstützt.</p>;

  const toggle = () => {
    if (active) {
      rec.current?.stop();
      return;
    }
    const r = new Ctor();
    r.lang = 'de-DE';
    r.interimResults = false;
    r.continuous = true;
    r.onresult = (e) => {
      let t = '';
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) t += e.results[i][0].transcript;
      if (t) onText(t.trim());
    };
    r.onend = () => setActive(false);
    r.onerror = (e) => {
      setErr(e.error === 'network' ? 'Spracherkennung braucht eine Internetverbindung.' : `Spracheingabe nicht möglich (${e.error}).`);
      setActive(false);
    };
    setErr('');
    rec.current = r;
    r.start();
    setActive(true);
  };

  return (
    <div>
      <button type="button" class={`btn ${active ? 'primary' : ''}`} onClick={toggle} aria-pressed={active}>
        {active ? '■ Aufnahme beenden' : '🎙 Spracheingabe'}
      </button>
      {err && <p class="muted" role="status">{err}</p>}
    </div>
  );
}
