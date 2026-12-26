
// @ts-check
import { test, expect } from "@playwright/test";
import LoginPage from "../pages/LoginPage.js";
import users from "../test-data/users.json";

test.describe("SauceDemo - Login Test Suite", () => {
  /** @type {LoginPage} */
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // LOGIN_01: Standard user login
  test("LOGIN_01 - Login with standard user", async ({ page }) => {
    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
    await expect(loginPage.pageTitle).toHaveText("Products");
  });

  // LOGIN_02: Locked out user
  test("LOGIN_02 - Login with locked out user", async () => {
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );

    await expect(loginPage.errorMessage).toContainText(
      "Sorry, this user has been locked out"
    );
  });

  // LOGIN_03 to LOGIN_06: Other valid users
  for (const user of users.validUsers) {
    test(`${user.testCase} - Login with ${user.username}`, async ({ page }) => {
      await loginPage.login(user.username, user.password);

      await expect(page).toHaveURL(/inventory.html/);

      await expect(loginPage.pageTitle).toHaveText("Products", {
        timeout: 15000
      });
    });
  }

  // LOGIN_07: Invalid credentials
  test("LOGIN_07 - Login with invalid credentials", async () => {
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });
});
