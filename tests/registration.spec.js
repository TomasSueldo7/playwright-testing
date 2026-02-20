const { test, expect } = require("@playwright/test");
const { navigateToHome } = require("../utils/helpers");
const { HomePage } = require("../pages/homePage");
const { RegisterPage } = require("../pages/registerPage");
const { User } = require("../models/user.model");
require("dotenv").config();

test.describe("Registration scenarios", () => {
  test("Successful registration", async ({ page }) => {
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
