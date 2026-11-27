import { useEffect, useState } from 'preact/hooks';
import { StoreProvider, useStore } from './store';
import { useRoute } from './router';
import { Home } from './screens/Home';
import { ExamResultScreen, ExamRunning, ExamSetup } from './screens/Exam';
import { Learn, Review } from './screens/Practice';
import { PracticalList, PracticalRun } from './screens/Practical';
import { Oral } from './screens/Oral';
import { Stats } from './screens/Stats';
import { Info, Sources } from './screens/Info';
import { Settings } from './screens/Settings';
import { Modal } from './components/common';
import { FoxIcon } from './components/Fox';
import { QUESTIONS } from '../data';
import { isExpired } from '../domain/exam';
import { finalizeExam } from './examFlow';

const NAV = [
  { href: '/', label: 'Start', icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
  { href: '/lernen', label: 'Üben', icon: 'M4 5h11a3 3 0 0 1 3 3v12H7a3 3 0 0 1-3-3zM18 8h2v12' },
  { href: '/pruefung', label: 'Prüfung', icon: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { href: '/kartei', label: 'Kartei', icon: 'M4 6h16v12H4zM8 6V4h8v2M8 11h8M8 14h5' },
  { href: '/mehr', label: 'Mehr', icon: 'M5 12h.01M12 12h.01M19 12h.01' },
];

function More() {
  return (
    <div>
      <h1>Mehr</h1>
      <div class="grid2">
        <a class="tile" href="#/praxis"><strong>Praktische Simulation</strong><span>Handlungsschritte & Sicherheitsfehler</span></a>
        <a class="tile" href="#/muendlich"><strong>Mündlich üben</strong><span>Vorbereitung, Sprechzeit, Selbstbewertung</span></a>
        <a class="tile" href="#/statistik"><strong>Auswertung</strong><span>Themen, Verlauf, Lerntage</span></a>
        <a class="tile" href="#/info"><strong>Prüfungswege</strong><span>Rechtslage alt/neu, Fristen</span></a>
        <a class="tile" href="#/quellen"><strong>Quellen</strong><span>Gesetze, RKI, ERC, DNQP, BIBB</span></a>
        <a class="tile" href="#/einstellungen"><strong>Einstellungen</strong><span>Export/Import, Darstellung</span></a>
      </div>
    </div>
  );
}

function Shell() {
  const route = useRoute();
  const { settings, setSettings, repo, record, online, reload } = useStore();
  const [autoNotice, setAutoNotice] = useState<string | null>(null);

  // Wiederaufnahme: abgelaufene Prüfung nach Neustart automatisch abgeben
  useEffect(() => {
    (async () => {
      const s = await repo.activeExam();
      if (s && !s.submittedAt && isExpired(s, Date.now()) && !route.startsWith('/pruefung/laufend')) {
        const { result } = await finalizeExam(repo, s, QUESTIONS, true, record);
        await reload();
        setAutoNotice(result.sessionId);
      }
    })();
  }, []);

  const [path, query] = route.split('?');
  const parts = path.split('/').filter(Boolean);
  let screen;
  switch (parts[0]) {
    case undefined: screen = <Home />; break;
    case 'lernen': screen = <Learn />; break;
    case 'kartei': screen = <Review />; break;
    case 'pruefung': screen = parts[1] === 'laufend' ? <ExamRunning /> : <ExamSetup />; break;
    case 'ergebnis': screen = <ExamResultScreen id={parts[1] ?? ''} auto={(query ?? '').includes('auto=1')} />; break;
    case 'praxis': screen = parts[1] ? <PracticalRun id={parts[1]} /> : <PracticalList />; break;
    case 'muendlich': screen = <Oral />; break;
    case 'statistik': screen = <Stats />; break;
    case 'info': screen = <Info />; break;
    case 'quellen': screen = <Sources />; break;
    case 'einstellungen': screen = <Settings />; break;
    case 'mehr': screen = <More />; break;
    default: screen = <p>Seite nicht gefunden. <a href="#/">Zur Startseite</a></p>;
  }
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href) || (href === '/mehr' && /^\/(praxis|muendlich|statistik|info|quellen|einstellungen)/.test(path)));

  return (
    <div class="app">
      <header class="topbar">
        {settings.mascot && <FoxIcon size={32} />}
        <span class="title">Nachtfuchs</span>
        {!online && <span class="offline-badge" role="status">offline</span>}
        <span class="badge warn">Übung</span>
      </header>
      <main id="main">
        {autoNotice && (
          <div class="notice warn" role="alert">
            Eine Prüfung ist während deiner Abwesenheit abgelaufen und wurde automatisch abgegeben. <a href={`#/ergebnis/${autoNotice}?auto=1`} onClick={() => setAutoNotice(null)}>Ergebnis ansehen</a>
          </div>
        )}
        {screen}
      </main>
      <nav class="nav" aria-label="Hauptnavigation">
        {NAV.map((n) => (
          <a key={n.href} href={`#${n.href}`} aria-current={active(n.href) ? 'page' : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={n.icon} /></svg>
            {n.label}
          </a>
        ))}
      </nav>
      {!settings.disclaimerAccepted && (
        <Modal title="Willkommen beim Nachtfuchs" onClose={() => setSettings({ ...settings, disclaimerAccepted: true })}>
          <ul>
            <li>Alle Aufgaben sind <strong>Übungen</strong>, keine echten Prüfungsfragen. Die Inhalte des Eignungstests sind unbekannt.</li>
            <li>Gib <strong>keine echten Namen oder Daten</strong> von Bewohner:innen, Patient:innen oder Kolleg:innen ein.</li>
            <li>Die App ersetzt weder Unterricht noch Praxisanleitung. Ärztliche Anordnungen, Hausstandards und die Pflegefachperson haben Vorrang.</li>
            <li>Alles bleibt auf diesem Gerät. Keine Anmeldung, keine Werbung.</li>
          </ul>
          <button class="btn primary block" onClick={() => setSettings({ ...settings, disclaimerAccepted: true })}>Verstanden</button>
        </Modal>
      )}
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
