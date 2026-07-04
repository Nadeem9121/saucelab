import { test, expect } from "@playwright/test";

import InventoryPage from "../pages/InventoryPage.js";
import AllureHelper from "../utils/allureHelper.js";
import { Products, Tags } from "../utils/constants.js";

let inventory;

test.beforeEach(async ({ page }) => {
  inventory = new InventoryPage(page);
  await inventory.open();
});

test("Verify inventory has products", async () => {
  await AllureHelper.setup({
    epic: "Sauce Demo",
    feature: "Inventory",
    story: "Verify Products",
    owner: "Nadeem Ashraf",
    severity: "normal",
    tags: [Tags.Smoke, Tags.Inventory],
  });

  expect(await inventory.hasProducts()).toBeTruthy();

  expect(await inventory.getProductCount()).toBeGreaterThan(0);
});

test("Add two products to cart", async ({ page }) => {
  await AllureHelper.setup({
    epic: "Sauce Demo",
    feature: "Inventory",
    story: "Add Products",
    owner: "Nadeem Ashraf",
    severity: "critical",
    tags: [Tags.Regression, Tags.Inventory],
  });

  await inventory.addProductsToCart(Products.Backpack, Products.BikeLight);

  expect(await inventory.getCartCount()).toBe(2);

  await AllureHelper.attachScreenshot(page);
});
