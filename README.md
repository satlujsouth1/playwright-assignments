# Playwright – Assignment 6

Parallel execution, cross-browser testing (Chromium, Firefox, WebKit), Allure reports, GitHub Actions and Jenkins.

## Project structure

| File / Folder | Purpose |
|---|---|
| `playwright.a6.config.js` | Config: 3 browser projects, parallel workers, retries, timeouts, HTML + Allure reporters |
| `assignment6/cross-browser.spec.js` | Sample tests run on all 3 browsers |
| `.github/workflows/playwright.yml` | GitHub Actions workflow – runs the tests and uploads the reports |
| `Jenkinsfile` | Jenkins Declarative Pipeline – checkout, install, test, publish HTML report |
| `package.json` | Dependencies: `@playwright/test`, `allure-playwright`, `allure` |

## Setup

```bash
npm install
npx playwright install
```

## Run the tests

```bash
# all tests on Chromium, Firefox and WebKit (3 tests x 3 browsers = 9)
npx playwright test --config playwright.a6.config.js

# one browser only
npx playwright test --config playwright.a6.config.js --project=firefox

# choose the number of parallel workers
npx playwright test --config playwright.a6.config.js --workers=3

# list the tests without running them
npx playwright test --config playwright.a6.config.js --list
```

## Reports

```bash
# Playwright HTML report
npx playwright show-report playwright-report-a6

# Allure report
npx allure generate ./allure-results
npx allure open ./allure-report
```

## Debugging

```bash
# Playwright Inspector
npx playwright test --config playwright.a6.config.js --debug

# record a trace for every test and open it
npx playwright test --config playwright.a6.config.js --trace on
npx playwright show-trace test-results/<test-folder>/trace.zip
```

On Windows, `PWDEBUG` can be used instead of `--debug`: `set PWDEBUG=1` (Command Prompt) or `$env:PWDEBUG=1` (PowerShell).

## CI/CD

- **GitHub Actions:** the workflow in `.github/workflows/playwright.yml` runs on every push and pull request to `main`. Results are in the **Actions** tab; the Playwright and Allure reports can be downloaded from the run's **Artifacts**.
- **Jenkins:** create a Pipeline job using *Pipeline script from SCM* pointing to this repository and the `Jenkinsfile`. Requires the NodeJS (tool name `NodeJS-22`), HTML Publisher and Git plugins.

## Sites under test

- https://example.com
- https://practicetestautomation.com/practice-test-login/ (username `student`, password `Password123`, published on the site for practice)
