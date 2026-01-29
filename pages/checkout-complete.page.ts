import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors } from '../constants';

export class CheckoutCompletePage extends BasePage {
  readonly pageTitle: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly ponyExpressImage: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page, 'CheckoutCompletePage');
    this.pageTitle = page.locator(Selectors.header.title);
    this.completeHeader = page.locator(Selectors.checkoutComplete.header);
    this.completeText = page.locator(Selectors.checkoutComplete.text);
    this.ponyExpressImage = page.locator(Selectors.checkoutComplete.ponyExpressImage);
    this.backHomeButton = page.locator(Selectors.checkoutComplete.backHomeButton);
  }

  async isOnCheckoutCompletePage(): Promise<boolean> {
    return await this.isOnPage('checkout-complete.html');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getCompleteHeader(): Promise<string> {
    return await this.getText(this.completeHeader);
  }

  async getCompleteText(): Promise<string> {
    return await this.getText(this.completeText);
  }

  async isOrderConfirmationVisible(): Promise<boolean> {
    return await this.isVisible(this.completeHeader);
  }

  async isPonyExpressImageVisible(): Promise<boolean> {
    return await this.isVisible(this.ponyExpressImage);
  }

  async backHome(): Promise<void> {
    await this.clickElement(this.backHomeButton, 'back home button');
  }
}
