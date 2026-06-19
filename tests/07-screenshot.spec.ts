import { test, expect } from '@playwright/test';

test('Generar evidencia', async ({ page }) => {
    await page.goto('https://www.solodeportes.com.ar/');

    const buscador = page.getByPlaceholder('¿Qué estás buscando?');

    await expect(buscador).toBeVisible();
    await buscador.fill('zapatillas');
    await buscador.press('Enter');

    await expect(page).toHaveURL(/search|zapatillas/i);

    await page.screenshot({
        path: 'evidencia.png',
        fullPage: true
    });
});