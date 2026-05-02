//regis email belum terdaftar
import { test, expect } from '@playwright/test';

test('Register dengan email yang belum terdaftar', async ({page}) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')


    await page.getByRole('button', { name: 'Daftar' }).click();
    
    const randomName = `user${Date.now()}`
    const randomEmail = `user${Date.now()}@kampus.ac.id`
    
    await page.locator('#reg-name').fill(randomName)
    await page.locator('#reg-email').fill(randomEmail)
    await page.locator('#reg-password').fill('password123');

    await page.locator('#register-form button[type="submit"]').click();

    await expect(page.getByText("Registrasi berhasil! Silakan login.")).toBeVisible();
});