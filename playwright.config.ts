import { defineConfig, devices } from "@playwright/test";

/** Smoke tests run against a production build: `npm run build` first, then `npm run test:e2e`. */
// Optional: point the Chromium projects at an installed Chrome instead of Playwright's download (PW_CHROME=/path).
const chrome = process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : undefined;

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:3100",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npx next start -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], launchOptions: chrome } },
    { name: "phone", use: { ...devices["Pixel 7"], launchOptions: chrome } },
    // QA-05: other engines, opt-in (`npx playwright install firefox webkit`, then PW_ALL_BROWSERS=1).
    // They run the cross-browser smoke file only; the full suite is Chromium's.
    ...(process.env.PW_ALL_BROWSERS
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"] }, testMatch: /crossbrowser\.spec\.ts/ },
          { name: "safari", use: { ...devices["Desktop Safari"] }, testMatch: /crossbrowser\.spec\.ts/ },
          { name: "iphone", use: { ...devices["iPhone 15"] }, testMatch: /crossbrowser\.spec\.ts/ },
          { name: "iphone-se", use: { ...devices["iPhone SE"] }, testMatch: /crossbrowser\.spec\.ts/ },
        ]
      : []),
  ],
});
