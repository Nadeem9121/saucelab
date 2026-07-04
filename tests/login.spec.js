import { test, expect } from "@playwright/test";

import AllureHelper from "../utils/allureHelper.js";

test("Verify logged in user", async ({ page }) => {
  await AllureHelper.setup({
    epic: "Authentication",
    feature: "Login",
    story: "Verify Logged In User",
    owner: "Nadeem Ashraf",
    severity: "blocker",
    tags: ["Smoke", "Login"],
  });

  await page.goto("/inventory.html");

  await expect(page).toHaveURL(/inventory\.html/);

  await expect(page.locator(".title")).toHaveText("Products");

  await AllureHelper.attachScreenshot(page);
});
