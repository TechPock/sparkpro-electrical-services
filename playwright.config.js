import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright configuration for the SparkPro Phase 1 frontend.
 *
 * The webServer block starts the Vite dev server on port 5173 and reuses an
 * already-running instance, so `npx playwright test` works on a clean clone
 * after `npm install` with no manual setup.
 *
 * Timeouts and worker count are deliberately generous: the suite runs against a
 * dev server that has to compile each route on first visit, which is slow on
 * modest hardware and in CI. Tests must be allowed to finish — interrupting the
 * run with Ctrl+C leaves browsers and trace files half-written.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 1,
  // One worker locally keeps the dev server responsive; CI gets two.
  workers: process.env.CI ? 2 : 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  timeout: 90_000,
  expect: { timeout: 20_000 },

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    navigationTimeout: 60_000,
    actionTimeout: 30_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 180_000,
  },
})
