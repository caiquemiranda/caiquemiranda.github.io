import { expect, test } from '@playwright/test';

test('o tema escuro é o padrão, e a escolha continua na próxima página', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro');
  await page.getByRole('button', { name: 'Tema claro' }).click();
  await page.goto('/en/projects/');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'claro');
  await expect(page.getByRole('button', { name: 'Dark theme' })).toBeVisible();
});
