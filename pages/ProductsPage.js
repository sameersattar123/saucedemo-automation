
class ProductsPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.pageTitle = page.locator('[data-test="title"]');
        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');

        // Product details
        this.productDetailName = page.locator('[data-test="inventory-item-name"]');
        this.productDetailPrice = page.locator('[data-test="inventory-item-price"]');
        this.productDetailDescription = page.locator('[data-test="inventory-item-desc"]');
    }

    async getProductCount() {
        return await this.inventoryItems.count();
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();

        return prices.map(price => Number(price.replace('$', '')));
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async openFirstProduct() {
        const productName = await this.productNames.first().textContent();

        await this.productNames.first().click();

        return productName;
    }

    async addProductToCart(productName) {

    const product = this.inventoryItems.filter({
        hasText: productName
    });

    await product.locator('button').click();
}

}

export default ProductsPage;
