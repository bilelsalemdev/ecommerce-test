import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors, URLs } from '../constants';
import { Product, SortOption } from '../types';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly productList: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenuButton: Locator;

  constructor(page: Page) {
    super(page, 'InventoryPage');
    this.pageTitle = page.locator(Selectors.header.title);
    this.productList = page.locator(Selectors.inventory.list);
    this.productItems = page.locator(Selectors.inventory.item);
    this.sortDropdown = page.locator(Selectors.inventory.sortDropdown);
    this.cartBadge = page.locator(Selectors.header.cartBadge);
    this.cartLink = page.locator(Selectors.header.cartLink);
    this.burgerMenuButton = page.locator(Selectors.header.burgerMenuButton);
  }

  async goto(): Promise<void> {
    await this.navigate(URLs.paths.inventory);
  }

  async isOnInventoryPage(): Promise<boolean> {
    return await this.isOnPage('inventory.html');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  async getProductNames(): Promise<string[]> {
    return await this.page.locator(Selectors.inventory.itemName).allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const pricesText = await this.page.locator(Selectors.inventory.itemPrice).allTextContents();
    return pricesText.map(price => parseFloat(price.replace('$', '')));
  }

  async getProductDescriptions(): Promise<string[]> {
    return await this.page.locator(Selectors.inventory.itemDescription).allTextContents();
  }

  async getProduct(index: number): Promise<Product> {
    const item = this.productItems.nth(index);
    const name = await item.locator(Selectors.inventory.itemName).innerText();
    const description = await item.locator(Selectors.inventory.itemDescription).innerText();
    const priceText = await item.locator(Selectors.inventory.itemPrice).innerText();
    const price = parseFloat(priceText.replace('$', ''));
    const image = await item.locator('img').getAttribute('src') || '';

    return {
      id: index,
      name,
      description,
      price,
      priceFormatted: priceText,
      image,
    };
  }

  async getAllProducts(): Promise<Product[]> {
    const count = await this.getProductCount();
    const products: Product[] = [];
    for (let i = 0; i < count; i++) {
      products.push(await this.getProduct(i));
    }
    return products;
  }

  async clickProduct(productName: string): Promise<void> {
    await this.clickElement(
      this.page.locator(Selectors.inventory.itemName, { hasText: productName }),
      `product "${productName}"`
    );
  }

  async clickProductByIndex(index: number): Promise<void> {
    await this.clickElement(
      this.productItems.nth(index).locator(Selectors.inventory.itemName),
      `product at index ${index}`
    );
  }

  async addToCart(productName: string): Promise<void> {
    const item = this.productItems.filter({ hasText: productName });
    await this.clickElement(
      item.locator(Selectors.inventory.addToCartButton),
      `add to cart for "${productName}"`
    );
  }

  async addToCartByIndex(index: number): Promise<void> {
    await this.clickElement(
      this.productItems.nth(index).locator(Selectors.inventory.addToCartButton),
      `add to cart for product at index ${index}`
    );
  }

  async addMultipleToCart(productNames: string[]): Promise<void> {
    for (const name of productNames) {
      await this.addToCart(name);
    }
  }

  async addAllToCart(): Promise<void> {
    const buttons = this.page.locator(Selectors.inventory.addToCartButton);
    const count = await buttons.count();
    // Always click the first button since buttons transform to "Remove" after clicking
    for (let i = 0; i < count; i++) {
      await buttons.first().click();
      // Wait for the button state to change
      await this.page.waitForTimeout(100);
    }
  }

  async removeFromCart(productName: string): Promise<void> {
    const item = this.productItems.filter({ hasText: productName });
    await this.clickElement(
      item.locator(Selectors.inventory.removeButton),
      `remove from cart for "${productName}"`
    );
  }

  async removeAllFromCart(): Promise<void> {
    const buttons = this.page.locator(Selectors.inventory.removeButton);
    const count = await buttons.count();
    // Always click the first button since buttons transform to "Add to Cart" after clicking
    for (let i = 0; i < count; i++) {
      await buttons.first().click();
      // Wait for the button state to change
      await this.page.waitForTimeout(100);
    }
  }

  async isRemoveButtonVisible(productName: string): Promise<boolean> {
    const item = this.productItems.filter({ hasText: productName });
    return await item.locator(Selectors.inventory.removeButton).isVisible();
  }

  async isAddToCartButtonVisible(productName: string): Promise<boolean> {
    const item = this.productItems.filter({ hasText: productName });
    return await item.locator(Selectors.inventory.addToCartButton).isVisible();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.selectOption(this.sortDropdown, option, 'sort dropdown');
  }

  async getCurrentSortOption(): Promise<string> {
    return await this.sortDropdown.inputValue();
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.isVisible(this.cartBadge);
    if (!isVisible) return 0;
    const text = await this.getText(this.cartBadge);
    return parseInt(text, 10);
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return await this.isVisible(this.cartBadge);
  }

  async goToCart(): Promise<void> {
    await this.clickElement(this.cartLink, 'cart link');
  }

  async openBurgerMenu(): Promise<void> {
    await this.clickElement(this.burgerMenuButton, 'burger menu button');
  }

  async isProductListVisible(): Promise<boolean> {
    return await this.isVisible(this.productList);
  }

  async getProductImageUrls(): Promise<string[]> {
    const images = this.page.locator(`${Selectors.inventory.item} img`);
    const count = await images.count();
    const urls: string[] = [];
    for (let i = 0; i < count; i++) {
      const src = await images.nth(i).getAttribute('src');
      if (src) urls.push(src);
    }
    return urls;
  }

  async hasProductImage(productName: string): Promise<boolean> {
    const item = this.productItems.filter({ hasText: productName });
    const img = item.locator('img');
    const src = await img.getAttribute('src');
    return src !== null && src.length > 0;
  }
}
