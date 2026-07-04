export default class InventoryPage {
  constructor(page) {
    this.page = page;

    this.products = page.locator(".inventory_item");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.cartLink = page.locator(".shopping_cart_link");
  }

  async open() {
    await this.page.goto("/inventory.html");
  }

  addProductButton(productName) {
    return this.page.locator(
      `.inventory_item:has-text("${productName}") button`,
    );
  }

  async addToCart(productName) {
    await this.addProductButton(productName).click();
  }

  async addProductsToCart(...products) {
    for (const product of products) {
      await this.addToCart(product);
    }
  }

  async openCart() {
    await this.cartLink.click();
  }

  async hasProducts() {
    return (await this.products.count()) > 0;
  }

  async getProductCount() {
    return await this.products.count();
  }

  async getCartCount() {
    return Number(await this.cartBadge.textContent());
  }
}
