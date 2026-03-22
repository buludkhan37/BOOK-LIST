import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'on-first-retry',
  },
  webServer: [
    {
      command: 'npx json-server --watch db.json --port 3000',
      port: 3000,
      reuseExistingServer: !process.env['CI'],
    },
    {
      command: 'npx ng serve',
      port: 4200,
      reuseExistingServer: !process.env['CI'],
      timeout: 120000,
    },
  ],
});
