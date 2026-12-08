/*
 * Tests de los componentes con Playwright: npm run test:e2e
 * Se prueban sobre el código fuente, en una página vacía (e2e/page.html) servida por Vite.
 * Navegador: WebKit (el de Safari). La primera vez: npx playwright install webkit
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = 4440; // distinto de los de desarrollo, para no chocar si están abiertos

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
