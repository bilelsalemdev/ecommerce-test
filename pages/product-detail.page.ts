import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors } from '../constants';

export class ProductDetailPage extends BasePage {
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly productImage: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page, 'ProductDetailPage');
    this.productName = page.locator(Selectors.productDetail.name);
    this.productDescription = page.locator(Selectors.productDetail.description);
    this.productPrice = page.locator(Selectors.productDetail.price);
    this.productImage = page.locator(Selectors.productDetail.image);
    this.addToCartButton = page.locator(Selectors.productDetail.addToCartButton);
    this.removeButton = page.locator(Selectors.productDetail.removeButton);
    this.backButton = page.locator(Selectors.productDetail.backButton);
  }

  async isOnProductDetailPage(): Promise<boolean> {
    return await this.isOnPage('inventory-item.html');
  }

  async getProductName(): Promise<string> {
    return await this.getText(this.productName);
  }

  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  async getProductImageUrl(): Promise<string> {
    return await this.getAttribute(this.productImage, 'src') || '';
  }

  async addToCart(): Promise<void> {
    await this.clickElement(this.addToCartButton, 'add to cart button');
  }

  async removeFromCart(): Promise<void> {
    await this.clickElement(this.removeButton, 'remove button');
  }

  async goBack(): Promise<void> {
    await this.clickElement(this.backButton, 'back to products button');
  }

  async isAddToCartVisible(): Promise<boolean> {
    return await this.isVisible(this.addToCartButton);
  }

  async isRemoveVisible(): Promise<boolean> {
    return await this.isVisible(this.removeButton);
  }

  async isProductImageVisible(): Promise<boolean> {
    return await this.isVisible(this.productImage);
  }
}
