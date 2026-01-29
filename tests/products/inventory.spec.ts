import { test, expect } from '../../fixtures/test-base';
import { Users, Products, TOTAL_PRODUCTS, ProductsSortedByNameAZ, ProductsSortedByNameZA, ProductsSortedByPriceLowHigh, ProductsSortedByPriceHighLow } from '../../data';
import { isSortedAscending, isSortedDescending } from '../../utils';

test.describe('Products - Inventory Page', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test.describe('Product Display', () => {
    test('should display all 6 products @smoke @critical', async ({ inventoryPage }) => {
      const productCount = await inventoryPage.getProductCount();
      expect(productCount).toBe(TOTAL_PRODUCTS);
    });

    test('should display product list container @smoke', async ({ inventoryPage }) => {
      expect(await inventoryPage.isProductListVisible()).toBe(true);
    });

    test('should display product with all required elements @smoke', async ({ inventoryPage }) => {
      const product = await inventoryPage.getProduct(0);

      expect(product.name).toBeTruthy();
      expect(product.name.length).toBeGreaterThan(0);
      expect(product.description).toBeTruthy();
      expect(product.description.length).toBeGreaterThan(0);
      expect(product.priceFormatted).toMatch(/^\$\d+\.\d{2}$/);
      expect(product.image).toBeTruthy();
    });

    test('should display correct product details for Backpack @regression', async ({ inventoryPage }) => {
      const products = await inventoryPage.getAllProducts();
      const backpack = products.find(p => p.name === Products.backpack.name);

      expect(backpack).toBeDefined();
      expect(backpack!.price).toBe(Products.backpack.price);
    });

    test('should display images for all products @regression', async ({ inventoryPage }) => {
      const imageUrls = await inventoryPage.getProductImageUrls();
      expect(imageUrls.length).toBe(TOTAL_PRODUCTS);
      imageUrls.forEach(url => {
        expect(url).toBeTruthy();
        expect(url).toContain('.jpg');
      });
    });

    test('should show unique product names @regression', async ({ inventoryPage }) => {
      const names = await inventoryPage.getProductNames();
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(names.length);
    });

    test('should show prices in valid format @regression', async ({ inventoryPage }) => {
      const prices = await inventoryPage.getProductPrices();
      prices.forEach(price => {
        expect(price).toBeGreaterThan(0);
        expect(price).toBeLessThan(100);
      });
    });
  });

  test.describe('Product Detail Navigation', () => {
    test('should open product detail when clicking on product name @smoke', async ({ inventoryPage, productDetailPage }) => {
      await inventoryPage.clickProduct(Products.backpack.name);

      expect(await productDetailPage.isOnProductDetailPage()).toBe(true);
    });

    test('should show correct product in detail view @regression', async ({ inventoryPage, productDetailPage }) => {
      await inventoryPage.clickProduct(Products.backpack.name);

      const productName = await productDetailPage.getProductName();
      expect(productName).toBe(Products.backpack.name);

      const productPrice = await productDetailPage.getProductPrice();
      expect(productPrice).toBe(Products.backpack.priceFormatted);
    });

    test('should navigate back to inventory from detail @regression', async ({ inventoryPage, productDetailPage }) => {
      await inventoryPage.clickProduct(Products.backpack.name);
      await productDetailPage.goBack();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should navigate to each product detail @regression', async ({ inventoryPage, productDetailPage }) => {
      const productNames = await inventoryPage.getProductNames();

      for (let i = 0; i < 3; i++) {
        await inventoryPage.clickProduct(productNames[i]);
        expect(await productDetailPage.isOnProductDetailPage()).toBe(true);
        await productDetailPage.goBack();
      }
    });
  });

  test.describe('Sorting Functionality', () => {
    test('should sort products by Name (A to Z) @smoke', async ({ inventoryPage }) => {
      await inventoryPage.sortBy('az');

      const productNames = await inventoryPage.getProductNames();
      expect(productNames).toEqual(ProductsSortedByNameAZ);
    });

    test('should sort products by Name (Z to A) @smoke', async ({ inventoryPage }) => {
      await inventoryPage.sortBy('za');

      const productNames = await inventoryPage.getProductNames();
      expect(productNames).toEqual(ProductsSortedByNameZA);
    });

    test('should sort products by Price (low to high) @smoke', async ({ inventoryPage }) => {
      await inventoryPage.sortBy('lohi');

      const prices = await inventoryPage.getProductPrices();
      expect(isSortedAscending(prices)).toBe(true);
    });

    test('should sort products by Price (high to low) @smoke', async ({ inventoryPage }) => {
      await inventoryPage.sortBy('hilo');

      const prices = await inventoryPage.getProductPrices();
      expect(isSortedDescending(prices)).toBe(true);
    });

    test('should maintain product count after sorting @regression', async ({ inventoryPage }) => {
      const initialCount = await inventoryPage.getProductCount();

      await inventoryPage.sortBy('za');
      expect(await inventoryPage.getProductCount()).toBe(initialCount);

      await inventoryPage.sortBy('lohi');
      expect(await inventoryPage.getProductCount()).toBe(initialCount);
    });

    test('should reflect selected sort option @regression', async ({ inventoryPage }) => {
      await inventoryPage.sortBy('hilo');
      expect(await inventoryPage.getCurrentSortOption()).toBe('hilo');
    });

    test('should sort correctly after adding items to cart @regression', async ({ inventoryPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.sortBy('lohi');

      const prices = await inventoryPage.getProductPrices();
      expect(isSortedAscending(prices)).toBe(true);
    });
  });

  test.describe('Page Header', () => {
    test('should display correct page title @smoke', async ({ inventoryPage }) => {
      const title = await inventoryPage.getPageTitle();
      expect(title).toBe('Products');
    });

    test('should display burger menu button @regression', async ({ inventoryPage }) => {
      await expect(inventoryPage.burgerMenuButton).toBeVisible();
    });

    test('should display cart link @regression', async ({ inventoryPage }) => {
      await expect(inventoryPage.cartLink).toBeVisible();
    });
  });
});
