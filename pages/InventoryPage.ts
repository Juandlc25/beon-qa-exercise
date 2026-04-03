import { expect, type Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async getVisibleProductNames(): Promise<string[]> {
    return this.page
      .locator(".inventory_item .inventory_item_name")
      .allTextContents();
  }

  async addFirstDistinctProductsToCart(count: number) {
    const names = await this.getVisibleProductNames();
    const unique = [...new Set(names.map((n) => n.trim()))].filter(Boolean);
    const toAdd = unique.slice(0, count);
    expect(toAdd.length).toBeGreaterThanOrEqual(count);

    for (const productName of toAdd) {
      const row = this.page.locator(".inventory_item").filter({
        has: this.page.locator(".inventory_item_name", {
          hasText: productName,
        }),
      });
      await row.getByRole("button", { name: /add to cart/i }).click();
    }
    return toAdd;
  }

  getCartBadge() {
    return this.page.locator(".shopping_cart_badge");
  }

  async openCart() {
    await this.page.locator("a.shopping_cart_link").click();
  }
}
