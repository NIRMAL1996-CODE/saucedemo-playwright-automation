import { test, expect } from '@playwright/test';
import { login } from './login.js';


test.beforeEach(async ({ page }) => {
  await login(page);
  await page.locator('.btn_inventory').first().click();
  await page.locator('.shopping_cart_link').click();

});

test('Checkout Page Test', async({page})=>{
  
await page.getByRole('button', { name:'Checkout' }).click();
await expect(page.locator('.title')).toHaveText('Checkout: Your Information');


await page.getByPlaceholder('First Name').fill('Nirmal');
await page.getByPlaceholder('Last Name').fill('Jaiswal');
await page.getByPlaceholder('Zip/Postal Code').fill('460001');

 
await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
await page.getByRole('button', { name: 'Continue' }).click();
await expect(page.locator('.title')).toHaveText('Checkout: Overview');

await expect(page.locator('.inventory_item_name')).toBeVisible();
await expect(page.locator('.inventory_item_price')).toBeVisible();
await expect(page.locator('.cart_quantity')).toHaveText('1');
await expect(page.locator('.summary_total_label')).toBeVisible();

await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
await page.getByRole('button', { name: 'Finish' }).click();

await expect(page.locator('.title')).toHaveText('Checkout: Complete!');

//  await page.getByRole('button', { name: 'Cancel' }).click();
//  await expect(page).toHaveURL(/inventory.html/);

});


