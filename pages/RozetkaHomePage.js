export class RozetkaHomePage {
  constructor(page, steps) {
    this.page = page;
    this.steps = steps;
    this.searchInput = 'input[name="search"]';
    this.cartButton = '[href*="cart"], [data-testid*="cart"]';
  }

  async visit() {
    await this.page.goto('/');
  }

  async search(query) {
    await this.steps.waitUntilVisible(this.searchInput);
    await this.steps.pasteText(this.searchInput, query);
    await this.page.keyboard.press('Enter');
    await this.steps.waitForNetworkIdle(800);
  }

  async openCart() {
    await this.steps.clickIfVisible(`css=${this.cartButton}`);
  }
}