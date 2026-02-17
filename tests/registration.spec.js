const { test, expect } = require("@playwright/test");
const { launchBrowser, navigateToHome } = require("../utils/helpers");
const { HomePage } = require("../pages/homePage");
const { RegisterPage } = require("../pages/registerPage");
const { User } = require("../models/user.model");
require("dotenv").config();

test.describe("Registration scenarios", () => {
  let browser, context, page;

  test.beforeAll(async () => {
    browser = await launchBrowser();
    context = await browser.newContext();
    page = await context.newPage();
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test("Successful registration", async () => {
    const user = new User(
      "male",
      "John",
      "Doe",
      "john.doe@example.com",
      "Example Corp",
      true,
      "password123",
    );

    await navigateToHome(page);

    const homePage = new HomePage(page);
    await homePage.getRegisterLink().click();

    await expect(page).toHaveURL(
      "https://demo.nopcommerce.com/register?returnUrl=%2F",
    );
    const registerPage = new RegisterPage(page);
    await registerPage.register(user);

    await expect(page).toHaveURL(
      "https://demo.nopcommerce.com/registerresult/1?returnUrl=/",
    );
    await expect(page.locator(".result")).toHaveText(
      "Your registration completed",
    );
  });
});
