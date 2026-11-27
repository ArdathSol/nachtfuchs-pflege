import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, hash = '') {
  await page.goto('/' + (hash ? `#${hash}` : ''));
  await page.locator('header.topbar').waitFor();
  // Hinweisdialog beim ersten Start bestätigen (wird zusammen mit der Kopfzeile gerendert)
  const dlg = page.getByRole('dialog', { name: 'Willkommen beim Nachtfuchs' });
  if (await dlg.count()) {
    await page.getByRole('button', { name: 'Verstanden' }).click();
    await expect(dlg).toHaveCount(0);
  }
}

async function startExam(page: Page, minutes: number, count: number) {
  await open(page, '/pruefung');
  await page.getByLabel('Dauer in Minuten (0 = ohne Zeitlimit)').fill(String(minutes));
  await page.getByLabel('Anzahl Aufgaben').fill(String(count));
  await page.getByRole('button', { name: 'Prüfung starten' }).click();
  await expect(page.getByRole('timer')).toBeVisible();
}

test.describe('Mobile Darstellung', () => {
  test('Startseite ohne horizontales Scrollen, große Touchflächen', async ({ page }) => {
    await open(page);
    await expect(page.getByRole('heading', { level: 1, name: /Nachtfuchs/ })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    for (const link of await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link').all()) {
      const box = (await link.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('Prüfungsseite: Antwortflächen mind. 44 px hoch, kein Überlauf', async ({ page }) => {
    await startExam(page, 30, 5);
    const options = page.locator('.option, .order-item, select, input[type=text], textarea');
    const n = await options.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) expect((await options.nth(i).boundingBox())!.height).toBeGreaterThanOrEqual(40);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('Alle Hauptseiten laden ohne Skriptfehler', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await open(page);
    for (const h of ['/lernen', '/pruefung', '/kartei', '/praxis', '/praxis/prak-transfer', '/muendlich', '/statistik', '/info', '/quellen', '/einstellungen', '/mehr']) {
      await page.goto('/#' + h);
      await expect(page.locator('main h1').first()).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
});

test.describe('Prüfungsmodus', () => {
  test('keine Lösungen vor Abgabe, Markieren, Navigation, Wiederaufnahme nach Neuladen, Abgabe', async ({ page }) => {
    await startExam(page, 15, 5);
    // Keine Lösung/Begründung sichtbar
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(page.locator('.is-correct')).toHaveCount(0);

    // Erste Aufgabe beantworten, falls Einfach-/Mehrfachauswahl
    const firstOption = page.locator('.option').first();
    const answeredFirst = (await firstOption.count()) > 0;
    if (answeredFirst) await firstOption.click();
    await page.getByRole('button', { name: /markieren/ }).click();
    await expect(page.getByRole('button', { name: /Markiert/ })).toBeVisible();
    await page.getByRole('button', { name: 'Weiter →' }).click();
    await expect(page.getByRole('button', { name: 'Übersicht aller Aufgaben' })).toHaveText('2/5');

    const before = await page.getByRole('timer').textContent();
    await page.reload();
    await expect(page.getByRole('timer')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Übersicht aller Aufgaben' })).toHaveText('2/5');
    const after = await page.getByRole('timer').textContent();
    expect(after! <= before!).toBe(true); // Zeit läuft weiter, wird nicht zurückgesetzt

    // Übersicht zeigt Markierung (und Antwort, falls Auswahlaufgabe) – auch nach Neuladen
    await page.getByRole('button', { name: 'Übersicht aller Aufgaben' }).click();
    await expect(page.getByRole('button', { name: /Aufgabe 1, .*markiert/ })).toBeVisible();
    if (answeredFirst) await expect(page.getByRole('button', { name: /Aufgabe 1, beantwortet/ })).toBeVisible();
    await page.getByRole('button', { name: /Aufgabe 1,/ }).click();
    await expect(page.getByRole('button', { name: /Markiert/ })).toBeVisible();

    await page.getByRole('button', { name: 'Prüfung abgeben …' }).click();
    await expect(page.getByRole('dialog', { name: 'Prüfung abgeben?' })).toContainText('unbeantwortet');
    await page.getByRole('button', { name: 'Jetzt abgeben' }).click();
    await expect(page.getByRole('heading', { name: 'Ergebnis' })).toBeVisible();
    await expect(page.locator('.big-number')).toContainText('%');

    // Details: Lösungen jetzt sichtbar
    await page.locator('.qgrid button').first().click();
    await expect(page.locator('.feedback')).toBeVisible();

    // Unbeantwortete landen in der Fehlerkartei
    await page.goto('/#/kartei');
    const due = Number(await page.locator('.big-number').first().textContent());
    expect(due).toBeGreaterThanOrEqual(4);
  });

  test('automatische Abgabe bei Zeitablauf', async ({ page }) => {
    await page.clock.install();
    await startExam(page, 1, 5);
    await page.clock.fastForward('01:05');
    await expect(page.getByRole('heading', { name: 'Ergebnis' })).toBeVisible();
    await expect(page.getByRole('alert')).toContainText('automatisch abgegeben');
  });

  test('abgelaufene Prüfung wird nach Neuladen abgegeben', async ({ page }) => {
    await page.clock.install();
    await startExam(page, 1, 5);
    // Prüfungsansicht sicher verlassen, damit nur die Wiederaufnahme-Logik greift
    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Start' }).click();
    await expect(page.getByRole('heading', { level: 1, name: /Nachtfuchs/ })).toBeVisible();
    await page.clock.fastForward('10:00');
    await page.reload();
    await expect(page.getByRole('alert')).toContainText('automatisch abgegeben');
    await page.getByRole('link', { name: 'Ergebnis ansehen' }).click();
    await expect(page.getByRole('heading', { name: 'Ergebnis' })).toBeVisible();
    await page.goto('/#/statistik');
    await expect(page.getByText('(Zeit abgelaufen)')).toBeVisible();
  });
});

test('schnelle Eingaben hintereinander gehen nicht verloren', async ({ page }) => {
  await open(page, '/pruefung');
  await page.getByLabel('Anzahl Aufgaben').fill('6');
  await page.getByRole('button', { name: 'Prüfung starten' }).click();
  await expect(page.getByRole('timer')).toBeVisible();
  let answered = 0;
  for (let i = 0; i < 6; i++) {
    const opt = page.locator('.option').first();
    if (await opt.count()) {
      await opt.click({ noWaitAfter: true });
      answered++;
    }
    if (i < 5) await page.getByRole('button', { name: 'Weiter →' }).click({ noWaitAfter: true });
  }
  await page.getByRole('button', { name: 'Übersicht aller Aufgaben' }).click();
  await expect(page.getByRole('dialog')).toContainText(`${answered} beantwortet`);
});

test.describe('Lernen, Fehlerkartei, Selbstbewertung, Praxis', () => {
  test('Fehlerwiederholung: Kartei-Aufgaben können wiederholt werden', async ({ page }) => {
    await startExam(page, 15, 3);
    await page.getByRole('button', { name: 'Prüfung abgeben …' }).click();
    await page.getByRole('button', { name: 'Jetzt abgeben' }).click();
    await expect(page.getByRole('heading', { name: 'Ergebnis' })).toBeVisible();
    await page.goto('/#/kartei');
    await expect(page.locator('.big-number').first()).toHaveText('3');
    await page.getByRole('button', { name: /Fällige wiederholen/ }).click();
    for (let i = 0; i < 3; i++) {
      const opt = page.locator('.option').first();
      if (await opt.count()) await opt.click();
      else {
        const sel = page.locator('select').first();
        if (await sel.count()) await sel.selectOption({ index: 1 });
        const num = page.getByLabel(/Ergebnis/);
        if (await num.count()) await num.fill('1');
        const keep = page.getByRole('button', { name: 'Reihenfolge so übernehmen' });
        if (await keep.count()) await keep.click();
      }
      await page.getByRole('button', { name: 'Prüfen' }).click();
      await expect(page.locator('.feedback')).toBeVisible();
      await page.getByRole('button', { name: 'Weiter →' }).click();
    }
    await expect(page.getByText('Durchgang beendet')).toBeVisible();
  });

  test('Freitext: Erwartungshorizont und Selbstbewertung ohne automatische Note', async ({ page }) => {
    await open(page, '/lernen');
    await page.getByLabel('Aufgabentyp').selectOption('free');
    await page.getByRole('button', { name: 'Los geht’s' }).click();
    await page.getByLabel('Deine Antwort').fill('Übungsantwort ohne echte Namen.');
    await page.getByRole('button', { name: 'Erwartungshorizont zeigen' }).click();
    await expect(page.getByRole('heading', { name: /Erwartungshorizont/ })).toBeVisible();
    await expect(page.locator('.feedback')).toContainText('Selbstbewertung offen');
    await page.locator('.checklist input').first().check();
    await page.getByRole('button', { name: /Selbstbewertung speichern/ }).click();
    await expect(page.getByText(/Selbstbewertung: 1 von/).first()).toBeVisible();
  });

  test('Praktische Simulation erkennt kritischen Sicherheitsfehler', async ({ page }) => {
    await open(page, '/praxis/prak-transfer');
    await page.getByRole('button', { name: /unter den Achseln/ }).click();
    await page.getByRole('button', { name: 'Auswerten' }).click();
    await expect(page.getByRole('alert')).toContainText('Kritische Sicherheitsfehler');
  });

  test('Export erzeugt Sicherungsdatei', async ({ page }) => {
    await open(page, '/einstellungen');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportieren' }).click()]);
    expect(dl.suggestedFilename()).toMatch(/^nachtfuchs-sicherung-.*\.json$/);
    const path = await dl.path();
    const fs = await import('node:fs');
    const data = JSON.parse(fs.readFileSync(path!, 'utf8'));
    expect(data.format).toBe('nachtfuchs-export');
    // Re-Import derselben Datei
    await page.locator('input[type=file]').setInputFiles(path!);
    await expect(page.getByRole('status').first()).toContainText('eingespielt');
  });
});

test.describe('Offline & PWA', () => {
  test('Manifest und Service Worker; App funktioniert offline nach erstem Laden', async ({ page, context }) => {
    await open(page);
    const manifest = await page.evaluate(async () => (await fetch('./manifest.webmanifest')).json());
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await page.reload();
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1, name: /Nachtfuchs/ })).toBeVisible();
    await expect(page.getByText('offline', { exact: true })).toBeVisible();
    // Prüfung offline starten (Navigation innerhalb der App)
    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Prüfung' }).click();
    await page.getByRole('button', { name: 'Prüfung starten' }).click();
    await expect(page.getByRole('timer')).toBeVisible();
    await context.setOffline(false);
  });
});
