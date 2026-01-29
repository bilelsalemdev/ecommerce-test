export const ErrorMessages = {
  // Login errors
  login: {
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
  },

  // Checkout errors
  checkout: {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
  },

  // Generic errors
  generic: {
    pageNotFound: 'Page not found',
    serverError: 'Server error',
    networkError: 'Network error',
  },
} as const;

export const SuccessMessages = {
  // Order confirmation
  order: {
    header: 'Thank you for your order!',
    dispatchText: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  },
} as const;

export const PageTitles = {
  login: 'Swag Labs',
  inventory: 'Products',
  cart: 'Your Cart',
  checkoutInfo: 'Checkout: Your Information',
  checkoutOverview: 'Checkout: Overview',
  checkoutComplete: 'Checkout: Complete!',
} as const;

export const ButtonLabels = {
  login: 'Login',
  addToCart: 'Add to cart',
  remove: 'Remove',
  continueShopping: 'Continue Shopping',
  checkout: 'Checkout',
  continue: 'Continue',
  cancel: 'Cancel',
  finish: 'Finish',
  backHome: 'Back Home',
} as const;

export default {
  ErrorMessages,
  SuccessMessages,
  PageTitles,
  ButtonLabels,
};
