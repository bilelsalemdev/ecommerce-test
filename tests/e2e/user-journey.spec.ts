import { test, expect } from '../../fixtures/test-base';
import { Users, Products, DefaultCheckoutInfo, TOTAL_PRODUCTS } from '../../data';
import { SuccessMessages } from '../../constants';

test.describe('E2E - Complete User Journeys', () => {
  test.describe('Happy Path - Full Purchase Flow', () => {
    test('should complete full purchase journey with single item @smoke @critical', async ({
      page,
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      // 1. Navigate to site
      await loginPage.goto();

      // 2. Login
      await loginPage.login(Users.standard.username, Users.standard.password);
      await expect(inventoryPage.pageTitle).toBeVisible();

      // 3. Browse products and add to cart
      const productCount = await inventoryPage.getProductCount();
      expect(productCount).toBe(TOTAL_PRODUCTS);

      await inventoryPage.addToCart(Products.backpack.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(1);

      // 4. Go to cart
      await inventoryPage.goToCart();
      expect(await cartPage.getCartItemCount()).toBe(1);

      // 5. Proceed to checkout
      await cartPage.checkout();
      expect(await checkoutInfoPage.isOnCheckoutInfoPage()).toBe(true);

      // 6. Fill checkout information
      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      // 7. Review order
      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
      const total = await checkoutOverviewPage.getTotal();
      expect(total).toBeGreaterThan(0);

      // 8. Complete purchase
      await checkoutOverviewPage.finish();

      // 9. Verify confirmation
      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
      const header = await checkoutCompletePage.getCompleteHeader();
      expect(header).toBe(SuccessMessages.order.header);

      // 10. Return home
      await checkoutCompletePage.backHome();
      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should complete full purchase journey with multiple items @regression', async ({
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Add multiple items
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.addToCart(Products.onesie.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(3);

      // Complete checkout
      await inventoryPage.goToCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      // Verify all items in overview
      const items = await checkoutOverviewPage.getCartItems();
      expect(items.length).toBe(3);

      await checkoutOverviewPage.finish();
      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
    });

    test('should complete purchase with all products @regression @slow', async ({
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Add all items
      await inventoryPage.addAllToCart();
      expect(await inventoryPage.getCartBadgeCount()).toBe(TOTAL_PRODUCTS);

      // Complete checkout
      await inventoryPage.goToCart();
      expect(await cartPage.getCartItemCount()).toBe(TOTAL_PRODUCTS);

      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.finish();

      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
    });
  });

  test.describe('Browse and Compare Products', () => {
    test('should browse, sort, and compare products @regression', async ({
      loginPage,
      inventoryPage,
      productDetailPage,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Sort by price low to high
      await inventoryPage.sortBy('lohi');
      const pricesLowHigh = await inventoryPage.getProductPrices();

      // Get cheapest product
      await inventoryPage.clickProductByIndex(0);
      const cheapestName = await productDetailPage.getProductName();
      const cheapestPrice = await productDetailPage.getProductPrice();
      await productDetailPage.goBack();

      // Sort by price high to low
      await inventoryPage.sortBy('hilo');

      // Get most expensive product
      await inventoryPage.clickProductByIndex(0);
      const expensiveName = await productDetailPage.getProductName();
      const expensivePrice = await productDetailPage.getProductPrice();

      // Verify different products
      expect(cheapestName).not.toBe(expensiveName);
      expect(parseFloat(cheapestPrice.replace('$', ''))).toBeLessThan(
        parseFloat(expensivePrice.replace('$', ''))
      );
    });
  });

  test.describe('Cart Management Journey', () => {
    test('should add, remove, and modify cart items @regression', async ({
      loginPage,
      inventoryPage,
      cartPage,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Add items
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.addToCart(Products.boltTShirt.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(3);

      // Remove one from inventory
      await inventoryPage.removeFromCart(Products.bikeLight.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(2);

      // Go to cart and remove another
      await inventoryPage.goToCart();
      await cartPage.removeItem(Products.boltTShirt.name);
      expect(await cartPage.getCartItemCount()).toBe(1);

      // Continue shopping and add more
      await cartPage.continueShopping();
      await inventoryPage.addToCart(Products.onesie.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(2);
    });
  });

  test.describe('Checkout Abandonment and Return', () => {
    test('should abandon checkout and return to complete later @regression', async ({
      loginPage,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Start checkout
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      // Abandon at info page
      await checkoutInfoPage.cancel();
      expect(await cartPage.isOnCartPage()).toBe(true);
      expect(await cartPage.getCartItemCount()).toBe(1);

      // Add another item
      await cartPage.continueShopping();
      await inventoryPage.addToCart(Products.bikeLight.name);

      // Complete checkout this time
      await inventoryPage.goToCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.finish();

      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
    });
  });

  test.describe('Session Management', () => {
    test('should maintain session across navigation @regression', async ({
      loginPage,
      inventoryPage,
      cartPage,
      productDetailPage,
      burgerMenu,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Add item
      await inventoryPage.addToCart(Products.backpack.name);
      const initialCount = await inventoryPage.getCartBadgeCount();

      // Navigate to product detail
      await inventoryPage.clickProduct(Products.bikeLight.name);
      await productDetailPage.goBack();
      expect(await inventoryPage.getCartBadgeCount()).toBe(initialCount);

      // Navigate to cart and back
      await inventoryPage.goToCart();
      await cartPage.continueShopping();
      expect(await inventoryPage.getCartBadgeCount()).toBe(initialCount);

      // Use burger menu
      await burgerMenu.open();
      await burgerMenu.clickAllItems();
      expect(await inventoryPage.getCartBadgeCount()).toBe(initialCount);
    });

    test('should reset session with logout and login @regression', async ({
      loginPage,
      inventoryPage,
      burgerMenu,
    }) => {
      await loginPage.goto();
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Add items
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);

      // Logout
      await burgerMenu.open();
      await burgerMenu.clickLogout();

      // Login again
      await loginPage.login(Users.standard.username, Users.standard.password);

      // Verify user is logged in
      await expect(inventoryPage.pageTitle).toBeVisible();
    });
  });
});
