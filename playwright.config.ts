import { defineConfig } from "@playwright/test";

// Not 3000, so a different project's dev server is never tested by mistake.
const baseURL = "http://localhost:3100";

export default defineConfig({
  testDir: "./e2e",
  // Use the installed Google Chrome instead of downloading a browser.
  use: { baseURL, channel: "chrome" },
  webServer: {
    // Start Next.js directly; behind `pnpm start` it outlives the tests.
    command: "pnpm build && exec node_modules/.bin/next start --port 3100",
    url: baseURL,
  },
});
