const { test, expect } = require('@playwright/test');

test.describe('A6 Q1 - cross-browser sample tests', () => {
  test('example.com loads', async ({ page, browserName }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');
    await expect(page.getByRole('link', { name: 'Learn more' })).toBeVisible();
    console.log(`[${browserName}] ${await page.title()}`);
  });

  test('practice login works', async ({ page, browserName }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/', { waitUntil: 'domcontentloaded' });
    await page.getByLabel('Username').fill('student');
    await page.getByLabel('Password').fill('Password123');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    console.log(`[${browserName}] logged in: ${page.url()}`);
  });

    test('practice login page has the correct title', async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Test Login/);
  });

  test('practice login rejects a wrong password', async ({ page, browserName }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/', { waitUntil: 'domcontentloaded' });
    await page.getByLabel('Username').fill('student');
    await page.getByLabel('Password').fill('incorrectPassword');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#error')).toHaveText('Your password is invalid!');
    console.log(`[${browserName}] error shown`);
  });
});
