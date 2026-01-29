import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors, URLs } from '../constants';

export class CheckoutInfoPage extends BasePage {
  readonly pageTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;

  constructor(page: Page) {
    super(page, 'CheckoutInfoPage');
    this.pageTitle = page.locator(Selectors.header.title);
    this.firstNameInput = page.locator(Selectors.checkoutInfo.firstNameInput);
    this.lastNameInput = page.locator(Selectors.checkoutInfo.lastNameInput);
    this.postalCodeInput = page.locator(Selectors.checkoutInfo.postalCodeInput);
    this.continueButton = page.locator(Selectors.checkoutInfo.continueButton);
    this.cancelButton = page.locator(Selectors.checkoutInfo.cancelButton);
    this.errorMessage = page.locator(Selectors.checkoutInfo.errorMessage);
    this.errorButton = page.locator(Selectors.checkoutInfo.errorButton);
  }

  async isOnCheckoutInfoPage(): Promise<boolean> {
    return await this.isOnPage('checkout-step-one.html');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillInput(this.firstNameInput, firstName, 'first name');
    await this.fillInput(this.lastNameInput, lastName, 'last name');
    await this.fillInput(this.postalCodeInput, postalCode, 'postal code');
  }

  async enterFirstName(firstName: string): Promise<void> {
    await this.fillInput(this.firstNameInput, firstName, 'first name');
  }

  async enterLastName(lastName: string): Promise<void> {
    await this.fillInput(this.lastNameInput, lastName, 'last name');
  }

  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fillInput(this.postalCodeInput, postalCode, 'postal code');
  }

  async continue(): Promise<void> {
    await this.clickElement(this.continueButton, 'continue button');
  }

  async cancel(): Promise<void> {
    await this.clickElement(this.cancelButton, 'cancel button');
  }

  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  async dismissError(): Promise<void> {
    await this.clickElement(this.errorButton, 'error dismiss button');
  }

  async clearFirstName(): Promise<void> {
    await this.clearInput(this.firstNameInput, 'first name');
  }

  async clearLastName(): Promise<void> {
    await this.clearInput(this.lastNameInput, 'last name');
  }

  async clearPostalCode(): Promise<void> {
    await this.clearInput(this.postalCodeInput, 'postal code');
  }

  async clearAllFields(): Promise<void> {
    await this.clearFirstName();
    await this.clearLastName();
    await this.clearPostalCode();
  }
}
