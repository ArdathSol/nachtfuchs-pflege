/**
 * Validiert den Fragenpool: Schema, eindeutige IDs, bekannte Quellen,
 * nahezu identische Fragestellungen. Gibt eine Statistik aus.
 * Aufruf: npm run validate   (bricht bei Fehlern mit Exit-Code 1 ab)
 */
import { readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validatePool } from '../src/domain/schema';
import { SOURCE_IDS } from '../src/data/sources';
import { PRACTICALS } from '../src/data/practical';
import type { Question } from '../src/domain/types';

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, '../src/data/questions');

export async function loadQuestions(): Promise<Question[]> {
  const files = readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'builder.ts').sort();
  const all: Question[] = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(join(dir, f)).href);
    all.push(...(mod.default as Question[]));
  }
  return all;
}

async function main() {
  const qs = await loadQuestions();
  const rep = validatePool(qs, PRACTICALS, SOURCE_IDS);
  const count = (key: (q: Question) => string) => qs.reduce<Record<string, number>>((m, q) => ((m[key(q)] = (m[key(q)] ?? 0) + 1), m), {});
  console.log(`Fragen gesamt: ${qs.length}  |  Praxis-Simulationen: ${PRACTICALS.length}`);
  console.log('Nach Typ:', count((q) => q.type));
  console.log('Nach Thema:', count((q) => q.topic));
  console.log('Nach Prüfungsweg:', qs.reduce<Record<string, number>>((m, q) => (q.paths.forEach((p) => (m[p] = (m[p] ?? 0) + 1)), m), {}));
  console.log('Nach Verifikation:', count((q) => q.verification));
  console.log('Fallaufgaben (mit Fallbeschreibung):', qs.filter((q) => q.case).length);
  if (rep.warnings.length) console.log(`\nHinweise (${rep.warnings.length}):\n  ` + rep.warnings.join('\n  '));
  if (rep.errors.length) {
    console.error(`\nFEHLER (${rep.errors.length}):\n  ` + rep.errors.join('\n  '));
    process.exit(1);
  }
  console.log('\nValidierung ohne Fehler.');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
