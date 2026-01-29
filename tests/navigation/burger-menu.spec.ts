import { test, expect } from '../../fixtures/test-base';
import { Users, Products } from '../../data';

test.describe('Navigation - Burger Menu', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test.describe('Menu Open/Close', () => {
    test('should open burger menu @smoke', async ({ burgerMenu }) => {
      await burgerMenu.open();

      expect(await burgerMenu.isOpen()).toBe(true);
    });

    test('should close burger menu @smoke', async ({ burgerMenu }) => {
      await burgerMenu.open();
      expect(await burgerMenu.isOpen()).toBe(true);

      await burgerMenu.close();

      expect(await burgerMenu.isOpen()).toBe(false);
    });

    test('should display all menu items when open @regression', async ({ burgerMenu }) => {
      await burgerMenu.open();

      expect(await burgerMenu.isAllItemsVisible()).toBe(true);
      expect(await burgerMenu.isAboutVisible()).toBe(true);
      expect(await burgerMenu.isLogoutVisible()).toBe(true);
      expect(await burgerMenu.isResetAppStateVisible()).toBe(true);
    });
  });

  test.describe('All Items Navigation', () => {
    test('should navigate to inventory from cart @smoke', async ({ burgerMenu, inventoryPage, cartPage }) => {
      await inventoryPage.goToCart();
      expect(await cartPage.isOnCartPage()).toBe(true);

      await burgerMenu.open();
      await burgerMenu.clickAllItems();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should navigate to inventory from checkout @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      burgerMenu
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();
      expect(await checkoutInfoPage.isOnCheckoutInfoPage()).toBe(true);

      await burgerMenu.open();
      await burgerMenu.clickAllItems();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });
  });

  test.describe('About Link', () => {
    test('should have About link pointing to Sauce Labs @smoke', async ({ page, burgerMenu }) => {
      await burgerMenu.open();

      const aboutLink = page.locator('[data-test="about-sidebar-link"]');
      const href = await aboutLink.getAttribute('href');
      expect(href).toContain('saucelabs.com');
    });
  });

  test.describe('Reset App State', () => {
    test('should reset app state and clear cart @smoke', async ({ inventoryPage, burgerMenu }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(2);

      await burgerMenu.open();
      await burgerMenu.clickResetAppState();
      await burgerMenu.close();

      expect(await inventoryPage.getCartBadgeCount()).toBe(0);
    });

    test('should reset remove buttons to add to cart @regression', async ({ page, inventoryPage, burgerMenu }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      expect(await inventoryPage.isRemoveButtonVisible(Products.backpack.name)).toBe(true);

      await burgerMenu.open();
      await burgerMenu.clickResetAppState();
      await burgerMenu.close();

      // Note: SauceDemo requires page reload to reflect button state changes after reset
      await page.reload();
      await inventoryPage.pageTitle.waitFor({ state: 'visible' });

      // After reset and reload, all products should show Add to Cart
      expect(await inventoryPage.isAddToCartButtonVisible(Products.backpack.name)).toBe(true);
    });

    test('should allow adding items after reset @regression', async ({ inventoryPage, burgerMenu }) => {
      await inventoryPage.addToCart(Products.backpack.name);

      await burgerMenu.open();
      await burgerMenu.clickResetAppState();
      await burgerMenu.close();

      await inventoryPage.addToCart(Products.bikeLight.name);
      expect(await inventoryPage.getCartBadgeCount()).toBe(1);
    });
  });

  test.describe('Logout', () => {
    test('should logout from burger menu @smoke @critical', async ({ loginPage, burgerMenu }) => {
      await burgerMenu.open();
      await burgerMenu.clickLogout();

      expect(await loginPage.isOnLoginPage()).toBe(true);
      await expect(loginPage.loginButton).toBeVisible();
    });
  });

  test.describe('Menu Accessibility', () => {
    test('should be accessible from different pages @regression', async ({
      inventoryPage,
      cartPage,
      burgerMenu,
    }) => {
      // From inventory
      await burgerMenu.open();
      expect(await burgerMenu.isOpen()).toBe(true);
      await burgerMenu.close();

      // From cart
      await inventoryPage.goToCart();
      await burgerMenu.open();
      expect(await burgerMenu.isOpen()).toBe(true);
      await burgerMenu.close();
    });
  });
});
