import { test, expect } from '@playwright/test';
import { login } from './login.js';
test.beforeEach(async ({ page }) => {
  await login(page);
});

test('Products Page Test', async ({ page }) => {
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByText('Products')).toBeVisible();
  await expect(page.locator('.inventory_item')).toHaveCount(6);
  await expect(page.locator('.inventory_item_name')).toHaveCount(6);
  await expect(page.locator('.btn_inventory')).toHaveCount(6);
  await expect(page.locator('.inventory_item_price')).toHaveCount(6);
  await expect(page.locator('.inventory_item_price')).toHaveCount(6);
  await expect(page.locator('.btn_inventory')).toHaveCount(6);
  await page.locator('.btn_inventory').first().click();
  await expect(page.locator('.btn_inventory').first()).toHaveText('Remove');
});

