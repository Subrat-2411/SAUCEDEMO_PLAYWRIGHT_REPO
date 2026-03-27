const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0,
  fullyParallel: true,
  workers: 4,
  use: {
    headless: false,
    viewport: { width: 1280, height: 800 },
    actionTimeout: 30000,
    ignoreHTTPSErrors: true,
    screenshot: { mode: 'only-on-failure', dir: './Test_reports/Screenshot' },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  reporter: [
    ['list'],
    ['html', { outputFolder: './Test_reports', open: 'never' }]
  ],
});
