class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');

    // Error message
    this.errorMessage = page.locator('[data-test="error"]');

    // Inventory page
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.pageTitle = page.locator('[data-test="title"]');
  }

  async navigateToLoginPage() {
    await this.page.goto('https://www.saucedemo.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

export default LoginPage;
