import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors, URLs } from '../constants';
import { CartItem } from '../types';

export class CartPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page, 'CartPage');
    this.pageTitle = page.locator(Selectors.header.title);
    this.cartItems = page.locator(Selectors.cart.item);
    this.continueShoppingButton = page.locator(Selectors.cart.continueShoppingButton);
    this.checkoutButton = page.locator(Selectors.cart.checkoutButton);
    this.cartBadge = page.locator(Selectors.header.cartBadge);
  }

  async goto(): Promise<void> {
    await this.navigate(URLs.paths.cart);
  }

  async isOnCartPage(): Promise<boolean> {
    return await this.isOnPage('cart.html');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getCartItems(): Promise<CartItem[]> {
    const count = await this.getCartItemCount();
    const items: CartItem[] = [];

    for (let i = 0; i < count; i++) {
      const item = this.cartItems.nth(i);
      const name = await item.locator(Selectors.cart.itemName).innerText();
      const description = await item.locator(Selectors.cart.itemDescription).innerText();
      const priceText = await item.locator(Selectors.cart.itemPrice).innerText();
      const price = parseFloat(priceText.replace('$', ''));
      const quantity = await item.locator(Selectors.cart.itemQuantity).innerText();

      items.push({
        id: i,
        name,
        description,
        price,
        priceFormatted: priceText,
        image: '',
        quantity: parseInt(quantity, 10),
      });
    }

    return items;
  }

  async getItemNames(): Promise<string[]> {
    return await this.page.locator(`${Selectors.cart.item} ${Selectors.cart.itemName}`).allTextContents();
  }

  async removeItem(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName });
    await this.clickElement(
      item.locator(Selectors.cart.removeButton),
      `remove "${productName}"`
    );
  }

  async continueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingButton, 'continue shopping button');
  }

  async checkout(): Promise<void> {
    await this.clickElement(this.checkoutButton, 'checkout button');
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.isVisible(this.cartBadge);
    if (!isVisible) return 0;
    const text = await this.getText(this.cartBadge);
    return parseInt(text, 10);
  }

  async isCartEmpty(): Promise<boolean> {
    return (await this.getCartItemCount()) === 0;
  }
}

export { CartItem };
