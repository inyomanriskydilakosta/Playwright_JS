//login dengan user tidak ditemukan
import { test, expect } from '@playwright/test';

test('Login dengan user tidak ditemukan', async ({page}) => {
    await page.goto ('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('ser1777642035093@kampus.ac.id')
    await page.locator('#login-password').fill('putra12345678');

    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText("User tidak ditemukan")).toBeVisible();
});