export const Users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Normal user - everything works correctly',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'Cannot login - returns error message',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'Intentional bugs: wrong images, broken filters, form glitches',
  },
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'Slow responses but functional',
  },
  error: {
    username: 'error_user',
    password: 'secret_sauce',
    description: 'Triggers error states',
  },
  visual: {
    username: 'visual_user',
    password: 'secret_sauce',
    description: 'Visual/UI bugs',
  },
} as const;

export const Products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    priceNumber: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    priceNumber: 9.99,
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99',
    priceNumber: 15.99,
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    price: '$49.99',
    priceNumber: 49.99,
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    price: '$7.99',
    priceNumber: 7.99,
  },
  testAllTheThings: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '$15.99',
    priceNumber: 15.99,
  },
} as const;

export const ProductsSortedByNameAZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

export const ProductsSortedByNameZA = [...ProductsSortedByNameAZ].reverse();

export const ProductsSortedByPriceLowHigh = [
  'Sauce Labs Onesie',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Test.allTheThings() T-Shirt (Red)',
  'Sauce Labs Backpack',
  'Sauce Labs Fleece Jacket',
];

export const ProductsSortedByPriceHighLow = [
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Backpack',
  'Sauce Labs Bolt T-Shirt',
  'Test.allTheThings() T-Shirt (Red)',
  'Sauce Labs Bike Light',
  'Sauce Labs Onesie',
];

export const ErrorMessages = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
} as const;

export const CheckoutInfo = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
  empty: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
} as const;

export const OrderConfirmation = {
  header: 'Thank you for your order!',
  text: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
} as const;

export const TOTAL_PRODUCTS = 6;
export const TAX_RATE = 0.08;
