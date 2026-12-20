import { defineConfig, devices } from "@playwright/test";

const port = 3200;
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${port}`, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm build && pnpm start -p ${port}`,
    port,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Shows the footer's product news box; its requests are answered by the tests.
    // Switches the demo on. Every demo request is answered by the tests themselves, so
    // nothing here reaches a real toolkit or R2 bucket.
    env: { NEXT_PUBLIC_NEWS_SIGNUP_URL: "http://127.0.0.1:9/email/news/subscribe", NCAT_API_URL: "http://127.0.0.1:9", NCAT_API_KEY: "test", R2_ACCOUNT_ID: "0123456789abcdef0123456789abcdef", R2_BUCKET: "takewon-site", R2_ACCESS_KEY_ID: "test", R2_SECRET_ACCESS_KEY: "test" },
  },
});
