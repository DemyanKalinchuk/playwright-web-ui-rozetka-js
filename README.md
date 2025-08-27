# Playwright + JS Web UI — Rozetka

A Playwright (JavaScript, ESM) test framework inspired by your Cypress project:
https://github.com/DemyanKalinchuk/cypress-web-ui-rozetka

## Highlights
- Page Object Model (Home, Search Results, Product, Cart)
- Reusable **Steps** helper for robust actions/waits
- Base fixtures that inject steps & pages into tests
- HTML report, traces on retry, cross-browser
- GitHub Actions workflow

## Quick start
```bash
npm install
npm run install:pw      # downloads Playwright browsers
npm test                # run tests (headless)
npm run report          # view HTML report
npm run test:ui         # Playwright UI mode
```

## Configuration
- Set `WEB_BASE_URL` in a `.env` file (see `.env.example`) if needed.

## Structure
```
playwright-web-ui-rozetka-js/
├─ playwright.config.js
├─ package.json
├─ .env.example
├─ fixtures/
│  └─ base.js
├─ utils/
│  └─ baseStep.js
├─ pages/
│  ├─ RozetkaHomePage.js
│  ├─ RozetkaSearchResultsPage.js
│  ├─ RozetkaProductPage.js
│  └─ RozetkaCartPage.js
└─ tests/rozetka/
   ├─ smoke.spec.js
   ├─ filters-and-sort.spec.js
   ├─ cart-flow.spec.js
   └─ negative-search.spec.js
```