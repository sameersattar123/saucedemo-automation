
class CartPage {

    constructor(page) {
        this.page = page;

        // Cart locators
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');

        // Cart products
        this.cartItems = page.locator('.cart_item');
        this.cartProductNames = page.locator('.inventory_item_name');
        this.cartProductPrices = page.locator('.inventory_item_price');

        // Cart actions
        this.removeButton = page.locator('[data-test^="remove-"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');

        // Page heading
        this.pageTitle = page.locator('[data-test="title"]');
    }

    async openCart() {
        await this.cartLink.click();
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async getCartProductNames() {
        return await this.cartProductNames.allTextContents();
    }

    async getCartProductPrices() {
        return await this.cartProductPrices.allTextContents();
    }

    async removeProduct(productName) {
        const product = this.cartItems.filter({
            hasText: productName
        });

        await product.locator('[data-test^="remove-"]').click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

}

export default CartPage;
