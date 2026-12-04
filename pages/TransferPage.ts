import { Page, expect } from '@playwright/test';

export class TransferPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
  }

  async transfer(amount: string) {
    // Dropdown-la account load aagura varaikkum wait
    await expect(this.page.locator('#fromAccountId option').first()).toBeAttached();
    await this.page.locator('#amount').fill(amount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }

  async expectTransferComplete() {
    await expect(
      this.page.getByRole('heading', { name: 'Transfer Complete!' })
    ).toBeVisible();
  }
}