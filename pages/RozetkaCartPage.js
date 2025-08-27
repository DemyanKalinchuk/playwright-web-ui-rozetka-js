import { expect } from '@playwright/test';
export class RozetkaCartPage {
  constructor(page, steps) {
    this.page = page;
    this.steps = steps;
  }

  async assertHasItems() {
    await expect(this.page.getByText(/кошик|корзина/i)).toBeVisible();
    const itemVisible = await this.page.locator('[data-testid*="cart"], .cart-product').first().isVisible();
    expect(itemVisible).toBeTruthy();
  }

  async removeAllItems() {
    const removeBtn = this.page.getByText(/видалити|remove/i).first();
    if (await removeBtn.isVisible()) await removeBtn.click();
  }
}