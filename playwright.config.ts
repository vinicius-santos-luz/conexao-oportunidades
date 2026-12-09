import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://127.0.0.1:4173",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run build && npm start",
    env: { PORT: "4173", NEXT_TELEMETRY_DISABLED: "1" },
    url: "http://127.0.0.1:4173",
    timeout: 180000,
  },
  reporter: "list",
});
