
class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Checkout Information
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorCloseButton = page.locator('[data-test="error-button"]');

        // Checkout Overview
        this.overviewTitle = page.locator('[data-test="title"]');
        this.summaryItems = page.locator('[data-test="inventory-item"]');
        this.itemTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');

        // Checkout Complete
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.completeText = page.locator('[data-test="complete-text"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
    }

    // Enter customer information
    async enterCustomerInformation(firstName, lastName, postalCode) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    // Continue to overview
    async clickContinue() {
        await this.continueButton.click();
    }

    // Get validation message
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    // Close validation message
    async closeErrorMessage() {
        await this.errorCloseButton.click();
    }

    // Get checkout page heading
    async getPageTitle() {
        return await this.overviewTitle.textContent();
    }

    // Get product names in overview
    async getSummaryProductNames() {
        return await this.summaryItems.locator('[data-test="inventory-item-name"]').allTextContents();
    }

    // Get item subtotal
    async getItemTotal() {
        return await this.itemTotal.textContent();
    }

    // Get tax
    async getTax() {
        return await this.tax.textContent();
    }

    // Get final total
    async getTotal() {
        return await this.total.textContent();
    }

    // Finish order
    async clickFinish() {
        await this.finishButton.click();
    }

    // Get order confirmation
    async getConfirmationMessage() {
        return await this.completeHeader.textContent();
    }

    async backToProducts() {
        await this.backHomeButton.click();
    }
}

module.exports = CheckoutPage;
