import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Test data: oru row = oru test case
const invalidLogins = [
  {
    name: 'wrong username and password',
    username: 'wronguser',
    password: 'wrongpass',
    message: /could not be verified/,
  },
  {
    name: 'empty username and password',
    username: '',
    password: '',
    message: /Please enter a username and password/,
  },
  {
    name: 'only username entered',
    username: 'someuser',
    password: '',
    message: /Please enter a username and password/,
  },
  {
    name: 'only password entered',
    username: '',
    password: 'abc123',
    message: /Please enter a username and password/,
  },
];

for (const data of invalidLogins) {
  test(`Login fails: ${data.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(data.username, data.password);
    await loginPage.expectErrorMessage(data.message);
  });
}