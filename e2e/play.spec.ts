import { expect, test } from "@playwright/test";

test("player frees the cursor using only the keyboard", async ({ page }) => {
  await page.goto("/");

  // Start the round.
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");

  const mission = page.getByRole("heading", {
    name: "Open the returns policy",
  });
  await expect(mission).toBeFocused();

  // Returns policy is hidden behind the cookie banner, but Tab still reaches it.
  for (let presses = 0; presses < 9; presses++) {
    await page.keyboard.press("Tab");
  }

  const returnsPolicy = page.getByRole("button", { name: "Returns policy" });
  await expect(returnsPolicy).toBeFocused();

  // Open it and win.
  await page.keyboard.press("Enter");

  const escaped = page.getByRole("heading", { name: "Escaped!" });
  await expect(escaped).toBeVisible();
});
