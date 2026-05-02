//edit profil
import { test, expect } from '@playwright/test';

test('Edit profil', async ({ page }) => {
    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('aman@kampus.ac.id')
    await page.locator('#login-password').fill('password123')
    await page.locator('#login-form button[type="submit"]').click()

    await page.waitForSelector('button:has-text("Profil")')
    await page.getByRole('button', { name: 'Profil' }).click()

    await expect(page.getByText('Profil Saya')).toBeVisible()

    const nameInput = page.locator('#profile-name').first()

    await expect(nameInput).toBeVisible()

    const newName = `aman_${Date.now()}`
    await nameInput.fill(newName)

    await page.getByRole('button', { name: 'Simpan Perubahan' }).click()

    await expect(page.getByText('Profil berhasil diupdate!')).toBeVisible();
});