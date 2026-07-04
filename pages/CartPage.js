export default class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = page.locator(".cart_item");
    this.checkoutButton = page.locator("#checkout");
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
