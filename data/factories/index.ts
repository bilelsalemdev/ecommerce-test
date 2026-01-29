import { Product, CartItem, CheckoutInfo, OrderSummary } from '../../types';
import { Products, TAX_RATE } from '../products';

export class TestDataFactory {
  // Generate random checkout info
  static createCheckoutInfo(overrides: Partial<CheckoutInfo> = {}): CheckoutInfo {
    return {
      firstName: `Test${Date.now()}`,
      lastName: `User${Math.floor(Math.random() * 1000)}`,
      postalCode: String(Math.floor(10000 + Math.random() * 90000)),
      ...overrides,
    };
  }

  // Create cart item from product
  static createCartItem(product: Product, quantity: number = 1): CartItem {
    return {
      ...product,
      quantity,
    };
  }

  // Create multiple cart items
  static createCartItems(products: Product[], quantities?: number[]): CartItem[] {
    return products.map((product, index) => ({
      ...product,
      quantity: quantities?.[index] ?? 1,
    }));
  }

  // Get random products
  static getRandomProducts(count: number): Product[] {
    const productList = Object.values(Products);
    const shuffled = [...productList].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, productList.length));
  }

  // Get random product
  static getRandomProduct(): Product {
    const productList = Object.values(Products);
    return productList[Math.floor(Math.random() * productList.length)];
  }

  // Calculate order summary
  static calculateOrderSummary(items: CartItem[]): OrderSummary {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    const total = Math.round((subtotal + tax) * 100) / 100;

    return {
      items,
      subtotal: Math.round(subtotal * 100) / 100,
      tax,
      total,
    };
  }

  // Get products by price range
  static getProductsByPriceRange(min: number, max: number): Product[] {
    return Object.values(Products).filter(
      (product) => product.price >= min && product.price <= max
    );
  }

  // Get cheapest product
  static getCheapestProduct(): Product {
    return Object.values(Products).reduce((min, product) =>
      product.price < min.price ? product : min
    );
  }

  // Get most expensive product
  static getMostExpensiveProduct(): Product {
    return Object.values(Products).reduce((max, product) =>
      product.price > max.price ? product : max
    );
  }

  // Generate invalid email (for future use)
  static generateInvalidEmail(): string {
    const invalidFormats = [
      'invalid',
      'invalid@',
      '@invalid.com',
      'invalid@.com',
      'invalid@com',
      'invalid@@test.com',
      'invalid @test.com',
      'invalid@test .com',
    ];
    return invalidFormats[Math.floor(Math.random() * invalidFormats.length)];
  }

  // Generate test string with specific length
  static generateString(length: number, char: string = 'a'): string {
    return char.repeat(length);
  }

  // Generate XSS payload
  static getXSSPayloads(): string[] {
    return [
      '<script>alert("xss")</script>',
      '<img src=x onerror=alert("xss")>',
      '"><script>alert("xss")</script>',
      "javascript:alert('xss')",
      '<svg onload=alert("xss")>',
    ];
  }

  // Generate SQL injection payload
  static getSQLInjectionPayloads(): string[] {
    return [
      "'; DROP TABLE users; --",
      "' OR '1'='1",
      "1; DROP TABLE users",
      "' UNION SELECT * FROM users --",
      "admin'--",
    ];
  }
}

export default TestDataFactory;
