import { test, expect } from '@playwright/test';

test('Bagikan catatan', async ({ page }) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/');

    await page.locator('#login-email').fill('kipli@kampus.ac.id');
    await page.locator('#login-password').fill('password123');
    await page.locator('#login-form button[type="submit"]').click();

    await expect(page.getByText('Catatan Saya')).toBeVisible();
    await expect(page.locator('.note-card').first()).toBeVisible();

    await page.locator('.note-card').first().getByRole('button', { name: 'Edit' }).click();

    await expect(page.getByRole('heading', { name: 'Edit Catatan' })).toBeVisible();

    await page.getByRole('button', { name: 'Bagikan' }).click();

    await expect(page.getByText('Bagikan Catatan')).toBeVisible();

    await page.locator('#share-email').fill('teman@kampus.ac.id');

    await page.locator('.modal, .dialog').getByRole('button', { name: 'Bagikan' }).click();

    await expect(page.getByText('Catatan berhasil dibagikan!')).toBeVisible();
});