import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, checkoutInfo } from '../fixtures/users';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  await new InventoryPage(page).expectLoaded();
});

test.describe('Shopping flow', () => {
  test('add two products to cart and complete checkout @smoke', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await inventory.expectCartCount(2);

    await inventory.openCart();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();

    const checkout = new CheckoutPage(page);
    await checkout.startCheckout();
    await checkout.fillCustomerInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    await checkout.finishOrder();
    await checkout.expectOrderComplete();
  });

  test('products can be sorted by price, low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');

    const priceTexts = await inventory.productPrices.allTextContents();
    const prices = priceTexts.map((text) => parseFloat(text.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('products can be sorted by name, Z to A', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('za');

    const names = await inventory.productNames.allTextContents();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(sorted);
  });
});
