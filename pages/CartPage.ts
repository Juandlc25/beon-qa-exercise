import type { Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  cartItems() {
    return this.page.locator(".cart_item");
  }

  async itemNames(): Promise<string[]> {
    return this.page
      .locator(".cart_item .inventory_item_name")
      .allTextContents();
  }

  async quantities(): Promise<string[]> {
    return this.page.locator(".cart_quantity").allTextContents();
  }

  async proceedToCheckout() {
    await this.page.getByTestId("checkout").click();
  }
}
