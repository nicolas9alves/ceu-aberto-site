import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:3123' },
  webServer: {
    command: 'npm run build && npx serve out -l 3123',
    url: 'http://localhost:3123',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
