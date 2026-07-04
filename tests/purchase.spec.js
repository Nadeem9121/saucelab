import { test, expect } from "@playwright/test";

import InventoryPage from "../pages/InventoryPage.js";
import CartPage from "../pages/CartPage.js";
import CheckoutPage from "../pages/CheckoutPage.js";
import CheckoutCompletePage from "../pages/CheckoutCompletePage.js";
import MenuPage from "../pages/MenuPage.js";

import AllureHelper from "../utils/allureHelper.js";
import { User, Products, Tags } from "../utils/constants.js";

let inventory;
let cart;
let checkout;
let complete;
let menu;

test.beforeEach(async ({ page }) => {
  inventory = new InventoryPage(page);
  cart = new CartPage(page);
  checkout = new CheckoutPage(page);
  complete = new CheckoutCompletePage(page);
  menu = new MenuPage(page);

  await inventory.open();
});

test("Complete Purchase Flow", async ({ page }) => {
  await AllureHelper.setup({
    epic: "Sauce Demo",
    feature: "Purchase",
    story: "Complete Purchase Flow",
    owner: "Nadeem Ashraf",
    severity: "critical",
    tags: [Tags.Smoke, Tags.Regression, Tags.Checkout],
  });

  await AllureHelper.step("Verify Inventory", async () => {
    expect(await inventory.hasProducts()).toBeTruthy();
    expect(await inventory.getProductCount()).toBeGreaterThan(0);
  });

  await AllureHelper.step("Add Products", async () => {
    await inventory.addProductsToCart(Products.Backpack, Products.BikeLight);

    expect(await inventory.getCartCount()).toBe(2);

    await AllureHelper.attachScreenshot(page, "Products Added");
  });

  await AllureHelper.step("Open Cart", async () => {
    await inventory.openCart();

    await expect(page).toHaveURL(/cart\.html/);

    expect(await cart.getCartItemsCount()).toBe(2);
  });

  await AllureHelper.step("Checkout", async () => {
    await cart.checkout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkout.enterInformation(
      User.firstName,
      User.lastName,
      User.postalCode,
    );
  });

  await AllureHelper.step("Verify Overview", async () => {
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await expect(page.locator(".summary_info")).toBeVisible();

    await expect(page.locator(".summary_total_label")).toContainText("Total");
  });

  await AllureHelper.step("Finish Order", async () => {
    await checkout.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);

    await expect(complete.completeHeader).toHaveText(
      "Thank you for your order!",
    );

    await AllureHelper.attachScreenshot(page, "Order Completed");
  });

  await AllureHelper.step("Logout", async () => {
    await complete.backHome();

    await menu.logout();

    await expect(page).toHaveURL(process.env.BASE_URL + "/");

    await expect(page.locator("#login-button")).toBeVisible();
  });
});
