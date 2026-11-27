import { evaluateSession, submitSession } from '../domain/exam';
import type { ExamResult, ExamSession, Question } from '../domain/types';
import type { Repo } from '../storage/repo';

/**
 * Gibt eine Prüfung ab, wertet sie aus, speichert das Ergebnis in den Verlauf,
 * trägt automatisch bewertete Antworten in den Lernfortschritt ein
 * (falsch/unbeantwortet → Fehlerkartei) und entfernt die laufende Sitzung.
 */
export async function finalizeExam(
  repo: Repo,
  session: ExamSession,
  pool: Question[],
  auto: boolean,
  record: (items: { id: string; correct: boolean }[], mode: 'exam') => Promise<void>,
  now = Date.now(),
): Promise<{ session: ExamSession; result: ExamResult }> {
  const submitted = submitSession(session, now, auto);
  const result = evaluateSession(submitted, pool);
  await repo.saveActiveExam(submitted); // Antworten für Ergebnisansicht behalten
  await repo.addHistory(result);
  await record(result.outcomes.filter((o) => o.auto).map((o) => ({ id: o.id, correct: o.correct })), 'exam');
  return { session: submitted, result };
}
