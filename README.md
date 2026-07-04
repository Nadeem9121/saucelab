# Playwright Automation Framework

A production-ready UI Automation Framework built using **Playwright**, **JavaScript**, **Page Object Model (POM)**, and **Allure Reporting**.

The framework demonstrates modern automation best practices including reusable page objects, authentication reuse using storage state, reporting, screenshots, videos, traces, and clean project architecture.

---

## Tech Stack

- Playwright
- JavaScript (ES6 Modules)
- Node.js
- Page Object Model (POM)
- Allure Report
- HTML Report

---

## Project Structure

```text
PlaywrightDemo
│
├── auth/
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── CheckoutCompletePage.js
│   └── MenuPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── inventory.spec.js
│   └── purchase.spec.js
│
├── utils/
│   ├── allureHelper.js
│   └── constants.js
│
├── global.setup.js
├── global.teardown.js
├── playwright.config.js
├── package.json
└── README.md
```

---

## Features

- Page Object Model (POM)
- Global Setup & Teardown
- Storage State Authentication
- Environment Variables
- Reusable Page Objects
- Reusable Allure Helper
- HTML Report
- Allure Report
- Screenshots on Failure
- Video Recording on Failure
- Trace Recording
- Hooks (beforeEach)
- Modular Test Design
- ES Modules
- Easily Extendable

---

## Test Scenarios

### Login

- Verify user is logged in

### Inventory

- Verify products are displayed
- Verify product count
- Add multiple products to cart

### Purchase Flow

- Add products
- Open cart
- Checkout
- Fill customer information
- Verify overview
- Complete order
- Logout

---

## Installation

Clone the repository

```bash
git clone https://github.com/Nadeem9121/saucelab.git
```

Move into project

```bash
cd PlaywrightDemo
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

## Environment Variables

Create a `.env` file

```env
BASE_URL=https://www.saucedemo.com

APP_USERNAME=standard_user
APP_PASSWORD=secret_sauce

HEADLESS=false
TIMEOUT=30000
```

---

## Running Tests

Run all tests

```bash
npm test
```

Run headed mode

```bash
npm run test:headed
```

Run UI mode

```bash
npm run test:ui
```

---

## HTML Report

Generate

```bash
npm run report
```

---

## Allure Report

Generate

```bash
npm run allure:generate
```

Open

```bash
npm run allure:open
```

Serve

```bash
npm run allure:serve
```

---

## Reports

The framework automatically captures

- Screenshots
- Videos
- Traces
- Logs
- Allure Steps

---

## Design Pattern

This framework follows

- Page Object Model
- Single Responsibility Principle
- Reusable Components
- Modular Architecture

---

## Author

**Nadeem Ashraf**

Automation QA Engineer

LinkedIn:
https://www.linkedin.com/in/muhammad-nadeem-ashraf-60758b1a7/
