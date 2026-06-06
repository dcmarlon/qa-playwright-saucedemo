# QA Automation Portfolio — Sauce Demo (Playwright + TypeScript)

End-to-end test suite for [Sauce Demo](https://www.saucedemo.com), built as a
portfolio piece demonstrating Playwright automation, cross-browser testing,
CI integration, and QA documentation practice.

[![Playwright Tests](https://github.com/<your-username>/qa-playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)](https://github.com/<your-username>/qa-playwright-saucedemo/actions/workflows/playwright.yml)

---

## About the Author

**Marlon Del Castillo** — Software QA Engineer with 8+ years across QA,
mobile development, and system integration.

Currently testing Unity-based mobile and WebGL apps for a US-based product
team (Denver, fully remote). Prior experience includes mobile QA at
Accenture (iOS/Android), Xamarin/.NET development, and embedded C/C++
test automation for automotive ECUs.

- [LinkedIn](https://www.linkedin.com/in/dcmarlons/)
- Email: dc.malonex@gmail.com
- Available for part-time freelance QA work — 8–10 hrs/week, evenings and
  weekends PHT, overlap with US Pacific and EU hours

---

## What This Repository Demonstrates

- **E2E test coverage** across authentication, catalog, cart, and checkout
- **Cross-browser execution** on Chromium, Firefox, and WebKit
- **Negative test cases** alongside happy paths (invalid login, locked
  users, form validation)
- **Data-driven testing** with centralized fixtures
- **CI integration** via GitHub Actions — tests run on every push and PR
- **QA documentation practice** — see [`/docs`](./docs) for a sample test
  plan and bug report formatted as I'd file them in a real engagement

## Stack

- **Playwright 1.48+** — test runner and browser automation
- **TypeScript** — type-safe test authoring
- **Node.js 20+** — runtime
- **GitHub Actions** — CI

## Test Coverage

| Area              | File                                                  | Scenarios |
|-------------------|-------------------------------------------------------|-----------|
| Auth — valid      | `tests/auth/login-valid.spec.ts`                      | 3         |
| Auth — invalid    | `tests/auth/login-invalid.spec.ts`                    | 4         |
| Auth — locked     | `tests/auth/login-locked-user.spec.ts`                | 1         |
| Catalog listing   | `tests/catalog/product-listing.spec.ts`               | 3         |
| Catalog sorting   | `tests/catalog/product-sorting.spec.ts`               | 4         |
| Cart — add        | `tests/cart/add-to-cart.spec.ts`                      | 4         |
| Cart — remove     | `tests/cart/remove-from-cart.spec.ts`                 | 3         |
| Checkout — flow   | `tests/checkout/checkout-happy-path.spec.ts`          | 2         |
| Checkout — form   | `tests/checkout/checkout-validation.spec.ts`          | 4         |

**Total: 28 scenarios across 9 test files, running on 3 browsers = 84 test runs per CI build.**

## Quick Start

### Prerequisites

- Node.js 20 or higher
- npm

### Install and Run

```bash
git clone https://github.com/<your-username>/qa-playwright-saucedemo.git
cd qa-playwright-saucedemo
npm install
npx playwright install

# Run all tests across all browsers
npm test

# Run with the Playwright UI (recommended for development)
npm run test:ui

# Run only Chromium tests
npm run test:chromium

# View the last test report
npm run report
```

## Project Structure

```
qa-playwright-saucedemo/
├── tests/
│   ├── auth/          Login scenarios (valid, invalid, locked-out)
│   ├── catalog/       Product listing and sorting
│   ├── cart/          Cart add/remove operations
│   └── checkout/      Checkout flow and form validation
├── fixtures/
│   └── users.json     Centralized test user credentials
├── docs/
│   ├── test-plan.md         Sample test plan document
│   └── sample-bug-report.md Sample Jira-style bug report
├── .github/workflows/
│   └── playwright.yml CI configuration
├── playwright.config.ts Test runner configuration
└── package.json
```

## Notes on Approach

This suite prioritizes **realistic regression coverage** over exhaustive
testing. In a real client engagement, I would:

- Expand coverage based on the team's risk areas and release cadence
- Refactor to a Page Object Model once the suite grows beyond ~30 tests
- Integrate with the existing CI/CD pipeline (Jenkins, CircleCI, etc.)
- Add visual regression testing (Percy, Chromatic) for UI-heavy products
- Layer API testing alongside UI tests for faster feedback on data flows

See [`docs/test-plan.md`](./docs/test-plan.md) for the full coverage strategy
and explicitly out-of-scope items.

## Why Playwright over Cypress / Selenium?

- **Multi-browser by default** — Cypress only added cross-browser recently
  and still has limited WebKit support
- **Faster execution** — parallel by default, fewer flaky waits
- **Better debugging** — built-in trace viewer, time-travel debugging,
  HTML reports with screenshots and videos
- **Modern auto-waiting** — fewer manual `wait` calls than Selenium
- **TypeScript-first** — type-safe selectors and assertions out of the box

## License

MIT
