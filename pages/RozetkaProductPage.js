export class RozetkaProductPage {
  constructor(page, steps) {
    this.page = page;
    this.steps = steps;
  }

  async addToCart() {
    await this.steps.clickIfVisible(/купити|до кошика|в кошик/i);
    await this.steps.waitForNetworkIdle(1000);
  }

  async goToCartFromModal() {
    await this.steps.clickIfVisible(/перейти до кошика|оформити замовлення/i);
  }
}