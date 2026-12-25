import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/CartPage.js';
import users from '../test-data/users.json';

test.describe('SauceDemo - Cart Test Suite', () => {

    /** @type {LoginPage} */
    let loginPage;

    /** @type {ProductsPage} */
    let productsPage;

    /** @type {CartPage} */
    let cartPage;

    const standardUser = users.validUsers[0];

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);

        // Login
        await loginPage.navigateToLoginPage();

        await loginPage.login(
            standardUser.username,
            standardUser.password
        );

        await expect(page).toHaveURL(/inventory.html/);

    });

    // CART_01: Verify cart opens
    test('CART_01 - Verify cart page opens successfully', async ({ page }) => {

        await cartPage.openCart();

        await expect(page).toHaveURL(/cart.html/);
        await expect(cartPage.pageTitle).toHaveText('Your Cart');

    });

    // CART_02: Add one product
    test('CART_02 - Add one product to cart', async () => {

        await productsPage.addProductToCart('Sauce Labs Backpack');

        await expect(cartPage.cartBadge).toHaveText('1');

    });

    // CART_03: Add multiple products
    test('CART_03 - Add multiple products to cart', async () => {

        await productsPage.addProductToCart('Sauce Labs Backpack');
        await productsPage.addProductToCart('Sauce Labs Bike Light');

        await expect(cartPage.cartBadge).toHaveText('2');

    });

    // CART_04: Verify product details
    test('CART_04 - Verify product details in cart', async () => {

        const productName = 'Sauce Labs Backpack';

        const productCard = productsPage.inventoryItems.filter({
            hasText: productName
        });

        const expectedPrice = await productCard
            .locator('.inventory_item_price')
            .textContent();

        await productsPage.addProductToCart(productName);

        await cartPage.openCart();

        await expect(cartPage.cartProductNames)
            .toHaveText([productName]);

        await expect(cartPage.cartProductPrices)
            .toHaveText([expectedPrice]);

    });

    // CART_05: Remove product
    test('CART_05 - Remove product from cart', async () => {

        const productName = 'Sauce Labs Backpack';

        await productsPage.addProductToCart(productName);

        await cartPage.openCart();

        await cartPage.removeProduct(productName);

        await expect(cartPage.cartItems).toHaveCount(0);
        await expect(cartPage.cartBadge).not.toBeVisible();

    });

    // CART_06: Continue shopping
    test('CART_06 - Continue shopping from cart', async ({ page }) => {

        await productsPage.addProductToCart('Sauce Labs Backpack');

        await cartPage.openCart();

        await cartPage.continueShopping();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(productsPage.pageTitle).toHaveText('Products');

    });

    // CART_07: Verify empty cart
    test('CART_07 - Verify empty cart', async () => {

        await cartPage.openCart();

        await expect(cartPage.pageTitle).toHaveText('Your Cart');

        await expect(cartPage.cartItems).toHaveCount(0);

    });

});
