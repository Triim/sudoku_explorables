import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 90_000,
  reporter: 'list',
  use: {
    baseURL: process.env.PREVIEW_URL || (process.env.PREVIEW_BRANCH
      ? `https://triim.github.io/sudoku_explorables/previews/${process.env.PREVIEW_BRANCH.slice('preview/'.length)}/`
      : 'http://127.0.0.1:4173/sudoku_explorables/'),
    browserName: 'chromium',
    launchOptions: process.env.PW_CHROME_PATH ? { executablePath: process.env.PW_CHROME_PATH } : undefined,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
})
