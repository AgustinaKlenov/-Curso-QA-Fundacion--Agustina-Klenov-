import { test, expect } from '@playwright/test';

test('Validar resultados de búsqueda', async ({ page }) => {
  await page.goto('https://www.solodeportes.com.ar/');

  const buscador = page.getByPlaceholder('¿Qué estás buscando?');

  await buscador.fill('zapatillas');
  await buscador.press('Enter');

  await expect(page).toHaveURL(/search|zapatillas/i);
});