//Edit catatan
import { test, expect } from '@playwright/test';

test('Edit catatan', async ({page}) => {

    await page.goto('https://kampusnote-api.budasuyasa.workers.dev/')

    await page.locator('#login-email').fill('kipli@kampus.ac.id')
    await page.locator('#login-password').fill('password123')
    await page.locator('#login-form button[type="submit"]').click()

    await expect(page.getByText("Catatan Saya")).toBeVisible({ timeout: 10000 })

    await page.getByRole('button', { name: 'Edit' }).first().click()

    await page.locator('#note-title').fill('Catatan Test Edited')
    await page.locator('#note-category').selectOption('Basis Data')
    await page.locator('#note-date').fill('2026-05-01')
    await page.locator('#note-content').fill('Ini isi catatan yang sudah diedit')

    await page.getByRole('button', { name: 'Simpan Perubahan' }).click()

    await expect(page.getByText("Catatan berhasil disimpan!")).toBeVisible()
});