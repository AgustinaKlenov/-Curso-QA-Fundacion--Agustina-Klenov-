import { test } from '@playwright/test';

test('Abrir página de Solo Deportes', async ({ page }) => {
    await page.goto('https://www.solodeportes.com.ar/');
    await page.waitForTimeout(5000);
});