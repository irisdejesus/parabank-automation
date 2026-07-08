import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test.describe('Registration', () => {
  test('registers a new user successfully', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    const uniqueUsername = `qauser_${Date.now()}`;

    await registerPage.register({
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      street: '123 Test Street',
      city: 'Malilom',
      state: 'Bulacan',
      zipCode: '3000',
      phone: '09171234567',
      ssn: '123-45-6789',
      username: uniqueUsername,
      password: 'TestPass123!',
      confirmPassword: 'TestPass123!'
    });

    // ParaBank shows welcome message with username
    await expect(page.getByRole('heading', { name: 'Welcome ' + uniqueUsername })).toBeVisible();
    await expect(page.getByText('Your account was created')).toBeVisible();
  });

  test('shows validation error when required field is missing', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Only fill first name, leave everything else blank, submit
    await registerPage.firstName.fill('Juan');
    await registerPage.registerButton.click();

    await expect(registerPage.errorMessage.first()).toBeVisible();
  });

  test('shows validation error when password and confirm password mismatch', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Only fill first name, leave everything else blank, submit
    await registerPage.password.fill('TestPass123!');
    await registerPage.confirmPassword.fill('TestPass');
    await registerPage.registerButton.click();
    await expect(page.locator('[id="repeatedPassword.errors"]')).toContainText('Passwords did not match.');
  });
});