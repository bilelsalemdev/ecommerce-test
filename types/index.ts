// User types
export interface User {
  username: string;
  password: string;
  type: UserType;
  description: string;
}

export type UserType =
  | 'standard'
  | 'locked_out'
  | 'problem'
  | 'performance_glitch'
  | 'error'
  | 'visual';

// Product types
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

// Checkout types
export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

// Sort options
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface SortOptionDetails {
  value: SortOption;
  label: string;
  description: string;
}

// Test data types
export interface TestDataSet<T> {
  valid: T[];
  invalid: T[];
  edge: T[];
}

// API Response types (for future API testing)
export interface ApiResponse<T> {
  status: number;
  data: T;
  message?: string;
}

// Page state types
export interface PageState {
  url: string;
  title: string;
  isLoaded: boolean;
}

// Test result types
export interface TestMetrics {
  startTime: Date;
  endTime: Date;
  duration: number;
  status: 'passed' | 'failed' | 'skipped' | 'timedOut';
  retries: number;
}

// Browser types
export type BrowserName = 'chromium' | 'firefox' | 'webkit';

export interface BrowserConfig {
  name: BrowserName;
  headless: boolean;
  viewport: {
    width: number;
    height: number;
  };
}
