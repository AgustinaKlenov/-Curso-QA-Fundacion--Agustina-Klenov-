import { test, expect } from '@playwright/test';

test('Ejemplo de test fallido', async ({ page }) => {
  await page.goto('https://www.solodeportes.com.ar/');


  await expect(page).toHaveTitle(/facebook/i);
});
