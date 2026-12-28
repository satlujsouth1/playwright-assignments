# Playwright Assignments 1 & 2

## Setup

```bash
npm install
npx playwright install
```

## Assignment 1 – Introduction, Setup & Architecture

```bash
node assignment1/q5-open-example.js
node assignment1/q6-iphone13.js
npx playwright test assignment1
```

## Assignment 2 – Selectors, Locators & UI Element Handling

```bash
npx playwright test assignment2
npx playwright test assignment2/q3-text-box.spec.js
npx playwright test assignment2/q4-checkbox.spec.js
npx playwright test assignment2/q5-select-menu.spec.js
npx playwright test assignment2/q6-filter-locators.spec.js
npx playwright test assignment2/q7-keyboard-copy.spec.js
```

Add `--headed` to watch the browser. Screenshots are saved in `screenshots/`.

`assignment2/helpers/blockAds.js` blocks advertisement requests on demoqa.com so the pages load faster and ads do not cover the elements.

## Assignment 3 – Frames, Pop-ups, Assertions & Waiting Strategies

```bash
npx playwright test assignment3
```

`q2-soft-assertions.spec.js` contains wrong assertions **on purpose** and is marked with `test.fail()`, so it is reported as an expected failure (counted as passed).

## Assignment 4 – Test Runner, Configuration & Fixtures

Assignment 4 uses its own config (`playwright.a4.config.js`: baseURL demoqa.com, 3 workers, 1 retry, screenshot on failure):

```bash
npx playwright test --config playwright.a4.config.js
npx playwright test --config playwright.a4.config.js --grep @smoke
npx playwright test --config playwright.a4.config.js assignment4/q7-headed-headless.spec.js --headed
```

## AI-Powered QE Assignment 3 – AI Reporting, Accessibility & Visual Testing

Uses its own config `playwright.ai3.config.js` and the `@axe-core/playwright` package (`npm install` adds it).

```bash
npm install
npx playwright test --config playwright.ai3.config.js ai-assignment3/q6-visual.spec.js --grep-invert @v2 --update-snapshots
npx playwright test --config playwright.ai3.config.js ai-assignment3/q8-mini-project.spec.js -g VT01 --update-snapshots
npx playwright test --config playwright.ai3.config.js
npx playwright show-report playwright-report-ai3
```

Accessibility JSON reports are written to `ai-assignment3/reports/`. Three tests fail on purpose: the original Q2 script, the Q6 V2 visual test and the Q8 visual_user test.
