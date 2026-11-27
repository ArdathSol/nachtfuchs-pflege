import { SourceList } from '../components/QuestionView';
import { SOURCES } from '../../data/sources';
import { QUESTIONS, PRACTICALS } from '../../data';
import { VERIFICATION_LABEL } from '../../data/meta';

export function Info() {
  return (
    <div>
      <h1>Prüfungswege, Rechtslage & Fristen</h1>
      <p class="muted">Stand der Recherche: 26.11.2026. Keine Rechtsberatung. Verbindlich sind nur die zuständige Behörde (LAVG Brandenburg) und deine Pflegeschule.</p>

      <div class="notice warn" role="note">
        <h2>Bitte unbedingt klären</h2>
        <ol>
          <li><strong>Schulabschluss:</strong> Für die Nichtschülerprüfung Altenpflegehilfe nennt das LAVG als Voraussetzung die <em>Berufsbildungsreife oder einen gleichgestellten Abschluss</em> (§ 4 BbgAltPflHG: „grundsätzlich“). Ohne regulären Abschluss solltest du vor Kursbeginn schriftlich klären, ob eine Ausnahme möglich ist. Bei der neuen Pflegefachassistenz erlaubt § 10 PflFAssG den Zugang auch über eine <em>positive, sachlich begründete Prognose der Pflegeschule</em>.</li>
          <li><strong>Übergang alt → neu:</strong> Nach § 52 PflFAssG können landesrechtliche Helferausbildungen, die bis 31.12.2026 begonnen wurden, bis 31.12.2029 abgeschlossen werden. Ein Neubeginn in 2027 ist nur möglich, wenn das Land das regelt (§ 52 Abs. 2, Abschluss bis 31.12.2030). Brandenburg hat sich dazu eine Verordnungsermächtigung gegeben (GVBl. I Nr. 26/2026); ob eine Verordnung erlassen ist und ob das auch für die Nichtschülerprüfung ab 01.04.2027 gilt, konnte ich nicht feststellen.</li>
          <li><strong>Fristen:</strong> Laut Schulmail Kursbeginn 01.04.2027 und Unterlagenfrist 30.04.2027 – also nach Kursbeginn. Das LAVG nennt für Zulassungsanträge die Stichtage 30.06. bzw. 31.12. Vermutlich ist die Schulfrist eine interne Frist; bitte nachfragen.</li>
        </ol>
      </div>

      <div class="card legal-old">
        <h2>1 · Eignungstest der Pflegeschule (Bernau/Lobetal)</h2>
        <p>Die LAVG-Schulübersicht führt das Diakonische Bildungszentrum Lobetal (Zepernicker Chaussee 9, 16321 Bernau) u. a. mit Altenpflegehilfe und Nichtschülerprüfung. <strong>Die Inhalte des Eignungstests sind nicht veröffentlicht.</strong> Die App übt daher allgemein: Deutsch, Textverständnis, Grundrechnen, Logik, schriftlicher Ausdruck und berufliche Situationen. Alle Aufgaben sind als Übung gekennzeichnet.</p>
        <SourceList ids={['lavg-schulen', 'eignung-eigen']} />
      </div>

      <div class="card legal-old">
        <h2>2 · Nichtschülerprüfung Altenpflegehilfe Brandenburg <span class="badge">bisheriges Landesrecht</span></h2>
        <h3>Voraussetzungen (LAVG-Hinweise, § 16 AltPflHilfeAPrV)</h3>
        <ul>
          <li>Berufsbildungsreife oder gleichgestellter Abschluss</li>
          <li>mindestens 2 Jahre praktische Tätigkeit in der Altenpflege innerhalb der letzten 4 Jahre (Bescheinigung der Einrichtung)</li>
          <li>ärztliche Bescheinigung der gesundheitlichen Eignung, nicht älter als 3 Monate</li>
          <li>Zertifikat über die Vorbereitung an einer staatlich anerkannten Pflegeschule in Brandenburg: bis zu 350 Unterrichtsstunden und mindestens 4 Wochen praktische Ausbildung</li>
          <li>Wohnsitz in Brandenburg bei Anmeldung; kein gleichzeitiger Schulbesuch</li>
        </ul>
        <h3>Prüfungsteile</h3>
        <table class="simple">
          <tbody>
            <tr><th>Schriftlich (§ 12a)</th><td>2 Aufsichtsarbeiten à 60 Min. (Schule kann stattdessen eine Hausarbeit von ca. 10–15 Seiten festlegen); Lernfelder 1.1, 1.2, 1.3, 1.5 und Lernbereich 2</td></tr>
            <tr><th>Mündlich (§ 13)</th><td>Einzelprüfung, 3 Bereiche (pflegerische Betreuung & medizinische Mitwirkung; Lebenswelten, Wohnraum & Haushalt; berufliches Selbstverständnis & berufstypische Probleme), je höchstens ca. 10 Min.</td></tr>
            <tr><th>Praktisch (§ 14)</th><td>Fachkundige Grundpflege eines alten Menschen inkl. Förderung der Selbstständigkeit (z. B. bei Demenz), ggf. Haushaltsführung, mit Reflexionsgespräch; i. d. R. höchstens 90 Min.</td></tr>
            <tr><th>Bestehen (§ 8)</th><td>Jeder Teil mindestens „ausreichend“. Jeder Teil kann einmal wiederholt werden.</td></tr>
          </tbody>
        </table>
        <SourceList ids={['altpflhilfeaprv', 'lavg-nsp', 'bbg-altpflhg']} />
      </div>

      <div class="card legal-new">
        <h2>3 · Pflegefachassistenz <span class="badge accent">neues Bundesrecht ab 01.01.2027</span></h2>
        <ul>
          <li>Pflegefachassistenzgesetz vom 28.10.2025 und Ausbildungs- und Prüfungsverordnung vom 02.06.2026, jeweils überwiegend ab 01.01.2027; generalistisch (alle Altersstufen und Versorgungsbereiche), Regeldauer 18 Monate Vollzeit.</li>
          <li><strong>Zugang (§ 10):</strong> Hauptschulabschluss, gleichwertiger Abschluss oder abgeschlossene Berufsausbildung – oder eine positive, sachlich begründete Prognose der Pflegeschule.</li>
          <li><strong>Berufserfahrung (§ 11):</strong> Anrechnung bis zu einem Drittel bei mind. 18 Monaten Vollzeit-Praxis; Verkürzung auf einen Vorbereitungskurs von 320 Stunden bei mind. 36 Monaten Vollzeit-Praxis plus positiver Prognose. Das Ende der Tätigkeit darf jeweils höchstens 36 Monate zurückliegen. Die staatliche Prüfung ist trotzdem abzulegen.</li>
          <li><strong>Brandenburg:</strong> Start geplant zum 01.10.2027; laut LASV 2027 zunächst nur reguläre Ausbildung – keine verkürzte Ausbildung, keine Vorbereitungskurse.</li>
        </ul>
        <h3>Prüfung (laut Bundesrats-Drucksache 46/26)</h3>
        <table class="simple">
          <tbody>
            <tr><th>Schriftlich</th><td>2 fallbezogene Aufsichtsarbeiten à 120 Min. (§ 27)</td></tr>
            <tr><th>Mündlich</th><td>komplexe Fallsituation, 20–30 Min. (§§ 33–34), anderer Versorgungskontext und andere Altersstufe als im praktischen Teil</td></tr>
            <tr><th>Praktisch</th><td>reale, nicht komplexe Pflegesituation bei bis zu zwei Menschen; Fallvorstellung ≤ 20 Min., Durchführung, Reflexion ≤ 20 Min., insgesamt höchstens 120 Min. (§§ 38–39)</td></tr>
            <tr><th>Bestehen</th><td>jeder Teil mindestens „ausreichend“ (§ 43). Vornoten zählen 25 %; bei Verkürzung nach § 11 Abs. 2/3 entfallen sie.</td></tr>
          </tbody>
        </table>
        <p class="muted">Kompetenzbereiche I–V (Anlage 1) sind in der App jeder Aufgabe zugeordnet. Rahmenpläne der Fachkommission (BIBB, online seit Juli 2026) haben empfehlende Wirkung.</p>
        <SourceList ids={['pflfassg', 'pflfassaprv', 'brdrs-46-26', 'bibb-rp-pfa', 'bibb-kopro', 'lasv-2026', 'bb-umsetzung-2026']} />
      </div>

      <div class="card">
        <h2>Grenzen dieser App</h2>
        <ul>
          <li>Alle {QUESTIONS.length} Aufgaben und {PRACTICALS.length} Simulationen sind eigenständig erstellte Übungen – keine echten oder nachgebauten Prüfungsfragen.</li>
          <li>Es gibt keine amtlichen Prozent-Bestehensgrenzen; die App zeigt nur Übungsprozente und eine selbst gewählte Zielmarke.</li>
          <li>Freitext und mündliche Antworten bewertest du selbst am Erwartungshorizont. Eine KI-Bewertung gibt es nicht.</li>
          <li>Fachinhalte sind nach Verifikationsgrad gekennzeichnet: „{VERIFICATION_LABEL.quelle}“, „{VERIFICATION_LABEL.lehrbuch}“, „{VERIFICATION_LABEL.offen}“. Die Inhalte wurden nicht von einer Pflegepädagogin oder einem Prüfungsausschuss begutachtet.</li>
          <li>Hausinterne Standards, ärztliche Anordnungen und die Anweisung der verantwortlichen Pflegefachperson gehen immer vor. Die App gibt keine Behandlungsanweisungen.</li>
        </ul>
      </div>
    </div>
  );
}

export function Sources() {
  const usage = new Map<string, number>();
  QUESTIONS.forEach((q) => q.sources.forEach((s) => usage.set(s, (usage.get(s) ?? 0) + 1)));
  return (
    <div>
      <h1>Quellen</h1>
      <p class="muted">Abgerufen bzw. abgeglichen am angegebenen Datum. Zahl in Klammern = Anzahl der Aufgaben, die die Quelle nennen.</p>
      {SOURCES.map((s) => (
        <div class="card tight" key={s.id}>
          <strong>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</strong> <small>({usage.get(s.id) ?? 0})</small>
          <br /><small>{s.publisher}{s.edition ? ` · ${s.edition}` : ''} · geprüft {s.checked}</small>
          {s.note && <p style={{ margin: '.3rem 0 0', fontSize: '.9em' }}>{s.note}</p>}
        </div>
      ))}
    </div>
  );
}
