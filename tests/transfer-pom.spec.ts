import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { TransferPage } from '../pages/TransferPage';

test('Customer can transfer funds (POM)', async ({ page }) => {
  const username = 'user' + Date.now();
  const password = 'Test@1234';

  const registerPage = new RegisterPage(page);
  const transferPage = new TransferPage(page);

  await registerPage.open();
  await registerPage.registerNewUser(username, password);
  await registerPage.expectRegisterSuccess();

  await transferPage.open();
  await transferPage.transfer('100');
  await transferPage.expectTransferComplete();
});