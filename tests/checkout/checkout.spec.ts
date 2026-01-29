import { test, expect } from '../../fixtures/test-base';
import { Users, Products, DefaultCheckoutInfo, InvalidCheckoutInfo, EdgeCaseCheckoutInfo, TAX_RATE } from '../../data';
import { ErrorMessages, SuccessMessages } from '../../constants';
import { calculateTax, calculateTotal } from '../../utils';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  test.describe('Complete Checkout - Happy Path', () => {
    test('should complete checkout successfully with single item @smoke @critical', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);

      await checkoutOverviewPage.finish();

      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
      const header = await checkoutCompletePage.getCompleteHeader();
      expect(header).toBe(SuccessMessages.order.header);
    });

    test('should complete checkout with multiple items @smoke', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.addToCart(Products.onesie.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.finish();

      expect(await checkoutCompletePage.isOnCheckoutCompletePage()).toBe(true);
    });

    test('should display order confirmation message @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.finish();

      const text = await checkoutCompletePage.getCompleteText();
      expect(text).toContain('dispatched');
    });

    test('should navigate back home after order completion @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.finish();
      await checkoutCompletePage.backHome();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });
  });

  test.describe('Checkout Information - Validation', () => {
    test.beforeEach(async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();
    });

    test('should show error for empty first name @smoke', async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        InvalidCheckoutInfo.emptyFirstName.firstName,
        InvalidCheckoutInfo.emptyFirstName.lastName,
        InvalidCheckoutInfo.emptyFirstName.postalCode
      );
      await checkoutInfoPage.continue();

      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      const errorText = await checkoutInfoPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.checkout.firstNameRequired);
    });

    test('should show error for empty last name @smoke', async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        InvalidCheckoutInfo.emptyLastName.firstName,
        InvalidCheckoutInfo.emptyLastName.lastName,
        InvalidCheckoutInfo.emptyLastName.postalCode
      );
      await checkoutInfoPage.continue();

      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      const errorText = await checkoutInfoPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.checkout.lastNameRequired);
    });

    test('should show error for empty postal code @smoke', async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        InvalidCheckoutInfo.emptyPostalCode.firstName,
        InvalidCheckoutInfo.emptyPostalCode.lastName,
        InvalidCheckoutInfo.emptyPostalCode.postalCode
      );
      await checkoutInfoPage.continue();

      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      const errorText = await checkoutInfoPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.checkout.postalCodeRequired);
    });

    test('should show error for all empty fields @regression', async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        InvalidCheckoutInfo.allEmpty.firstName,
        InvalidCheckoutInfo.allEmpty.lastName,
        InvalidCheckoutInfo.allEmpty.postalCode
      );
      await checkoutInfoPage.continue();

      await expect(checkoutInfoPage.errorMessage).toBeVisible();
    });

    test('should dismiss error and continue after correction @regression', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
      // Trigger error
      await checkoutInfoPage.continue();
      await expect(checkoutInfoPage.errorMessage).toBeVisible();

      // Dismiss and correct
      await checkoutInfoPage.dismissError();
      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
    });
  });

  test.describe('Checkout Information - Edge Cases', () => {
    test.beforeEach(async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();
    });

    test('should accept special characters in name @regression', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        EdgeCaseCheckoutInfo.specialCharactersInName.firstName,
        EdgeCaseCheckoutInfo.specialCharactersInName.lastName,
        EdgeCaseCheckoutInfo.specialCharactersInName.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
    });

    test('should accept unicode characters @regression', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        EdgeCaseCheckoutInfo.unicodeCharacters.firstName,
        EdgeCaseCheckoutInfo.unicodeCharacters.lastName,
        EdgeCaseCheckoutInfo.unicodeCharacters.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
    });

    test('should accept alphanumeric postal code @regression', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        EdgeCaseCheckoutInfo.alphanumericPostalCode.firstName,
        EdgeCaseCheckoutInfo.alphanumericPostalCode.lastName,
        EdgeCaseCheckoutInfo.alphanumericPostalCode.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
    });

    test('should accept single character inputs @regression', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
      await checkoutInfoPage.fillCheckoutInfo(
        EdgeCaseCheckoutInfo.singleCharacter.firstName,
        EdgeCaseCheckoutInfo.singleCharacter.lastName,
        EdgeCaseCheckoutInfo.singleCharacter.postalCode
      );
      await checkoutInfoPage.continue();

      expect(await checkoutOverviewPage.isOnCheckoutOverviewPage()).toBe(true);
    });
  });

  test.describe('Checkout Overview - Order Summary', () => {
    test('should verify item details in checkout overview @smoke', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      const items = await checkoutOverviewPage.getCartItems();
      expect(items.length).toBe(2);

      const itemNames = items.map(item => item.name);
      expect(itemNames).toContain(Products.backpack.name);
      expect(itemNames).toContain(Products.bikeLight.name);
    });

    test('should verify price calculation (subtotal + tax = total) @smoke @critical', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      const subtotal = await checkoutOverviewPage.getSubtotal();
      const tax = await checkoutOverviewPage.getTax();
      const total = await checkoutOverviewPage.getTotal();

      const expectedSubtotal = Products.backpack.price + Products.bikeLight.price;
      expect(subtotal).toBeCloseTo(expectedSubtotal, 2);

      const expectedTax = calculateTax(subtotal, TAX_RATE);
      expect(tax).toBeCloseTo(expectedTax, 2);

      const expectedTotal = calculateTotal(subtotal, tax);
      expect(total).toBeCloseTo(expectedTotal, 2);
    });

    test('should display payment information @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      const paymentInfo = await checkoutOverviewPage.getPaymentInfo();
      expect(paymentInfo).toBeTruthy();
    });

    test('should display shipping information @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();

      const shippingInfo = await checkoutOverviewPage.getShippingInfo();
      expect(shippingInfo).toBeTruthy();
    });
  });

  test.describe('Checkout Cancellation', () => {
    test('should cancel from checkout info page @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.cancel();

      expect(await cartPage.isOnCartPage()).toBe(true);
    });

    test('should cancel from checkout overview page @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.fillCheckoutInfo(
        DefaultCheckoutInfo.firstName,
        DefaultCheckoutInfo.lastName,
        DefaultCheckoutInfo.postalCode
      );
      await checkoutInfoPage.continue();
      await checkoutOverviewPage.cancel();

      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should preserve cart after canceling checkout @regression', async ({
      inventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await inventoryPage.addToCart(Products.backpack.name);
      await inventoryPage.addToCart(Products.bikeLight.name);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutInfoPage.cancel();

      expect(await cartPage.getCartItemCount()).toBe(2);
    });
  });
});
