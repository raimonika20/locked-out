import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Lets tests use the "@/" import alias from tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    // Only unit tests live in src; Playwright runs the ones in e2e.
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
