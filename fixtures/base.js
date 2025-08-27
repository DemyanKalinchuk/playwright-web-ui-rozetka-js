import { test as base, expect } from '@playwright/test';
import { Steps } from '../utils/baseStep.js';
import { RozetkaHomePage } from '../pages/RozetkaHomePage.js';
import { RozetkaSearchResultsPage } from '../pages/RozetkaSearchResultsPage.js';
import { RozetkaProductPage } from '../pages/RozetkaProductPage.js';
import { RozetkaCartPage } from '../pages/RozetkaCartPage.js';

export const test = base.extend({
  steps: async ({ page }, use, testInfo) => {
    const steps = new Steps(page, testInfo);
    await use(steps);
  },
  home: async ({ page, steps }, use) => { await use(new RozetkaHomePage(page, steps)); },
  results: async ({ page, steps }, use) => { await use(new RozetkaSearchResultsPage(page, steps)); },
  product: async ({ page, steps }, use) => { await use(new RozetkaProductPage(page, steps)); },
  cart: async ({ page, steps }, use) => { await use(new RozetkaCartPage(page, steps)); },
});

export { expect };