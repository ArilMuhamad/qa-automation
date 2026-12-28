import { defineConfig, devices } from '@playwright/test';

const ENV_URLS: Record<string, string> = {
  dev: 'https://dev.talentsmapping.id/',
  staging: 'https://staging.talentsmapping.id/',
  prod: 'https://talentsmapping.id/',
};

const env = (process.env.ENV || 'dev').toLowerCase();
const baseURL = process.env.BASE_URL || ENV_URLS[env] || ENV_URLS.dev;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
