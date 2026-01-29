export const URLs = {
  // Base URLs
  base: 'https://www.saucedemo.com',
  sauceLabs: 'https://saucelabs.com',

  // Page paths
  paths: {
    login: '/',
    inventory: '/inventory.html',
    productDetail: '/inventory-item.html',
    cart: '/cart.html',
    checkoutStepOne: '/checkout-step-one.html',
    checkoutStepTwo: '/checkout-step-two.html',
    checkoutComplete: '/checkout-complete.html',
  },

  // Full URLs
  pages: {
    login: 'https://www.saucedemo.com/',
    inventory: 'https://www.saucedemo.com/inventory.html',
    cart: 'https://www.saucedemo.com/cart.html',
    checkoutStepOne: 'https://www.saucedemo.com/checkout-step-one.html',
    checkoutStepTwo: 'https://www.saucedemo.com/checkout-step-two.html',
    checkoutComplete: 'https://www.saucedemo.com/checkout-complete.html',
  },

  // URL patterns for matching
  patterns: {
    inventory: '**/inventory.html',
    productDetail: '**/inventory-item.html**',
    cart: '**/cart.html',
    checkoutStepOne: '**/checkout-step-one.html',
    checkoutStepTwo: '**/checkout-step-two.html',
    checkoutComplete: '**/checkout-complete.html',
    sauceLabs: '**/saucelabs.com/**',
  },

  // Query parameters
  queryParams: {
    productId: 'id',
  },
} as const;

export default URLs;
