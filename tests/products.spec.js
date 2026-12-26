import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import users from "../test-data/users.json";

test.describe('SauceDemo - Products Test Suite', () => {

    /** @type {LoginPage} */
    let loginPage;

    /** @type {ProductsPage} */
    let productsPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);

        // Login before every product test
        await loginPage.navigateToLoginPage();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        // Wait for Products page to load
        await expect(page).toHaveURL(/inventory.html/);

        await expect(productsPage.pageTitle).toHaveText('Products', {
            timeout: 15000
        });

        await expect(productsPage.inventoryItems.first()).toBeVisible({
            timeout: 15000
        });

    });

    // PROD_01: Verify products page
    test('PROD_01 - Verify products page is displayed', async ({ page }) => {

        await expect(productsPage.pageTitle).toHaveText('Products');

        await expect(productsPage.inventoryItems.first()).toBeVisible();

        await expect(page).toHaveURL(/inventory.html/);

    });

    // PROD_02: Verify product count
    test('PROD_02 - Verify total number of products', async () => {

        const productCount = await productsPage.getProductCount();

        expect(productCount).toBe(6);

    });

    // PROD_03: Sort products A to Z
    test('PROD_03 - Sort products alphabetically A to Z', async () => {

        await productsPage.sortProducts('az');

        const actualNames = await productsPage.getProductNames();

        const expectedNames = [...actualNames].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(actualNames).toEqual(expectedNames);

    });

    // PROD_04: Sort products price low to high
    test('PROD_04 - Sort products by price low to high', async () => {

        await productsPage.sortProducts('lohi');

        const actualPrices = await productsPage.getProductPrices();

        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices).toEqual(expectedPrices);

    });

    // PROD_05: Sort products price high to low
    test('PROD_05 - Sort products by price high to low', async () => {

        await productsPage.sortProducts('hilo');

        const actualPrices = await productsPage.getProductPrices();

        const expectedPrices = [...actualPrices].sort((a, b) => b - a);

        expect(actualPrices).toEqual(expectedPrices);

    });

    // PROD_06: Verify product details
    test('PROD_06 - Verify product details page', async ({ page }) => {

        const selectedProduct = await productsPage.openFirstProduct();

        await expect(page).toHaveURL(/inventory-item\.html/);

        await expect(productsPage.productDetailName)
            .toHaveText(selectedProduct);

        await expect(productsPage.productDetailPrice).toBeVisible();

        await expect(productsPage.productDetailDescription).not.toBeEmpty();

    });

});
