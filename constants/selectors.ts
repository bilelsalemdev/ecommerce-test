export const Selectors = {
  // Login Page
  login: {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
    errorButton: '.error-button',
    logo: '.login_logo',
    loginContainer: '.login_container',
    credentialsWrapper: '.login_credentials_wrap',
  },

  // Header / Navigation
  header: {
    burgerMenuButton: '#react-burger-menu-btn',
    burgerCloseButton: '#react-burger-cross-btn',
    menuWrap: '.bm-menu-wrap',
    cartLink: '.shopping_cart_link',
    cartBadge: '.shopping_cart_badge',
    appLogo: '.app_logo',
    secondaryHeader: '.header_secondary_container',
    title: '.title',
  },

  // Burger Menu
  burgerMenu: {
    allItemsLink: '[data-test="inventory-sidebar-link"]',
    aboutLink: '[data-test="about-sidebar-link"]',
    logoutLink: '[data-test="logout-sidebar-link"]',
    resetAppStateLink: '[data-test="reset-sidebar-link"]',
    menuItem: '.bm-item',
  },

  // Inventory / Products Page
  inventory: {
    container: '#inventory_container',
    list: '.inventory_list',
    item: '.inventory_item',
    itemName: '.inventory_item_name',
    itemDescription: '.inventory_item_desc',
    itemPrice: '.inventory_item_price',
    itemImage: '.inventory_item_img img',
    sortDropdown: '[data-test="product-sort-container"]',
    addToCartButton: 'button[data-test^="add-to-cart"]',
    removeButton: 'button[data-test^="remove"]',
  },

  // Product Detail Page
  productDetail: {
    container: '.inventory_details_container',
    name: '.inventory_details_name',
    description: '.inventory_details_desc',
    price: '.inventory_details_price',
    image: '.inventory_details_img img',
    addToCartButton: '[data-test^="add-to-cart"]',
    removeButton: '[data-test^="remove"]',
    backButton: '[data-test="back-to-products"]',
  },

  // Cart Page
  cart: {
    container: '#cart_contents_container',
    list: '.cart_list',
    item: '.cart_item',
    itemName: '.inventory_item_name',
    itemDescription: '.inventory_item_desc',
    itemPrice: '.inventory_item_price',
    itemQuantity: '.cart_quantity',
    removeButton: 'button[data-test^="remove"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
    checkoutButton: '[data-test="checkout"]',
  },

  // Checkout Step One (Information)
  checkoutInfo: {
    container: '#checkout_info_container',
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    errorMessage: '[data-test="error"]',
    errorButton: '.error-button',
  },

  // Checkout Step Two (Overview)
  checkoutOverview: {
    container: '#checkout_summary_container',
    cartItem: '.cart_item',
    itemName: '.inventory_item_name',
    itemDescription: '.inventory_item_desc',
    itemPrice: '.inventory_item_price',
    itemQuantity: '.cart_quantity',
    subtotalLabel: '.summary_subtotal_label',
    taxLabel: '.summary_tax_label',
    totalLabel: '.summary_total_label',
    paymentInfo: '.summary_value_label',
    finishButton: '[data-test="finish"]',
    cancelButton: '[data-test="cancel"]',
  },

  // Checkout Complete
  checkoutComplete: {
    container: '#checkout_complete_container',
    header: '.complete-header',
    text: '.complete-text',
    ponyExpressImage: '.pony_express',
    backHomeButton: '[data-test="back-to-products"]',
  },

  // Common
  common: {
    errorIcon: '.error_icon',
    inputError: '.input_error',
    formGroup: '.form_group',
  },
} as const;

export default Selectors;
