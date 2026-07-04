export default class CheckoutCompletePage {
  constructor(page) {
    this.page = page;

    this.completeHeader = page.locator(".complete-header");
    this.backHomeButton = page.locator("#back-to-products");
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}
