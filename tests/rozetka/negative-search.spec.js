import { test, expect } from '../../fixtures/base.js';

test('negative search - no results message', async ({ home }) => {
  await home.visit();
  const gibberish = 'zxqv-not-real-12345';
  await home.search(gibberish);
  const msg = home.page.getByText(/нічого не знайдено|нічого не найдено|no results/i).first();
  await expect(msg).toBeVisible();
});