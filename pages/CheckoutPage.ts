import type { Page } from "@playwright/test";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillShippingInfo(first: string, last: string, postal: string) {
    await this.page.getByTestId("firstName").fill(first);
    await this.page.getByTestId("lastName").fill(last);
    await this.page.getByTestId("postalCode").fill(postal);
  }

  async continue() {
    await this.page.getByTestId("continue").click();
  }

  async finish() {
    await this.page.getByTestId("finish").click();
  }

  async confirmationHeaderText() {
    return this.page.locator(".complete-header").textContent();
  }
}
