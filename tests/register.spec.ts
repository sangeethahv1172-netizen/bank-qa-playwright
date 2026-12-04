import { test, expect } from '@playwright/test';

test('New user can register successfully', async ({ page }) => {
  const username = 'user' + Date.now();   // ovvoru thadavaiyum unique name
  const password = 'Test@1234';

  await page.goto('https://parabank.parasoft.com/parabank/register.htm');

  await page.locator('[id="customer.firstName"]').fill('Ravi');
  await page.locator('[id="customer.lastName"]').fill('Kumar');
  await page.locator('[id="customer.address.street"]').fill('12 Anna Salai');
  await page.locator('[id="customer.address.city"]').fill('Chennai');
  await page.locator('[id="customer.address.state"]').fill('TN');
  await page.locator('[id="customer.address.zipCode"]').fill('600001');
  await page.locator('[id="customer.phoneNumber"]').fill('9876543210');
  await page.locator('[id="customer.ssn"]').fill('123-45-6789');
  await page.locator('[id="customer.username"]').fill(username);
  await page.locator('[id="customer.password"]').fill(password);
  await page.locator('#repeatedPassword').fill(password);

  await page.getByRole('button', { name: 'Register' }).click();

  // Expected result check
  await expect(page.getByText('Your account was created successfully')).toBeVisible();
});