import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../fixtures/users';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).goto();
  });

  test('standard user can log in @smoke', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(users.standard.username, users.standard.password);
    await new InventoryPage(page).expectLoaded();
  });

  test('locked out user sees a clear error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(users.lockedOut.username, users.lockedOut.password);
    await login.expectError('Sorry, this user has been locked out.');
  });

  test('empty credentials show validation errors', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('', '');
    await login.expectError('Username is required');
  });

  test('wrong password is rejected', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(users.standard.username, 'wrong_password');
    await login.expectError('Username and password do not match');
  });
});
