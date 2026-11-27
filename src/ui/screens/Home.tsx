import { useEffect, useState } from 'preact/hooks';
import { useStore } from '../store';
import { Fox } from '../components/Fox';
import { dueForReview, inReview } from '../../domain/srs';
import { QUESTIONS, PRACTICALS } from '../../data';
import type { ExamSession } from '../../domain/types';
import { formatMs, isExpired, remainingMs } from '../../domain/exam';

const TIPS = [
  'Kurze Einheiten nach dem Nachtdienst bringen mehr als eine lange Sitzung im Halbschlaf.',
  'Falsch beantwortete Fragen landen automatisch in der Fehlerkartei – arbeite sie regelmäßig ab.',
  'In der mündlichen Prüfung zählt, dass du deine Zuständigkeit kennst und begründest, wann du die Fachkraft informierst.',
  'Deine Berufserfahrung ist ein Schatz: Verknüpfe jede Frage mit einer echten Situation aus deinem Alltag – ohne echte Namen.',
  'Bei Unsicherheit in der Prüfung: Sicherheit der pflegebedürftigen Person zuerst, dann informieren, dann dokumentieren.',
];

export function Home() {
  const { repo, progress, history } = useStore();
  const [active, setActive] = useState<ExamSession | null>(null);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    repo.activeExam().then((s) => setActive(s && !s.submittedAt ? s : null));
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const due = dueForReview(progress, now).filter((id) => QUESTIONS.some((q) => q.id === id)).length;
  const inKartei = inReview(progress).length;
  const seen = Object.values(progress).filter((p) => p.seen > 0).length;
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const rem = active ? remainingMs(active, now) : null;

  return (
    <div>
      <h1>Nachtfuchs – Prüfungstrainer Pflege</h1>
      <Fox text={tip} />

      {active && (
        <div class="notice warn" role="status">
          <p><strong>Laufende Prüfung:</strong> {active.config.label ?? 'Prüfung'} – {active.questionIds.length} Aufgaben.
            {rem !== null && (isExpired(active, now) ? ' Die Zeit ist abgelaufen; sie wird beim Öffnen automatisch abgegeben.' : ` Restzeit ${formatMs(rem)}.`)}
          </p>
          <a class="btn primary" href="#/pruefung/laufend">Prüfung fortsetzen</a>
        </div>
      )}

      <div class="grid2" style={{ marginBottom: '1rem' }}>
        <a class="tile" href="#/pruefung"><strong>Prüfung simulieren</strong><span>15 / 30 / 60 Min. oder frei, ohne Lösungen bis zur Abgabe</span></a>
        <a class="tile" href="#/lernen"><strong>Üben</strong><span>Mit sofortiger Rückmeldung und Begründung</span></a>
        <a class="tile" href="#/kartei"><strong>Fehlerkartei</strong><span>{due} fällig · {inKartei} insgesamt</span></a>
        <a class="tile" href="#/praxis"><strong>Praktische Simulation</strong><span>{PRACTICALS.length} Fälle mit Handlungsschritten</span></a>
        <a class="tile" href="#/muendlich"><strong>Mündlich üben</strong><span>Erwartungshorizont & Selbstbewertung</span></a>
        <a class="tile" href="#/statistik"><strong>Auswertung</strong><span>{seen} von {QUESTIONS.length} Aufgaben bearbeitet · {history.length} Prüfungen</span></a>
      </div>

      <div class="card">
        <h2>Deine Prüfungswege</h2>
        <p>Die App trennt drei Wege: <strong>Eignungstest</strong> der Pflegeschule (Inhalte unbekannt – nur Übung), <strong>Nichtschülerprüfung Altenpflegehilfe</strong> nach bisherigem Brandenburger Landesrecht und die neue <strong>Pflegefachassistenz</strong> nach Bundesrecht ab 2027.</p>
        <a class="btn" href="#/info">Rechtslage, Fristen & offene Fragen</a>
      </div>

      <div class="notice">
        <p><strong>Wichtig:</strong> Alle Aufgaben sind eigenständig erstellte Übungen – keine echten Prüfungsfragen. Es gibt keine amtliche Bestehensgrenze in Prozent; die Prüfungsteile werden mit Noten bewertet. Gib nie echte Namen oder Daten von Bewohner:innen ein.</p>
      </div>
    </div>
  );
}
