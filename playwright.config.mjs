import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.WEB_TEST_PORT || 4173);
const requestedBaseURL = process.env.PLAYWRIGHT_BASE_URL?.trim();
const baseURL = requestedBaseURL || `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.mjs",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 1,
  reporter: [["list"], ["html", { outputFolder: "artifacts/playwright-report", open: "never" }]],
  outputDir: "artifacts/test-results",
  use: {
    baseURL,
    browserName: "chromium",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 7000,
    navigationTimeout: 15000
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"], browserName: "chromium" } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"], browserName: "chromium" } }
  ],
  webServer: requestedBaseURL ? undefined : {
    command: "node scripts/serve-test-site.mjs",
    url: `${baseURL}/`,
    reuseExistingServer: false,
    timeout: 20000,
    stdout: "ignore",
    stderr: "pipe"
  }
});
