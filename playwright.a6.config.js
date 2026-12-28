const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './assignment6',
  timeout: 120000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 2 : 1,
  forbidOnly: !!process.env.CI,
  expect: { timeout: 10000 },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report-a6' }],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
    headless: true,
    navigationTimeout: 60000,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
});
