import { test , expect } from '@playwright/test';

test('Validar URL de Solo Deportes', async ({page}) => { 

    await page.goto('https://www.solodeportes.com.ar/');
    await expect(page).toHaveURL('https://www.solodeportes.com.ar/');
});

