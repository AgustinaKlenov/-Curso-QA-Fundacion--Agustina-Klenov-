import { test, expect } from '@playwright/test';

test('Escribir en el buscador', async ({ page }) => {
    await page.goto('https://www.solodeportes.com.ar/');

    const buscador = page.getByPlaceholder('¿Qué estás buscando?');

    await expect(buscador).toBeVisible();
    await buscador.fill('zapatillas');

    await page.waitForTimeout(3000);
}); 
