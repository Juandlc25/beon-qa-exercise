import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { CartPage } from "../../pages/CartPage";
import { CheckoutPage } from "../../pages/CheckoutPage";

test.describe("SauceDemo — e-commerce critical path", () => {
  test("standard_user completes purchase with two distinct products", async ({
    page,
  }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/inventory\.html/);

    const addedNames = await inventory.addFirstDistinctProductsToCart(2);
    expect(addedNames.length).toBe(2);

    await expect(inventory.getCartBadge()).toHaveText("2");

    await inventory.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    const namesInCart = await cart.itemNames();
    for (const n of addedNames) {
      expect(namesInCart.map((x) => x.trim())).toContain(n.trim());
    }
    const qtys = await cart.quantities();
    expect(qtys.every((q) => q.trim() === "1")).toBeTruthy();
    await expect(cart.cartItems()).toHaveCount(2);

    await cart.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkout.fillShippingInfo("Jane", "Doe", "10001");
    await checkout.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkout.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);

    const header = await checkout.confirmationHeaderText();
    expect(header?.trim()).toContain("Thank you for your order!");
  });
});
