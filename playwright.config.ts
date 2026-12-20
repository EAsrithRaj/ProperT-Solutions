import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

// The browser tests must compare links with the same public values used at build time.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const browser = process.env.PW_BROWSER;
const browserName = browser === "webkit" || browser === "firefox" ? browser : "chromium";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: process.env.SITE_URL || "http://127.0.0.1:3000",
    browserName,
    channel: browserName === "chromium" ? "chrome" : undefined,
    viewport: { width: 1440, height: 900 },
    screenshot: "only-on-failure",
  },
});
