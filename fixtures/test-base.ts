import { test as base, Page } from '@playwright/test';
import {
  LoginPage,
  InventoryPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
  ProductDetailPage,
  BurgerMenuComponent,
} from '../pages';
import { Users } from '../data';
import { URLs } from '../constants';

// Define page fixture types
interface PageFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  burgerMenu: BurgerMenuComponent;
}

// Define special fixtures
interface TestFixtures {
  authenticatedPage: Page;
  pageWithProducts: Page;
}

// Extend base test with fixtures
export const test = base.extend<PageFixtures & TestFixtures>({
  // Page object fixtures
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  burgerMenu: async ({ page }, use) => {
    await use(new BurgerMenuComponent(page));
  },

  // Pre-authenticated page fixture
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await page.waitForURL(URLs.patterns.inventory);
    await use(page);
  },

  // Page with products already in cart
  pageWithProducts: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await page.waitForURL(URLs.patterns.inventory);

    // Add some products to cart
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    await use(page);
  },
});

// Export expect from base
export { expect } from '@playwright/test';

// Test tags for filtering
export const tags = {
  smoke: { tag: '@smoke' },
  regression: { tag: '@regression' },
  critical: { tag: '@critical' },
  slow: { tag: '@slow' },
};
