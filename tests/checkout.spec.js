import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/CartPage.js';
import CheckoutPage from "../pages/CheckoutPage.js";
import users from "../test-data/users.json";

let loginPage;
let productsPage;
let cartPage;
let checkoutPage;

// Common setup for checkout tests
test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    // Add product to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');

    // Open cart
    await cartPage.openCart();

    // Click checkout
    await cartPage.checkoutButton.click();

});

// CHK-01: Verify checkout information page
test('CHK-01 - Verify checkout information page', async ({ page }) => {

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await expect(page.locator('[data-test="title"]'))
        .toHaveText('Checkout: Your Information');

    await expect(checkoutPage.firstName).toBeVisible();
    await expect(checkoutPage.lastName).toBeVisible();
    await expect(checkoutPage.postalCode).toBeVisible();

    await expect(checkoutPage.continueButton).toBeVisible();
    await expect(checkoutPage.cancelButton).toBeVisible();

});

// CHK-02: Verify validation with all fields empty
test('CHK-02 - Verify empty checkout fields validation', async ({ page }) => {

    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: First Name is required');

    await expect(page).toHaveURL(/checkout-step-one.html/);

});

// CHK-03: Verify last name validation
test('CHK-03 - Verify last name is required', async ({ page }) => {

    await checkoutPage.firstName.fill('Sameer');

    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: Last Name is required');

    await expect(page).toHaveURL(/checkout-step-one.html/);

});

// CHK-04: Verify postal code validation
test('CHK-04 - Verify postal code is required', async ({ page }) => {

    await checkoutPage.firstName.fill('Sameer');
    await checkoutPage.lastName.fill('Sattar');

    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: Postal Code is required');

    await expect(page).toHaveURL(/checkout-step-one.html/);

});

// CHK-05: Verify valid information proceeds to overview
test('CHK-05 - Verify valid checkout information', async ({ page }) => {

    await checkoutPage.enterCustomerInformation(
        'Sameer',
        'Sattar',
        '12345'
    );

    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await expect(checkoutPage.overviewTitle)
        .toHaveText('Checkout: Overview');

});

// CHK-06: Verify order summary and price calculations
test('CHK-06 - Verify order summary and total calculation', async ({ page }) => {

    await checkoutPage.enterCustomerInformation(
        'Sameer',
        'Sattar',
        '12345'
    );

    await checkoutPage.clickContinue();

    // Verify overview heading
    await expect(checkoutPage.overviewTitle)
        .toHaveText('Checkout: Overview');

    // Verify product
    const productNames = await checkoutPage.getSummaryProductNames();

    expect(productNames).toContain('Sauce Labs Backpack');

    // Verify item subtotal
    const itemTotalText = await checkoutPage.getItemTotal();
    const taxText = await checkoutPage.getTax();
    const totalText = await checkoutPage.getTotal();

    const itemTotal = Number(itemTotalText.replace(/[^0-9.]/g, ''));
    const tax = Number(taxText.replace(/[^0-9.]/g, ''));
    const total = Number(totalText.replace(/[^0-9.]/g, ''));

    expect(itemTotal).toBe(29.99);

    // Verify subtotal + tax = final total
    expect(total).toBeCloseTo(itemTotal + tax, 2);

});

// CHK-07: Verify successful order completion
test('CHK-07 - Verify successful order completion', async ({ page }) => {

    await checkoutPage.enterCustomerInformation(
        'Sameer',
        'Sattar',
        '12345'
    );

    await checkoutPage.clickContinue();

    await checkoutPage.clickFinish();

    // Verify confirmation URL
    await expect(page).toHaveURL(/checkout-complete.html/);

    // Verify success message
    await expect(checkoutPage.completeHeader)
        .toHaveText('Thank you for your order!');

    await expect(checkoutPage.completeText)
        .toContainText('Your order has been dispatched');

    // Verify Back Home button
    await expect(checkoutPage.backHomeButton).toBeVisible();

    await checkoutPage.backToProducts();

    await expect(page).toHaveURL(/inventory.html/);

});
