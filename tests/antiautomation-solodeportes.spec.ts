import { test, expect } from '@playwright/test';

test('Antiautomation Solo Deportes', async ({ page }) => {

  // Ir a la página
  await page.goto('https://www.solodeportes.com.ar/');

  // Esperar que cargue el buscador (más estable que esperar tiempo fijo)
  const buscador = page.getByPlaceholder('¿Qué estás buscando?');

  await expect(buscador).toBeVisible();

  // Escribir búsqueda
  await buscador.fill('zapatillas');

  // Presionar Enter
  await page.keyboard.press('Enter');

  // Esperar resultados (puede variar el selector según la web)
  await page.waitForLoadState('networkidle');

  // Screenshot (EVIDENCIA)
  await page.screenshot({
    path: 'evidencia-solo-deportes.png',
    fullPage: true
  });

});