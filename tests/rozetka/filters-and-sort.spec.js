import { test } from '../../fixtures/base.js';

test('search, filter by brand, sort by cheapest', async ({ home, results }) => {
  await home.visit();
  await home.search('Ноутбук');
  await results.applyBrand('Lenovo');
  await results.sortByCheapest();
  await results.assertResultsContain('Lenovo');
});