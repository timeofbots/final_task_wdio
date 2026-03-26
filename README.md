Project: UI automation tests using WebdriverIO + Mocha + Chai with Page Object Model (POM).

## 🔍 Overview

Tests cover the UI workflow on https://www.saucedemo.com (Sauce Labs demo store).

- Author: Nadzeya Azarava
- Type: E2E UI regression on Firefox and Microsoft Edge
- Architecture: POM with page/component separation

## 🧩 Project Structure

- `package.json` — `npm test` runs WebdriverIO
- `src/config/wdio.conf.js` — WDIO configuration
- `src/specs/` — test specs
  - `sorting.spec.js` — price sorting validation
  - `cart.spec.js` — add/remove in cart using data from `src/test-data/cart.data.js`
- `src/po/` — Page Objects
  - `pages/login.page.js`, `pages/inventory.page.js`, `po/pages/index.js`
  - `components/` — components and locators
- `src/test-data/cart.data.js` — test data for cart scenarios
- `allure-results/` — Allure report output
- `artifacts/` — artifacts (if any)

## 🛠 Technology Stack

- Node.js
- WebdriverIO 9
- Mocha
- Chai
- @wdio/allure-reporter

## 🚀 Setup

1. Clone the repository
2. Change directory
   
   cd e:/Business/JS/final_task_wdio
3. Install dependencies
   
   npm install
   

## ▶ Test Run

npm test


This runs `wdio run src/config/wdio.conf.js`.

## 🧪 Test Cases

### UC-1: Sorting Validation (`src/specs/sorting.spec.js`)
- Logs in as a standard user (`standard_user` / `secret_sauce`)
- Selects `Price (low to high)` sort option in inventory
- Reads all item prices and verifies the actual array is sorted ascending

### UC-2: Cart Stage Logic (`src/specs/cart.spec.js`)
- Reloads browser session before each test
- Logs in
- For each dataset:
  - adds items from `itemsToAdd`
  - checks cart badge counter
  - removes items from `itemToRemove`
  - checks cart badge counter again

## 📦 Page Object Model (POM)

- `src/po/pages/login.page.js`:
  - `loginAs()` opens homepage and logs in

- `src/po/pages/inventory.page.js`:
  - `primaryHeader` — top panel component (cart badge)
  - `secondaryHeader` — sort dropdown
  - `inventory` — item list with buttons

- `src/po/components/*`:
  - `BaseComponent` — base root element
  - `LoginComponent` — login form
  - `PrimaryHeaderComponent` — cart badge locator
  - `SecondaryHeaderComponent` — sort select locator
  - `InventoryComponent` — item interactions, add/remove, price parsing

## 🧾 Allure (optional)

If Allure CLI is installed (e.g., `npm i -g allure-commandline`):

npx allure generate --clean
npx allure open



## ✅ Quick Checklist

1. `npm install`
2. `npm test`
3. Confirm both specs pass
4. Use Allure for a visual report