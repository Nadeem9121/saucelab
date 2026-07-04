import { chromium, expect } from "@playwright/test";
import dotenv from "dotenv";
import fs from "fs";
import LoginPage from "./pages/LoginPage.js";

dotenv.config();

async function globalSetup() {
  // Create auth folder if it doesn't exist
  fs.mkdirSync("auth", { recursive: true });

  const browser = await chromium.launch({
    headless: false,
  });

  const page = await browser.newPage();

  // Create page object AFTER page is created
  const loginPage = new LoginPage(page);

  // Navigate to login page
  await page.goto(process.env.BASE_URL);
  //   console.log(process.env.USERNAME, process.env.PASSWORD);

  // Login
  await loginPage.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);

  // Verify login succeeded
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator(".title")).toHaveText("Products");

  // Save authenticated state
  await page.context().storageState({
    path: "auth/user.json",
  });

  await browser.close();
}

export default globalSetup;
