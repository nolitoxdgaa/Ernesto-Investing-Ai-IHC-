import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 45000,
  fullyParallel: true,
  retries: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:8123",
    headless: true
  },
  webServer: {
    command: "python3 -m http.server 8123 --bind 127.0.0.1 || python -m http.server 8123 --bind 127.0.0.1",
    cwd: "..",
    url: "http://127.0.0.1:8123/index.html",
    reuseExistingServer: true,
    timeout: 20000
  }
});
