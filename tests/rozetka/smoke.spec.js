import { test, expect } from '../../fixtures/base.js';

test('opens homepage and searches for iPhone 15', async ({ home, results }) => {
  await home.visit();
  await home.search('iPhone 15');
  await results.assertResultsContain('iPhone');
});