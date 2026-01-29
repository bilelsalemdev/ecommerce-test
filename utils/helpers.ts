import { Page, expect } from '@playwright/test';
import { TAX_RATE } from '../data';

// Price calculations
export function calculateSubtotal(prices: number[]): number {
  const sum = prices.reduce((total, price) => total + price, 0);
  return Math.round(sum * 100) / 100;
}

export function calculateTax(subtotal: number, taxRate: number = TAX_RATE): number {
  return Math.round(subtotal * taxRate * 100) / 100;
}

export function calculateTotal(subtotal: number, tax: number): number {
  return Math.round((subtotal + tax) * 100) / 100;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace(/[$,]/g, ''));
}

// Wait utilities
export async function waitForNetworkIdle(page: Page, timeout: number = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function waitForDomContentLoaded(page: Page, timeout: number = 30000): Promise<void> {
  await page.waitForLoadState('domcontentloaded', { timeout });
}

export async function waitForAnimationEnd(page: Page, selector: string): Promise<void> {
  await page.locator(selector).evaluate((el) => {
    return new Promise<void>((resolve) => {
      const onAnimationEnd = () => {
        el.removeEventListener('animationend', onAnimationEnd);
        el.removeEventListener('transitionend', onAnimationEnd);
        resolve();
      };
      el.addEventListener('animationend', onAnimationEnd);
      el.addEventListener('transitionend', onAnimationEnd);
      // Fallback timeout
      setTimeout(resolve, 1000);
    });
  });
}

// Retry utility
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw lastError;
}

// Screenshot utilities
export async function takeScreenshot(page: Page, name: string): Promise<Buffer> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return await page.screenshot({
    path: `reports/screenshots/${name}-${timestamp}.png`,
    fullPage: true,
  });
}

// Scroll utilities
export async function scrollToBottom(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
}

export async function scrollToTop(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 0));
}

export async function scrollToElement(page: Page, selector: string): Promise<void> {
  await page.locator(selector).scrollIntoViewIfNeeded();
}

// URL utilities
export function getUrlPath(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export function getQueryParams(url: string): Record<string, string> {
  try {
    const urlObj = new URL(url);
    const params: Record<string, string> = {};
    urlObj.searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  } catch {
    return {};
  }
}

// String utilities
export function generateRandomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - 3) + '...';
}

// Array utilities
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function getRandomItems<T>(array: T[], count: number): T[] {
  return shuffleArray(array).slice(0, count);
}

// Comparison utilities
export function arraysEqual<T>(a: T[], b: T[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((val, index) => val === b[index]);
}

export function isSortedAscending(array: number[]): boolean {
  return array.every((val, i) => i === 0 || val >= array[i - 1]);
}

export function isSortedDescending(array: number[]): boolean {
  return array.every((val, i) => i === 0 || val <= array[i - 1]);
}

// Assertion helpers
export async function assertUrlContains(page: Page, substring: string): Promise<void> {
  const url = page.url();
  expect(url).toContain(substring);
}

export async function assertUrlEquals(page: Page, expectedUrl: string): Promise<void> {
  const url = page.url();
  expect(url).toBe(expectedUrl);
}

export async function assertElementCount(page: Page, selector: string, count: number): Promise<void> {
  const elements = page.locator(selector);
  await expect(elements).toHaveCount(count);
}

// Cookie utilities
export async function getCookie(page: Page, name: string): Promise<string | undefined> {
  const cookies = await page.context().cookies();
  const cookie = cookies.find((c) => c.name === name);
  return cookie?.value;
}

export async function clearCookies(page: Page): Promise<void> {
  await page.context().clearCookies();
}

// Local storage utilities
export async function getLocalStorageItem(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((k) => localStorage.getItem(k), key);
}

export async function setLocalStorageItem(page: Page, key: string, value: string): Promise<void> {
  await page.evaluate(({ k, v }) => localStorage.setItem(k, v), { k: key, v: value });
}

export async function clearLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.clear());
}

// Session storage utilities
export async function getSessionStorageItem(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((k) => sessionStorage.getItem(k), key);
}

export async function clearSessionStorage(page: Page): Promise<void> {
  await page.evaluate(() => sessionStorage.clear());
}
