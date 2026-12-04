import { test, expect } from '@playwright/test';

test('Login fails with wrong credentials', async ({ page }) => {
  // 1. Website open pannu
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  // 2. Wrong username, password type pannu
  await page.locator('input[name="username"]').fill('wronguser');
  await page.locator('input[name="password"]').fill('wrongpass');

  // 3. Login button click pannu
  await page.getByRole('button', { name: 'Log In' }).click();

  // 4. Error message varudha nu check pannu
  await expect(page.getByText('could not be verified')).toBeVisible();
});