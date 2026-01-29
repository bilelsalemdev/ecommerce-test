import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { Selectors } from '../constants';
import { URLs } from '../constants';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;
  readonly logo: Locator;
  readonly loginContainer: Locator;

  constructor(page: Page) {
    super(page, 'LoginPage');
    this.usernameInput = page.locator(Selectors.login.usernameInput);
    this.passwordInput = page.locator(Selectors.login.passwordInput);
    this.loginButton = page.locator(Selectors.login.loginButton);
    this.errorMessage = page.locator(Selectors.login.errorMessage);
    this.errorButton = page.locator(Selectors.login.errorButton);
    this.logo = page.locator(Selectors.login.logo);
    this.loginContainer = page.locator(Selectors.login.loginContainer);
  }

  async goto(): Promise<void> {
    await this.navigate(URLs.paths.login);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username, 'username');
    await this.fillInput(this.passwordInput, password, 'password');
    await this.clickElement(this.loginButton, 'login button');
  }

  async loginAndWaitForInventory(username: string, password: string): Promise<void> {
    await this.login(username, password);
    await this.waitForUrl(URLs.patterns.inventory);
  }

  async enterUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username, 'username');
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password, 'password');
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.loginButton, 'login button');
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

  async isLogoVisible(): Promise<boolean> {
    return await this.isVisible(this.logo);
  }

  async isOnLoginPage(): Promise<boolean> {
    const url = await this.getCurrentUrl();
    return url.includes('saucedemo.com') && !url.includes('inventory');
  }

  async isLoginContainerVisible(): Promise<boolean> {
    return await this.isVisible(this.loginContainer);
  }

  async getUsername(): Promise<string> {
    return await this.getValue(this.usernameInput);
  }

  async getPassword(): Promise<string> {
    return await this.getValue(this.passwordInput);
  }

  async clearUsername(): Promise<void> {
    await this.clearInput(this.usernameInput, 'username');
  }

  async clearPassword(): Promise<void> {
    await this.clearInput(this.passwordInput, 'password');
  }

  async clearCredentials(): Promise<void> {
    await this.clearUsername();
    await this.clearPassword();
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.isEnabled(this.loginButton);
  }

  async submitWithEnter(): Promise<void> {
    await this.pressEnter();
  }

  async tabToNextField(): Promise<void> {
    await this.pressTab();
  }
}
