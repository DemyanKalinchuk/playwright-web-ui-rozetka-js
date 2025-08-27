import { test } from '../../fixtures/base.js';

test('add product to cart and open cart', async ({ home, results, product, cart }) => {
  await home.visit();
  await home.search('Навушники');
  await results.openFirstProduct();
  await product.addToCart();
  await product.goToCartFromModal();
  await cart.assertHasItems();
});