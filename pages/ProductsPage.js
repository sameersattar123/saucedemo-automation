
class ProductsPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.pageTitle = page.locator('[data-test="title"]');
        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');

        // Product Details Locators
        this.productDetailName = page.locator('.inventory_details_name');
        this.productDetailPrice = page.locator('.inventory_details_price');
        this.productDetailDescription = page.locator('.inventory_details_desc');

    }

    async getProductCount() {
        await this.inventoryItems.first().waitFor({ state: 'visible' });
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
        const firstProduct = this.productNames.first();

        await firstProduct.waitFor({ state: 'visible' });

        const productName = (await firstProduct.textContent()).trim();

        await firstProduct.click();

        await this.productDetailName.waitFor({ state: 'visible' });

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
