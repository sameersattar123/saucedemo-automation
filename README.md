# SauceDemo Test Automation Framework

## Project Overview

This project contains an end-to-end test automation framework for [SauceDemo](https://www.saucedemo.com/), developed using **Playwright** and **JavaScript**.

The framework automates key e-commerce application workflows, including Login, Products, Cart, and Checkout, following automation best practices such as Page Object Model (POM), reusable methods, test data management, assertions, and HTML reporting.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Browser:** Chromium (Desktop Chrome)
- **Reporting:** Playwright HTML Reporter
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions

## Project Structure

```text
saucedemo-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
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
├── utils/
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
- Verify login with invalid credentials.
- Verify locked-out user behavior.
- Verify navigation to the Products page after successful login.
- Verify login functionality with different valid user accounts.

### 2. Products Module

- Verify Products page is displayed after login.
- Verify total number of products.
- Verify product sorting by name (A–Z).
- Verify product sorting by price (Low to High).
- Verify product sorting by price (High to Low).
- Verify product details page, including product name, price, and description.

### 3. Cart Module

- Verify navigation to the shopping cart.
- Verify adding a single product to the cart.
- Verify adding multiple products to the cart.
- Verify product names and prices in the cart.
- Verify removing products from the cart.
- Verify Continue Shopping functionality.
- Verify empty cart behavior.

### 4. Checkout Module

- Verify Checkout Information page.
- Verify validation when all customer information fields are empty.
- Verify Last Name validation.
- Verify Postal Code validation.
- Verify successful submission of customer information.
- Verify Checkout Overview page.
- Verify product details in the order summary.
- Verify item subtotal, tax, and final total.
- Verify successful order completion.
- Verify order confirmation message.
- Verify Back Home functionality.

## Framework Design

### Page Object Model (POM)

The framework follows the Page Object Model design pattern.

Each application module has a separate page class containing its locators and reusable methods.

**Benefits:**
- Improved code reusability.
- Easier test maintenance.
- Separation of test logic and page interactions.
- Reduced code duplication.

### Test Data Management

Test data is maintained separately in JSON files under the `test-data` directory.

This approach separates test data from test scripts and makes credentials and other test inputs easier to maintain.

### Assertions and Locators

- Playwright locators are used to interact with application elements.
- Assertions validate expected application behavior.
- Playwright's auto-waiting mechanism handles element synchronization.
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

### 4. Install Chromium

```bash
npx playwright install chromium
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
npx playwright test --headed
```

### Run a specific module

**Login:**

```bash
npx playwright test tests/login.spec.js
```

**Products:**

```bash
npx playwright test tests/products.spec.js
```

**Cart:**

```bash
npx playwright test tests/cart.spec.js
```

**Checkout:**

```bash
npx playwright test tests/checkout.spec.js
```

### Debug tests

```bash
npx playwright test --headed --debug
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

## Continuous Integration (CI/CD)

GitHub Actions is used to execute automated tests as part of the CI workflow.

The workflow installs the required dependencies, sets up Chromium, and executes the Playwright test suite.

This helps validate application workflows automatically through CI.

## Application Under Test

**Website:** [https://www.saucedemo.com/](https://www.saucedemo.com/)

SauceDemo is a sample e-commerce application used for practicing and demonstrating web application testing and automation.

## Author

**Sameer Sattar**

QA Engineer | Software Quality Assurance

**Skills Demonstrated:** Manual Testing, Playwright Automation, JavaScript, Page Object Model, Test Case Design, End-to-End Testing, and CI/CD.

---

*This project was developed as part of a QA Engineer technical assignment.*