//regis email sudah terdaftar
import { test, expect } from '@playwright/test';

test('Register dengan email yang sudah terdaftar', async ({page}) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.getByRole('button', { name: 'Daftar' }).click();

    await page.locator('#reg-name').fill('aman')
    await page.locator('#reg-email').fill('aman@kampus.ac.id')
    await page.locator('#reg-password').fill('password123');

    await page.locator('#register-form button[type="submit"]').click();

    await expect(page.getByText("Email sudah terdaftar")).toBeVisible();
});