import { test, expect } from '@playwright/test';

test('Customer can transfer funds between own accounts', async ({ page }) => {
  const username = 'user' + Date.now();
  const password = 'Test@1234';

  // ---- Step A: Register (test data setup) ----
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
  await expect(page.getByText('Your account was created successfully')).toBeVisible();

  // ---- Step B: Transfer Funds page ----
  await page.getByRole('link', { name: 'Transfer Funds' }).click();

  // Dropdown-la account load aagura varaikkum wait pannu
  await expect(page.locator('#fromAccountId option').first()).toBeAttached();

  await page.locator('#amount').fill('100');
  await page.getByRole('button', { name: 'Transfer' }).click();

  // ---- Step C: Verify ----
  await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
});