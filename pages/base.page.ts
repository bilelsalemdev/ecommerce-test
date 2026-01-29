import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

export abstract class BasePage {
  readonly page: Page;
  protected readonly pageName: string;

  constructor(page: Page, pageName: string = 'BasePage') {
    this.page = page;
    this.pageName = pageName;
  }

  // Navigation
  async navigate(path: string = ''): Promise<void> {
    logger.action('Navigate', path || 'base URL');
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  // URL helpers
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async isOnPage(urlPattern: string): Promise<boolean> {
    const url = await this.getCurrentUrl();
    return url.includes(urlPattern);
  }

  // Element interactions with logging
  protected async clickElement(locator: Locator, description?: string): Promise<void> {
    const desc = description || 'element';
    logger.action('Click', desc);
    await locator.click();
  }

  protected async doubleClickElement(locator: Locator, description?: string): Promise<void> {
    const desc = description || 'element';
    logger.action('Double click', desc);
    await locator.dblclick();
  }

  protected async fillInput(locator: Locator, value: string, description?: string): Promise<void> {
    const desc = description || 'input';
    logger.action(`Fill "${value}" into`, desc);
    await locator.fill(value);
  }

  protected async clearInput(locator: Locator, description?: string): Promise<void> {
    const desc = description || 'input';
    logger.action('Clear', desc);
    await locator.clear();
  }

  protected async typeText(locator: Locator, text: string, description?: string): Promise<void> {
    const desc = description || 'input';
    logger.action(`Type "${text}" into`, desc);
    await locator.type(text);
  }

  protected async selectOption(locator: Locator, value: string, description?: string): Promise<void> {
    const desc = description || 'dropdown';
    logger.action(`Select "${value}" from`, desc);
    await locator.selectOption(value);
  }

  protected async hoverElement(locator: Locator, description?: string): Promise<void> {
    const desc = description || 'element';
    logger.action('Hover', desc);
    await locator.hover();
  }

  // Element state helpers
  protected async getText(locator: Locator): Promise<string> {
    return await locator.innerText();
  }

  protected async getValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  protected async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    return await locator.getAttribute(attribute);
  }

  protected async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  protected async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  protected async isChecked(locator: Locator): Promise<boolean> {
    return await locator.isChecked();
  }

  // Wait helpers
  protected async waitForElement(locator: Locator, state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible'): Promise<void> {
    await locator.waitFor({ state });
  }

  protected async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  protected async waitForUrl(urlPattern: string, timeout?: number): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  // Assertion helpers
  protected async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  protected async expectHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  protected async expectText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  protected async expectValue(locator: Locator, value: string): Promise<void> {
    await expect(locator).toHaveValue(value);
  }

  protected async expectCount(locator: Locator, count: number): Promise<void> {
    await expect(locator).toHaveCount(count);
  }

  // Screenshot helpers
  async takeScreenshot(name?: string): Promise<Buffer> {
    const screenshotName = name || `${this.pageName}-${Date.now()}`;
    logger.action('Take screenshot', screenshotName);
    return await this.page.screenshot({
      path: `reports/screenshots/${screenshotName}.png`,
      fullPage: true,
    });
  }

  // Scroll helpers
  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  // Keyboard helpers
  async pressKey(key: string): Promise<void> {
    logger.action('Press key', key);
    await this.page.keyboard.press(key);
  }

  async pressEnter(): Promise<void> {
    await this.pressKey('Enter');
  }

  async pressTab(): Promise<void> {
    await this.pressKey('Tab');
  }

  async pressEscape(): Promise<void> {
    await this.pressKey('Escape');
  }
}
