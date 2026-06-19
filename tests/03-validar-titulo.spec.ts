import { test, expect } from '@playwright/test';

test('Validar título de la página', async ({ page }) => {
  await page.goto('https://www.solodeportes.com.ar/');

  await expect(page).toHaveTitle(
    'Solo Deportes - Calzado e indumentaria para el deporte'
  );
});