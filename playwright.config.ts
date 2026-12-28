import { defineConfig, devices } from '@playwright/test';

const PORT = 8124;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: true,
  use: {
    baseURL: `http://localhost:${String(PORT)}/BozjaCamp/`,
    trace: 'retain-on-failure',
  },
  // WebKit is the engine behind Safari and every iPhone browser.
  projects: [
    { name: 'webkit', use: { ...devices['iPhone 15'] } },
    { name: 'chromium', use: { ...devices['iPhone 15'], browserName: 'chromium' } },
  ],
  webServer: {
    command: `python3 -m http.server ${String(PORT)} --directory dist`,
    url: `http://localhost:${String(PORT)}/BozjaCamp/`,
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
