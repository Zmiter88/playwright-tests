# Playwright UI & API Automation

## Project Overview

This project is an automated testing framework built with **Playwright and TypeScript**.

It contains UI tests, API tests, and combined API + UI scenarios. The project demonstrates practical test automation techniques, including Page Object Model, custom fixtures, test data management, authentication, and CI/CD integration.

The tests cover two demo applications:
- [SauceDemo](https://www.saucedemo.com/)
- [Automation Exercise](https://automationexercise.com/)

## Tech Stack

- **Language:** TypeScript
- **Test Framework:** Playwright Test
- **Runtime:** Node.js
- **Package Manager:** npm
- **API Testing:** Playwright APIRequestContext
- **Design Pattern:** Page Object Model (POM)
- **Test Data:** Custom test data and fixtures
- **Environment Configuration:** dotenv
- **CI/CD:** GitHub Actions
- **Version Control:** Git

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── playwright.yml
├── config/
│   └── config.ts
├── fixtures/
│   ├── accountFixtures.ts
│   └── shoppingFixtures.ts
├── helpers/
│   └── cookieConsent.ts
├── pages/
│   ├── CartPage.ts
│   ├── Header.ts
│   ├── LoginPage.ts
│   ├── ProductDetailsPage.ts
│   ├── ProductsPage.ts
│   └── SideMenu.ts
├── test-data/
│   ├── loginData.ts
│   ├── ProductsData.ts
│   └── sortData.ts
├── tests/
│   ├── account-fixture.spec.ts
│   ├── api-ui.spec.ts
│   ├── api.spec.ts
│   ├── auth.setup.spec.ts
│   ├── cart.spec.ts
│   ├── login.spec.ts
│   ├── products.spec.ts
│   ├── shopping-fixture.spec.ts
│   └── sorting.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Prerequisites

Make sure the following tools are installed:

- Node.js 22 or later
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/Zmiter88/playwright-tests.git
cd playwright-tests
```

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

The project uses environment variables to manage application URLs and login credentials.

Create a `.env` file in the project root based on the provided example:

**Git Bash / macOS / Linux:**

```bash
cp .env.example .env
```

**PowerShell:**

```powershell
Copy-Item .env.example .env
```

Configure the following variables:

```env
SAUCEDEMO_BASE_URL=https://www.saucedemo.com
AUTOMATION_EXERCISE_BASE_URL=https://automationexercise.com
SAUCEDEMO_USERNAME=your_username
SAUCEDEMO_PASSWORD=your_password
```

Replace the placeholder credentials with valid test credentials.

**Important:** The `.env` file contains local configuration and is excluded from Git. Never commit real credentials.

## Running Tests

Run the complete test suite:

```bash
npm test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

Available Playwright projects:

- `setup` – prepares authentication state.
- `chromium` – Desktop Chrome.
- `firefox` – Desktop Firefox.
- `webkit` – Desktop Safari.
- `mobile-chrome` – Pixel 7 emulation.

The browser projects depend on the `setup` project, which prepares the authentication state before dependent tests run.

## Test Reports and Debugging

The project uses Playwright's HTML reporter.

Open the HTML report:

```bash
npx playwright show-report
```

The configuration also enables:
- Screenshots on test failure.
- Video recording retained on failure.
- Trace recording retained on failure.

These artifacts help investigate failed and flaky tests.

## CI/CD – GitHub Actions

The project uses GitHub Actions to execute automated tests on an Ubuntu runner.

The workflow is triggered by:
- Pushes to `main`.
- Pull requests targeting `main`.

The pipeline performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 22.
3. Installs dependencies using `npm ci`.
4. Installs Playwright browsers and system dependencies.
5. Executes the test suite.
6. Uploads Playwright reports and test results as workflow artifacts.

Environment variables are configured using GitHub Actions Variables and Secrets.

Test reports are retained as artifacts for 7 days.

## Notes

The tests use external demo applications. Their availability, response times, advertisements, and other third-party content may affect test stability.

A failed test does not always indicate a defect in the automation code; external application behavior should also be considered during investigation.