export class RozetkaSearchResultsPage {
  constructor(page, steps) {
    this.page = page;
    this.steps = steps;
    this.productTitle = 'a.goods-tile__heading, .goods-tile__title a, a[data-goods-id]';
  }

  async assertResultsContain(text) {
    await this.steps.scrollIntoView('body');
    await this.page.locator('.goods-tile__title, a.goods-tile__heading, a').filter({ hasText: text }).first().waitFor({ state: 'visible' });
  }

  async applyBrand(brand) {
    await this.steps.scrollIntoView('body');
    const brandLabel = this.page.locator('label', { hasText: brand }).first();
    if (await brandLabel.isVisible()) {
      await brandLabel.click();
    }
    await this.steps.waitForNetworkIdle(800);
  }

  async sortByCheapest() {
    await this.steps.scrollIntoView('body');
    const sortSelect = this.page.locator('select').first();
    if (await sortSelect.isVisible()) {
      try { await sortSelect.selectOption({ index: 1 }); }
      catch { await this.page.getByText(/від дешевих до дорогих|дешеві/i).first().click(); }
    } else {
      await this.page.getByText(/від дешевих до дорогих|дешеві/i).first().click();
    }
    await this.steps.waitForNetworkIdle(1000);
  }

  async openFirstProduct() {
    await this.steps.scrollIntoView(this.productTitle);
    await this.page.locator(this.productTitle).first().click();
  }
}