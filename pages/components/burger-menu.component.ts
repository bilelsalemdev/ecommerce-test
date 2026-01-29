import { Page, Locator } from '@playwright/test';
import { Selectors } from '../../constants';

export class BurgerMenuComponent {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly closeButton: Locator;
  readonly menuWrap: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.locator(Selectors.header.burgerMenuButton);
    this.closeButton = page.locator(Selectors.header.burgerCloseButton);
    this.menuWrap = page.locator(Selectors.header.menuWrap);
    this.allItemsLink = page.locator(Selectors.burgerMenu.allItemsLink);
    this.aboutLink = page.locator(Selectors.burgerMenu.aboutLink);
    this.logoutLink = page.locator(Selectors.burgerMenu.logoutLink);
    this.resetAppStateLink = page.locator(Selectors.burgerMenu.resetAppStateLink);
  }

  private async waitForMenuAnimation(): Promise<void> {
    await this.allItemsLink.waitFor({ state: 'visible' });
    await this.page.waitForTimeout(300);
  }

  async open(): Promise<void> {
    await this.menuButton.click();
    await this.menuWrap.waitFor({ state: 'visible' });
    await this.waitForMenuAnimation();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.menuWrap.waitFor({ state: 'hidden' });
  }

  async isOpen(): Promise<boolean> {
    return await this.closeButton.isVisible();
  }

  async clickAllItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  async clickResetAppState(): Promise<void> {
    await this.resetAppStateLink.click();
  }

  async isAllItemsVisible(): Promise<boolean> {
    return await this.allItemsLink.isVisible();
  }

  async isAboutVisible(): Promise<boolean> {
    return await this.aboutLink.isVisible();
  }

  async isLogoutVisible(): Promise<boolean> {
    return await this.logoutLink.isVisible();
  }

  async isResetAppStateVisible(): Promise<boolean> {
    return await this.resetAppStateLink.isVisible();
  }

  async getAboutLinkHref(): Promise<string | null> {
    return await this.aboutLink.getAttribute('href');
  }
}
