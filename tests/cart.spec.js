import { test, expect } from '@playwright/test';
import { login } from './login.js';


test.beforeEach(async ({ page }) => {
  await login(page);
  await page.locator('.btn_inventory').first().click();
});

test('Cart Page Test', async({page})=>{
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart.html/);
  await expect(page.locator('.title')).toHaveText('Your Cart');
  
  //removebutton
  await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
  await page.getByRole('button', { name: 'Remove' }).click();
  
  //cart
  await expect(page.locator('.cart_item')).toHaveCount(0);
  await expect(page.locator('.removed_cart_item')).toBeHidden();

  await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
  
  //shopping button
  await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});
