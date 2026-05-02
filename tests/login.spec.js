//login email valid
import { test, expect } from '@playwright/test';

test('Login dengan email benar', async ({page}) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('kipli@kampus.ac.id')
    await page.locator('#login-password').fill('password123')

    await page.locator('#login-form button[type="submit"]').click()

    await expect(page.getByText("Catatan Saya")).toBeVisible();
});