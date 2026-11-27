import { defineConfig, devices } from '@playwright/test';

const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'test-results/e2e-results.json' }]],
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: { executablePath: chromePath },
    trace: 'off',
  },
  webServer: {
    command: 'npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: 'mobil-pixel7', use: { ...devices['Pixel 7'], launchOptions: { executablePath: chromePath } } },
    { name: 'mobil-klein-360', use: { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, launchOptions: { executablePath: chromePath } } },
  ],
});
