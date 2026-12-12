import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.JOBRADAR_TEST_PORT || 4319);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    ...devices["Desktop Chrome"],
    launchOptions: { executablePath: process.env.JOBRADAR_CHROMIUM },
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
