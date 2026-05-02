//hapus catatan
import { test, expect } from '@playwright/test';

test('Hapus catatan', async ({ page }) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('kipli@kampus.ac.id')
    await page.locator('#login-password').fill('password123')
    await page.locator('#login-form button[type="submit"]').click()

    await expect(page.getByText("Catatan Saya")).toBeVisible()

    const noteCard = page.locator('.note-card').first()

    await noteCard.getByRole('button', { name: 'Hapus' }).click()

});