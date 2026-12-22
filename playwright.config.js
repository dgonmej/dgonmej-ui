/*
 * Component tests with Playwright: npm run test:e2e
 * They run against the source code, on an empty page (e2e/page.html) served by Vite.
 * Browser: WebKit (Safari's). The first time: npx playwright install webkit
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = 4440; // different from the development ones, so they don't clash if they are open

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  projects: [{ name: 'webkit', use: { ...devices['Desktop Safari'] } }],
  webServer: {
    command: `npx vite --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/e2e/page.html`,
    reuseExistingServer: false,
  },
});
