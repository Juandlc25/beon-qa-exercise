# BEON QA Automation Exercise

**TypeScript + Playwright** project: API tests (Restful-Booker) and UI tests (SauceDemo) using the Page Object Model.

## Requirements

- Node.js 18+
- After cloning or installing dependencies, install Playwright browsers (must match your CPU, e.g. Apple Silicon vs Intel):

```bash
npm install
npx playwright install chromium
```

## Running tests

| Command               | Description                      |
| --------------------- | -------------------------------- |
| `npm test`            | All tests (API + UI)             |
| `npm run test:api`    | API only (`tests/api`)           |
| `npm run test:ui`     | UI only (`tests/ui`)             |
| `npm run test:headed` | UI in headed mode                |
| `npm run report`      | Opens the Playwright HTML report |

The API uses absolute URLs to `restful-booker.herokuapp.com`. The UI uses `baseURL` `https://www.saucedemo.com` (set in `playwright.config.ts`).

## Architecture

- **API** (`tests/api/restful-booker.spec.ts`): chains requests with Playwright’s `request` client; `bookingid`, booking body, and auth token are reused across steps.
- **UI** (`tests/ui/`): Page Objects in `pages/` (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`) to separate element location and actions from the flow in the spec.
- **Reporting**: Playwright HTML reporter (`reporter: html` in config).

## Manual bug report (`problem_user` user)

Exploration on SauceDemo with `problem_user` / `secret_sauce`.

| Field                  | Detail                                                                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Title**              | Incorrect or broken product images in the catalog                                                                                                                                                                          |
| **Description**        | After logging in as `problem_user`, item thumbnails on the inventory page do not match the displayed product or show as failed image loads, which prevents visually identifying items and undermines trust in the listing. |
| **Steps to reproduce** | 1. Go to `https://www.saucedemo.com`. 2. User `problem_user`, password `secret_sauce`. 3. After login, observe the product grid on `/inventory.html`.                                                                      |
| **Expected result**    | Each card shows the correct image for the product name and price.                                                                                                                                                          |
| **Actual result**      | Images do not match the product or fail to load, producing an inconsistent experience compared to `standard_user`.                                                                                                         |
| **Severity**           | Medium (does not block checkout but hurts usability and trust; risk of human error when picking products).                                                                                                                 |

---
