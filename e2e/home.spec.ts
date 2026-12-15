import { expect, test } from "@playwright/test";

test("home page shows its title", async ({ page }) => {
  await page.goto("/");

  const title = page.getByRole("heading", { level: 1, name: "Next.js Starter" });
  await expect(title).toBeVisible();
});
