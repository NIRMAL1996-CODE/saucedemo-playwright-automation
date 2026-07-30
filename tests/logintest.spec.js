
// import { test, expect } from '@playwright/test';

// test('Login Test', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');

//   await expect(page).toHaveTitle('Swag Labs');
  
//   await page.locator('#user-name').fill('standard_user');
//   await page.locator('#password').fill('secret_sauce');
//   await page.locator('#login-button').click();
//   await page.waitForTimeout(3000);
// });

import { test, expect } from '@playwright/test';
import { login } from './login.js';

test('Login Test', async ({ page }) => {
  await login(page);

  await expect(page).toHaveURL(/inventory.html/);
});