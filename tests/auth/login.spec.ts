import { test, expect } from '../../fixtures/test-base';
import { Users, InvalidCredentials } from '../../data';
import { ErrorMessages } from '../../constants';

test.describe('Authentication - Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('Positive Scenarios', () => {
    test('should login successfully with standard_user @smoke @critical', async ({ loginPage, inventoryPage }) => {
      await loginPage.login(Users.standard.username, Users.standard.password);

      await expect(inventoryPage.pageTitle).toBeVisible();
      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should login with performance_glitch_user @regression', async ({ loginPage, inventoryPage }) => {
      await loginPage.login(Users.performance_glitch.username, Users.performance_glitch.password);

      await expect(inventoryPage.pageTitle).toBeVisible({ timeout: 60000 });
      expect(await inventoryPage.isOnInventoryPage()).toBe(true);
    });

    test('should display login page elements correctly @smoke', async ({ loginPage }) => {
      expect(await loginPage.isLogoVisible()).toBe(true);
      expect(await loginPage.isLoginContainerVisible()).toBe(true);
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });

    test('should login using Enter key @regression', async ({ loginPage, inventoryPage }) => {
      await loginPage.enterUsername(Users.standard.username);
      await loginPage.enterPassword(Users.standard.password);
      await loginPage.submitWithEnter();

      await expect(inventoryPage.pageTitle).toBeVisible();
    });
  });

  test.describe('Negative Scenarios - Locked User', () => {
    test('should show error for locked_out_user @smoke @critical', async ({ loginPage }) => {
      await loginPage.login(Users.locked_out.username, Users.locked_out.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.lockedOut);
    });
  });

  test.describe('Negative Scenarios - Invalid Credentials', () => {
    test('should show error for invalid username @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.wrongUsername.username, InvalidCredentials.wrongUsername.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.invalidCredentials);
    });

    test('should show error for invalid password @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.wrongPassword.username, InvalidCredentials.wrongPassword.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.invalidCredentials);
    });

    test('should show error for both invalid credentials @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.bothWrong.username, InvalidCredentials.bothWrong.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });
  });

  test.describe('Negative Scenarios - Empty Fields', () => {
    test('should show error for empty username @smoke', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.emptyUsername.username, InvalidCredentials.emptyUsername.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.usernameRequired);
    });

    test('should show error for empty password @smoke', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.emptyPassword.username, InvalidCredentials.emptyPassword.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.passwordRequired);
    });

    test('should show error for both empty credentials @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.bothEmpty.username, InvalidCredentials.bothEmpty.password);

      await expect(loginPage.errorMessage).toBeVisible();
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toBe(ErrorMessages.login.usernameRequired);
    });
  });

  test.describe('Edge Cases', () => {
    test('should handle whitespace-only input @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.whitespaceOnly.username, InvalidCredentials.whitespaceOnly.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });

    test('should handle very long input @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.veryLongInput.username, InvalidCredentials.veryLongInput.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });

    test('should handle special characters input @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.specialCharacters.username, InvalidCredentials.specialCharacters.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });

    test('should handle unicode characters input @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.unicodeCharacters.username, InvalidCredentials.unicodeCharacters.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });

    test('should dismiss error message when clicking error button @regression', async ({ loginPage }) => {
      await loginPage.login('', '');
      await expect(loginPage.errorMessage).toBeVisible();

      await loginPage.dismissError();

      await expect(loginPage.errorMessage).not.toBeVisible();
    });

    test('should clear inputs and retry login @regression', async ({ loginPage, inventoryPage }) => {
      // First failed attempt
      await loginPage.login(InvalidCredentials.wrongUsername.username, InvalidCredentials.wrongUsername.password);
      await expect(loginPage.errorMessage).toBeVisible();

      // Clear and retry with valid credentials
      await loginPage.clearCredentials();
      await loginPage.login(Users.standard.username, Users.standard.password);

      await expect(inventoryPage.pageTitle).toBeVisible();
    });
  });

  test.describe('Security Tests', () => {
    test('should not expose password in URL @regression', async ({ loginPage, page }) => {
      await loginPage.login(Users.standard.username, Users.standard.password);

      const url = page.url();
      expect(url).not.toContain(Users.standard.password);
      expect(url).not.toContain('password');
    });

    test('should handle SQL injection attempt gracefully @regression', async ({ loginPage }) => {
      await loginPage.login(InvalidCredentials.specialCharacters.username, InvalidCredentials.specialCharacters.password);

      // Should show error, not crash
      await expect(loginPage.errorMessage).toBeVisible();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });
});
