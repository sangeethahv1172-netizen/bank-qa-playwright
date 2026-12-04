import { Page, expect } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://parabank.parasoft.com/parabank/register.htm');
  }

  async registerNewUser(username: string, password: string) {
    await this.page.locator('[id="customer.firstName"]').fill('Ravi');
    await this.page.locator('[id="customer.lastName"]').fill('Kumar');
    await this.page.locator('[id="customer.address.street"]').fill('12 Anna Salai');
    await this.page.locator('[id="customer.address.city"]').fill('Chennai');
    await this.page.locator('[id="customer.address.state"]').fill('TN');
    await this.page.locator('[id="customer.address.zipCode"]').fill('600001');
    await this.page.locator('[id="customer.phoneNumber"]').fill('9876543210');
    await this.page.locator('[id="customer.ssn"]').fill('123-45-6789');
    await this.page.locator('[id="customer.username"]').fill(username);
    await this.page.locator('[id="customer.password"]').fill(password);
    await this.page.locator('#repeatedPassword').fill(password);
    await this.page.getByRole('button', { name: 'Register' }).click();
  }

  async expectRegisterSuccess() {
    await expect(
      this.page.getByText('Your account was created successfully')
    ).toBeVisible();
  }
}