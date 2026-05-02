//login dengan password salah
import { test, expect } from '@playwright/test';

test('Login dengan password salah', async ({page}) => {
    await page.goto ('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('user1777642035093@kampus.ac.id')
    await page.locator('#login-password').fill('tra12345678');

    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText("Password salah")).toBeVisible();
});