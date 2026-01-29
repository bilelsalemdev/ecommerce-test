import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors } from '../constants';
import { CartItem } from '../types';

export class CheckoutOverviewPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;

  constructor(page: Page) {
    super(page, 'CheckoutOverviewPage');
    this.pageTitle = page.locator(Selectors.header.title);
    this.cartItems = page.locator(Selectors.checkoutOverview.cartItem);
    this.subtotalLabel = page.locator(Selectors.checkoutOverview.subtotalLabel);
    this.taxLabel = page.locator(Selectors.checkoutOverview.taxLabel);
    this.totalLabel = page.locator(Selectors.checkoutOverview.totalLabel);
    this.finishButton = page.locator(Selectors.checkoutOverview.finishButton);
    this.cancelButton = page.locator(Selectors.checkoutOverview.cancelButton);
    this.paymentInfo = page.locator(Selectors.checkoutOverview.paymentInfo).first();
    this.shippingInfo = page.locator(Selectors.checkoutOverview.paymentInfo).nth(1);
  }

  async isOnCheckoutOverviewPage(): Promise<boolean> {
    return await this.isOnPage('checkout-step-two.html');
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
      const name = await item.locator(Selectors.checkoutOverview.itemName).innerText();
      const description = await item.locator(Selectors.checkoutOverview.itemDescription).innerText();
      const priceText = await item.locator(Selectors.checkoutOverview.itemPrice).innerText();
      const price = parseFloat(priceText.replace('$', ''));
      const quantity = await item.locator(Selectors.checkoutOverview.itemQuantity).innerText();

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

  async getSubtotal(): Promise<number> {
    const text = await this.getText(this.subtotalLabel);
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTax(): Promise<number> {
    const text = await this.getText(this.taxLabel);
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTotal(): Promise<number> {
    const text = await this.getText(this.totalLabel);
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getPaymentInfo(): Promise<string> {
    return await this.getText(this.paymentInfo);
  }

  async getShippingInfo(): Promise<string> {
    return await this.getText(this.shippingInfo);
  }

  async finish(): Promise<void> {
    await this.clickElement(this.finishButton, 'finish button');
  }

  async cancel(): Promise<void> {
    await this.clickElement(this.cancelButton, 'cancel button');
  }
}
