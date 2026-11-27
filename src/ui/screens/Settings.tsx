import { useState } from 'preact/hooks';
import { useStore } from '../store';
import { Modal } from '../components/common';
import type { Settings as S } from '../../domain/types';

export function Settings() {
  const { settings, setSettings, repo, reload, online } = useStore();
  const [msg, setMsg] = useState<{ kind: 'ok' | 'bad'; text: string } | null>(null);
  const [wipe, setWipe] = useState(false);
  const set = (patch: Partial<S>) => setSettings({ ...settings, ...patch });

  const doExport = async () => {
    const data = await repo.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `nachtfuchs-sicherung-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMsg({ kind: 'ok', text: 'Sicherung wurde als Datei heruntergeladen.' });
  };
  const doImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const r = await repo.importAll(data);
      if (r.ok) {
        await reload();
        setMsg({ kind: 'ok', text: 'Sicherung eingespielt. Bisherige Daten wurden ersetzt.' });
      } else setMsg({ kind: 'bad', text: r.error });
    } catch {
      setMsg({ kind: 'bad', text: 'Die Datei konnte nicht gelesen werden (kein gültiges JSON).' });
    }
  };

  return (
    <div>
      <h1>Einstellungen & Daten</h1>
      {msg && <div class={`notice ${msg.kind}`} role="status">{msg.text}</div>}
      <div class="card">
        <h2>Darstellung</h2>
        <label class="switch"><span>Fuchs-Maskottchen anzeigen</span><input type="checkbox" checked={settings.mascot} onChange={() => set({ mascot: !settings.mascot })} /></label>
        <label class="switch"><span>Animationen reduzieren</span><input type="checkbox" checked={settings.reduceMotion} onChange={() => set({ reduceMotion: !settings.reduceMotion })} /></label>
        <label class="field">
          <span>Schriftgröße: {Math.round(settings.fontScale * 100)} %</span>
          <input type="range" min={0.9} max={1.4} step={0.05} value={settings.fontScale} onInput={(e) => set({ fontScale: Number((e.target as HTMLInputElement).value) })} style={{ width: '100%', minHeight: '44px' }} />
        </label>
      </div>
      <div class="card">
        <h2>Lernen</h2>
        <label class="field">
          <span>Persönliche Zielmarke: {settings.personalGoal} %</span>
          <input type="range" min={50} max={100} step={5} value={settings.personalGoal} onInput={(e) => set({ personalGoal: Number((e.target as HTMLInputElement).value) })} style={{ width: '100%', minHeight: '44px' }} />
          <small>Nur deine eigene Orientierung – keine amtliche Bestehensgrenze.</small>
        </label>
        <label class="switch"><span>Spracheingabe bei Freitext/mündlich anbieten</span><input type="checkbox" checked={settings.speechInput} onChange={() => set({ speechInput: !settings.speechInput })} /></label>
        <p class="muted" style={{ fontSize: '.9em' }}>Die Spracheingabe nutzt die Spracherkennung des Browsers. In Chrome wird die Aufnahme dafür an Server des Browserherstellers übertragen und braucht Internet. Sprich deshalb nie über echte Personen.</p>
      </div>
      <div class="card">
        <h2>Sicherung</h2>
        <p>Dein Fortschritt liegt nur auf diesem Gerät ({repo.storageKind === 'indexeddb' ? 'IndexedDB' : repo.storageKind === 'localstorage' ? 'lokaler Speicher' : 'nur im Arbeitsspeicher – geht beim Schließen verloren'}). Für einen Gerätewechsel: exportieren und auf dem neuen Gerät importieren.</p>
        <div class="bottom-actions">
          <button class="btn" onClick={doExport}>Exportieren</button>
          <label class="btn">
            Importieren
            <input type="file" accept="application/json,.json" class="sr-only" onChange={(e) => doImport((e.target as HTMLInputElement).files?.[0])} />
          </label>
        </div>
        <button class="btn danger block" style={{ marginTop: '.8rem' }} onClick={() => setWipe(true)}>Alle Daten löschen</button>
      </div>
      <div class="card">
        <h2>Über</h2>
        <p>Nachtfuchs 1.0 · offline nutzbar · keine Anmeldung, keine Werbung, keine Datenübertragung (außer optionaler Spracheingabe).</p>
        <p>Status: {online ? 'online' : 'offline'}</p>
        <a class="btn block" href="#/quellen">Alle Quellen anzeigen</a>
      </div>
      {wipe && (
        <Modal title="Alle Daten löschen?" onClose={() => setWipe(false)}>
          <p>Fortschritt, Fehlerkartei, Prüfungsverlauf und Einstellungen werden auf diesem Gerät gelöscht. Das kann nicht rückgängig gemacht werden.</p>
          <div class="bottom-actions">
            <button class="btn" onClick={() => setWipe(false)}>Abbrechen</button>
            <button class="btn danger" onClick={async () => { await repo.wipe(); await reload(); setWipe(false); setMsg({ kind: 'ok', text: 'Alle Daten gelöscht.' }); }}>Löschen</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
