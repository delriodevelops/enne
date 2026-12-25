import { defineConfig } from '@playwright/test';
import path from 'node:path';

const PORT = 3217;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SNAPSHOTS_DIR = path.join('tests', 'visual', 'snapshots');
const OUTPUT_DIR = path.join('tests', 'visual', 'artifacts', 'results');

const DARK_STORAGE_STATE = {
  cookies: [],
  origins: [
    {
      origin: BASE_URL,
      localStorage: [{ name: 'enne-theme', value: 'dark' }],
    },
  ],
};

export default defineConfig({
  testDir: './tests',
  snapshotPathTemplate: `${SNAPSHOTS_DIR}/{projectName}/{arg}{ext}`,
  outputDir: OUTPUT_DIR,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list']],
  timeout: 90_000,
  // Never silently write or refresh baselines. Updating requires explicit
  // approval through `APPROVE_SNAPSHOT_UPDATE=1` and the documented workflow.
  updateSnapshots: process.env.APPROVE_SNAPSHOT_UPDATE === '1' ? 'all' : 'none',
  expect: {
    toHaveScreenshot: {
      maxDiffPixels: 0,
      threshold: 0,
      animations: 'disabled',
      caret: 'hide',
    },
    timeout: 15_000,
  },
  use: {
    baseURL: BASE_URL,
    browserName: 'chromium',
    contextOptions: { reducedMotion: 'reduce' },
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
    colorScheme: 'light',
    deviceScaleFactor: 1,
  },
  projects: [
    {
      name: 'desktop',
      testMatch: /visual\/.*\.spec\.ts/,
      use: { viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'desktop-dark',
      testMatch: /visual\/.*\.spec\.ts/,
      use: {
        viewport: { width: 1440, height: 900 },
        colorScheme: 'dark',
        storageState: DARK_STORAGE_STATE,
      },
    },
    {
      name: 'tablet',
      testMatch: /visual\/.*\.spec\.ts/,
      use: { viewport: { width: 768, height: 1024 } },
    },
    {
      name: 'mobile',
      testMatch: /visual\/.*\.spec\.ts/,
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'a11y',
      testMatch: /a11y\/.*\.spec\.ts/,
      use: { viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: 'node tests/visual/start-standalone.mjs',
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 120_000,
    env: { PORT: String(PORT) },
  },
});
