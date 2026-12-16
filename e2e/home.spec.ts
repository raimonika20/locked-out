import { expect, test } from "@playwright/test";

test("home page shows the game title", async ({ page }) => {
  await page.goto("/");

  const title = page.getByRole("heading", { level: 1, name: "Locked Out" });
  await expect(title).toBeVisible();
});
