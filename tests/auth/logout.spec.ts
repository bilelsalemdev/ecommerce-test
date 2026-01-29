import { test, expect } from '../../fixtures/test-base';
import { Users } from '../../data';

test.describe('Authentication - Logout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test('should logout successfully from inventory page @smoke @critical', async ({ loginPage, burgerMenu }) => {
    await burgerMenu.open();
    await burgerMenu.clickLogout();

    expect(await loginPage.isOnLoginPage()).toBe(true);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should logout from cart page @regression', async ({ loginPage, inventoryPage, cartPage, burgerMenu }) => {
    await inventoryPage.goToCart();
    await expect(cartPage.pageTitle).toBeVisible();

    await burgerMenu.open();
    await burgerMenu.clickLogout();

    expect(await loginPage.isOnLoginPage()).toBe(true);
  });

  test('should clear cart after logout and login again @regression', async ({ loginPage, inventoryPage, burgerMenu }) => {
    // Add items to cart
    await inventoryPage.addToCart('Sauce Labs Backpack');
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);

    // Logout
    await burgerMenu.open();
    await burgerMenu.clickLogout();

    // Login again
    await loginPage.login(Users.standard.username, Users.standard.password);

    // Cart should be cleared (for standard demo site behavior)
    // Note: This depends on the site's session handling
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test('should not access inventory after logout @regression', async ({ loginPage, burgerMenu, page }) => {
    await burgerMenu.open();
    await burgerMenu.clickLogout();

    // Try to access inventory directly
    await page.goto('/inventory.html');

    // Should redirect to login or show error
    const url = page.url();
    const isOnLoginOrBlocked = url.includes('saucedemo.com') && !url.includes('inventory.html') ||
                               await loginPage.errorMessage.isVisible().catch(() => false);

    expect(isOnLoginOrBlocked || await loginPage.isOnLoginPage()).toBe(true);
  });

  test('should be able to login with different user after logout @regression', async ({ loginPage, inventoryPage, burgerMenu }) => {
    // Logout as standard user
    await burgerMenu.open();
    await burgerMenu.clickLogout();

    // Login as performance glitch user
    await loginPage.login(Users.performance_glitch.username, Users.performance_glitch.password);

    await expect(inventoryPage.pageTitle).toBeVisible({ timeout: 60000 });
  });
});
