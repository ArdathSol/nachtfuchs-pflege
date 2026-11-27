import { createContext } from 'preact';
import { useContext, useEffect, useState, useCallback } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { Repo } from '../storage/repo';
import { openBestKV } from '../storage/kv';
import type { ExamResult, PracticeLogEntry, ProgressMap, Settings } from '../domain/types';
import { DEFAULT_SETTINGS } from '../domain/types';
import { recordAnswer } from '../domain/srs';

interface Store {
  repo: Repo;
  settings: Settings;
  setSettings: (s: Settings) => Promise<void>;
  progress: ProgressMap;
  history: ExamResult[];
  /** Antworten in Fortschritt + Lernverlauf eintragen */
  record: (items: { id: string; correct: boolean }[], mode: PracticeLogEntry['mode']) => Promise<void>;
  reload: () => Promise<void>;
  online: boolean;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error('Store nicht bereit');
  return s;
};

export function StoreProvider({ children }: { children: ComponentChildren }) {
  const [repo, setRepo] = useState<Repo | null>(null);
  const [settings, setSettingsState] = useState<Settings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [history, setHistory] = useState<ExamResult[]>([]);
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);

  const load = useCallback(async (r: Repo) => {
    setSettingsState(await r.settings());
    setProgress(await r.progress());
    setHistory(await r.history());
  }, []);

  useEffect(() => {
    (async () => {
      const r = new Repo(await openBestKV());
      await load(r);
      setRepo(r);
    })();
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, [load]);

  useEffect(() => {
    document.documentElement.style.setProperty('--scale', String(settings.fontScale));
    document.body.classList.toggle('reduce-motion', settings.reduceMotion);
  }, [settings.fontScale, settings.reduceMotion]);

  if (!repo) return <div class="app"><main><p>Lade …</p></main></div>;

  const store: Store = {
    repo,
    settings,
    online,
    setSettings: async (s) => {
      setSettingsState(s);
      await repo.saveSettings(s);
    },
    progress,
    history,
    record: async (items, mode) => {
      const now = Date.now();
      let p = await repo.progress();
      for (const it of items) p = recordAnswer(p, it.id, it.correct, now);
      await repo.saveProgress(p);
      await repo.appendLog(items.map((it) => ({ at: now, mode, questionId: it.id, correct: it.correct })));
      setProgress(p);
    },
    reload: async () => load(repo),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
