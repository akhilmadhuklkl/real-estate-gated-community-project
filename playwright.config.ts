import { defineConfig, devices } from "@playwright/test";

const localBaseUrl = process.env.TEST_SERVER_URL ?? "http://127.0.0.1:3001";
const baseURL = process.env.BASE_URL ?? localBaseUrl;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: process.env.CI ? undefined : 4,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `node ./node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port ${new URL(localBaseUrl).port}`,
        url: localBaseUrl,
        reuseExistingServer: false,
        env: { NEXT_DIST_DIR: ".next-e2e" },
      },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
});
