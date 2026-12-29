import { expect, test } from '@playwright/test';

test('a planta e o painel acompanham o equipamento escolhido', async ({ page }) => {
  await page.goto('/');
  const passos = page.locator('.passos:visible');
  await expect(passos).toContainText('DF-07');

  // Pelo teclado, no botão
  await page.getByRole('button', { name: 'Válvula' }).press('Enter');
  await expect(passos).toHaveCount(1);
  await expect(passos).toContainText('VL-04');
  await expect(page.locator('.marcador.ativo')).toHaveAttribute('data-equipamento', 'VL-04');

  // Pelo mouse, na planta
  await page.locator('.marcador[data-equipamento="QD-01"] .toque').click();
  await expect(passos).toContainText('QD-01');
  await expect(page.locator('.sala.ativo')).toHaveAttribute('data-sala', 'eletrica');
});

test('o tema escolhido continua na próxima página', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Tema escuro' }).click();
  await page.goto('/en/projects/');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro');
  await expect(page.getByRole('button', { name: 'Light theme' })).toBeVisible();
});
