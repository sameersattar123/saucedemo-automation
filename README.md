# SauceDemo Test Automation Framework

## Project Overview

This project contains an end-to-end test automation framework for [SauceDemo](https://www.saucedemo.com/), developed using **Playwright** and **JavaScript**.

The purpose of this project is to automate the main application workflows, including Login, Products, Cart, and Checkout, while following automation best practices such as Page Object Model (POM), reusable methods, test data management, assertions, and HTML reporting.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Browser:** Chromium
- **Reporting:** Playwright HTML Reporter
- **Version Control:** Git and GitHub

## Project Structure

```text
saucedemo-automation/
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── test-data/
│   └── users.json
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Automated Test Coverage

### 1. Login Module

- Verify successful login with valid credentials.
- Verify login validation with invalid credentials.
- Verify login validation with empty fields.
- Verify locked-out user behavior.
- Verify navigation to the Products page after successful login.

### 2. Products Module

- Verify Products page is displayed after login.
- Verify product names and prices.
- Verify adding products to the cart.
- Verify removing products from the cart.
- Verify product sorting functionality.
- Verify shopping cart badge updates correctly.

### 3. Cart Module

- Verify navigation to the shopping cart.
- Verify added products are displayed in the cart.
- Verify product names and prices.
- Verify removing products from the cart.
- Verify Continue Shopping functionality.
- Verify navigation to Checkout.

### 4. Checkout Module

- Verify Checkout Information page.
- Verify validation when all customer information fields are empty.
- Verify First Name validation.
- Verify Last Name validation.
- Verify Postal Code validation.
- Verify successful submission of customer information.
- Verify Checkout Overview page.
- Verify product details in the order summary.
- Verify item subtotal, tax, and final total.
- Verify successful order completion.
- Verify order confirmation message.
- Verify Back Home functionality.

*Note: The scenarios above describe the intended coverage. Actual execution results should be verified against the implemented test cases.*

## Framework Design

### Page Object Model (POM)

The framework follows the Page Object Model design pattern.

Each application module has a separate page class containing its locators and reusable actions.

Benefits:
- Improved code reusability.
- Easier maintenance.
- Separation of test logic and page interactions.
- Reduced code duplication.

### Test Data Management

Test data is maintained separately in JSON files under the `test-data` directory.

This approach keeps test data separate from test scripts and makes it easier to maintain and update credentials.

### Assertions and Locators

- Playwright locators are used to interact with application elements.
- Assertions validate expected application behavior.
- Playwright's auto-waiting mechanism is used to handle element synchronization.
- Explicit waits are avoided unless necessary.

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sameersattar123/saucedemo-automation.git
```

### 2. Navigate to the project directory

```bash
cd saucedemo-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests on Chromium

```bash
npx playwright test --project=chromium
```

### Run tests in headed mode

```bash
npx playwright test --project=chromium --headed
```

### Run a specific module

Login:

```bash
npx playwright test tests/login.spec.js
```

Products:

```bash
npx playwright test tests/products.spec.js
```

Cart:

```bash
npx playwright test tests/cart.spec.js
```

Checkout:

```bash
npx playwright test tests/checkout.spec.js
```

### Debug tests

```bash
npx playwright test --project=chromium --headed --debug
```

## Test Reporting

The framework uses Playwright's built-in HTML reporter.

After test execution, open the HTML report using:

```bash
npx playwright show-report
```

The report provides:
- Passed test cases.
- Failed test cases.
- Execution details.
- Error information.
- Test duration.

## Application Under Test

**Website:** https://www.saucedemo.com/

SauceDemo is a sample e-commerce application used for practicing and demonstrating web application testing and automation.

## Author

**Sameer Sattar**

QA Engineer | Software Quality Assurance

**Skills demonstrated:** Manual Testing, Playwright Automation, JavaScript, Page Object Model, Test Case Design, and End-to-End Testing.

---

*This project was developed as part of a QA Engineer technical assignment.*