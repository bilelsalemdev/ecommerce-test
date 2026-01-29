import { test, expect } from '../../fixtures/test-base';
import { Users, Products, TOTAL_PRODUCTS } from '../../data';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test.describe('Add to Cart - Inventory Page', () => {
    test('should add single product to cart @smoke @critical', async ({ inventoryPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);

      const cartCount = await inventoryPage.getCartBadgeCount();
      expect(cartCount).toBe(1);
      expect(await inventoryPage.isRemoveButtonVisible(Products.backpack.name)).toBe(true);
    });

    test('should add multiple products to cart @smoke', async ({ inventoryPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.addToCart(Products.boltTShirt.name);

      const cartCount = await inventoryPage.getCartBadgeCount();
      expect(cartCount).toBe(3);
    });

    test('should add all products to cart @regression', async ({ inventoryPage }) => {
      await inventoryPage.addAllToCart();

      const cartCount = await inventoryPage.getCartBadgeCount();
      expect(cartCount).toBe(TOTAL_PRODUCTS);
    });

    test('should change button from Add to Remove after adding @regression', async ({ inventoryPage }) => {
      expect(await inventoryPage.isAddToCartButtonVisible(Products.backpack.name)).toBe(true);
      expect(await inventoryPage.isRemoveButtonVisible(Products.backpack.name)).toBe(false);

      await inventoryPage.addToCart(Products.backpack.name);

      expect(await inventoryPage.isAddToCartButtonVisible(Products.backpack.name)).toBe(false);
      expect(await inventoryPage.isRemoveButtonVisible(Products.backpack.name)).toBe(true);
    });

    test('should not show cart badge when cart is empty @regression', async ({ inventoryPage }) => {
      expect(await inventoryPage.isCartBadgeVisible()).toBe(false);
    });
  });

  test.describe('Remove from Cart - Inventory Page', () => {
    test('should remove product from inventory page @smoke', async ({ inventoryPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(1);

      await inventoryPage.removeFromCart(Products.backpack.name);

      const cartCount = await inventoryPage.getCartBadgeCount();
      expect(cartCount).toBe(0);
      expect(await inventoryPage.isAddToCartButtonVisible(Products.backpack.name)).toBe(true);
    });

    test('should remove all products from cart @regression', async ({ inventoryPage }) => {
      await inventoryPage.addAllToCart();
      expect(await inventoryPage.getCartBadgeCount()).toBe(TOTAL_PRODUCTS);

      await inventoryPage.removeAllFromCart();

      expect(await inventoryPage.getCartBadgeCount()).toBe(0);
    });
  });

  test.describe('Cart Page', () => {
    test('should display cart items correctly @smoke', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.goToCart();

      expect(await cartPage.getCartItemCount()).toBe(2);
    });

    test('should show correct item details in cart @regression', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();

      const items = await cartPage.getCartItems();
      expect(items.length).toBe(1);
      expect(items[0].name).toBe(Products.backpack.name);
      expect(items[0].priceFormatted).toBe(Products.backpack.priceFormatted);
      expect(items[0].quantity).toBe(1);
    });

    test('should remove item from cart page @smoke', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.goToCart();

      await cartPage.removeItem(Products.backpack.name);

      expect(await cartPage.getCartItemCount()).toBe(1);
      const names = await cartPage.getItemNames();
      expect(names).not.toContain(Products.backpack.name);
      expect(names).toContain(Products.bikeLight.name);
    });

    test('should show empty cart after removing all items @regression', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();

      await cartPage.removeItem(Products.backpack.name);

      expect(await cartPage.isCartEmpty()).toBe(true);
    });

    test('should continue shopping from cart @smoke', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();

      await cartPage.continueShopping();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should navigate to checkout from cart @regression', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();

      await cartPage.checkout();

      expect(await checkoutInfoPage.isOnCheckoutInfoPage()).toBe(true);
    });

    test('should preserve cart badge count after navigating to cart @regression', async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      const countBefore = await inventoryPage.getCartBadgeCount();

      await inventoryPage.goToCart();

      const countAfter = await cartPage.getCartBadgeCount();
      expect(countAfter).toBe(countBefore);
    });
  });

  test.describe('Cart Badge', () => {
    test('should update badge count correctly @smoke', async ({ inventoryPage }) => {
      expect(await inventoryPage.getCartBadgeCount()).toBe(0);

      await inventoryPage.addToCart(Products.backpack.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(1);

      await inventoryPage.addToCart(Products.bikeLight.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(2);

      await inventoryPage.removeFromCart(Products.backpack.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(1);

      await inventoryPage.removeFromCart(Products.bikeLight.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(0);
    });

    test('should show max count badge @regression', async ({ inventoryPage }) => {
      await inventoryPage.addAllToCart();
      expect(await inventoryPage.getCartBadgeCount()).toBe(TOTAL_PRODUCTS);
    });
  });

  test.describe('Cart Persistence', () => {
    test('should persist cart after sorting products @regression', async ({ inventoryPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.sortBy('za');

      expect(await inventoryPage.getCartBadgeCount()).toBe(1);
      expect(await inventoryPage.isRemoveButtonVisible(Products.backpack.name)).toBe(true);
    });

    test('should persist cart after viewing product detail @regression', async ({ inventoryPage, productDetailPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.clickProduct(Products.bikeLight.name);
      await productDetailPage.goBack();

      expect(await inventoryPage.getCartBadgeCount()).toBe(1);
    });
  });
});
