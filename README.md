# QA Automation Demo — Playwright + TypeScript

![Playwright Tests](https://github.com/ahmad007-svg/qa-automation-demo-playwright/actions/workflows/playwright.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)

Hi, I'm Ahmad. This is a small Playwright + TypeScript project I built to practise modern test automation and to show how I structure a test suite: Page Object Model, separate test data, cross-browser runs and CI on GitHub Actions.

> Note: this is a demo project against public test sites (SauceDemo and JSONPlaceholder), not client work. My day-to-day automation experience is mainly Selenium WebDriver (C#), Postman, JMeter and CI/CD. More about me on my [portfolio](https://my-portfolio-xi-snowy-87.vercel.app/).

## What is tested

| Area | Coverage |
| --- | --- |
| Login | Successful login, locked-out user, empty credentials, wrong password |
| Shopping flow | Add products to cart, cart badge count, full checkout journey |
| Sorting | Products sorted by price (low → high) and by name (Z → A), verified against the UI data |
| API | GET/POST requests, status codes, response shape validation, 404 handling |

## Tech stack

- **Playwright Test** — web-first assertions, auto-waiting, traces, screenshots and video on failure
- **TypeScript** — strict mode, typechecked in CI
- **Page Object Model** — `pages/` keeps selectors and actions out of the tests
- **Fixtures / test data** — `fixtures/users.ts`, no hard-coded data scattered in specs
- **GitHub Actions** — runs typecheck + Chromium tests on every push, uploads the HTML report

## Project structure

```text
├── .github/workflows/playwright.yml   # CI pipeline
├── fixtures/users.ts                  # Test data (public demo credentials)
├── pages/                             # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts                  # Authentication scenarios
│   ├── shopping.spec.ts               # Cart, sorting and checkout
│   └── api.spec.ts                    # REST API tests
├── playwright.config.ts               # Browsers, reporters, retries, base URL
└── package.json
```

## Run it locally

```bash
# 1. Install dependencies
npm install

# 2. Install browsers
npx playwright install

# 3. Run all tests (Chromium, Firefox, WebKit, mobile Chrome)
npm test

# Useful variations
npm run test:smoke     # only @smoke tests
npm run test:headed    # watch the browser
npm run test:ui        # Playwright UI mode
npm run report         # open the HTML report
npm run typecheck      # TypeScript check
```

Run a single browser project:

```bash
npx playwright test --project=chromium
```

Point the suite at another environment:

```bash
BASE_URL=https://www.saucedemo.com npm test
```

## Design decisions

- **User-facing locators first** — `getByRole`, `getByPlaceholder`, and stable `data-test` attributes instead of brittle CSS/XPath.
- **Web-first assertions** — `expect(locator).toBeVisible()` etc. No fixed sleeps (`waitForTimeout`) anywhere.
- **Independent tests** — each test logs in fresh; no shared state between specs.
- **Failure evidence** — trace on first retry, screenshot and video retained on failure, HTML + JUnit reports for CI.

## About me

**Ahmad Raza** — QA Engineer (Manual & Automation) in Barcelona, Spain.
3+ years across HR/payroll and ERP systems: Selenium WebDriver (C#) automation that cut manual regression by 45%, API testing with Postman, performance testing with JMeter, and testing of AI/ML features.

- Portfolio: https://my-portfolio-xi-snowy-87.vercel.app/
- LinkedIn: https://www.linkedin.com/in/ahmadrazasqa
- GitHub: https://github.com/ahmad007-svg
