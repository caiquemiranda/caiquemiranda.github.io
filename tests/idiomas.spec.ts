import { expect, test } from '@playwright/test';
import { paginas } from './paginas';

for (const pagina of paginas.filter((p) => p !== '/404.html')) {
  test(`idioma e tradução de ${pagina}`, async ({ page }) => {
    const ingles = pagina.startsWith('/en/');
    await page.goto(pagina);
    await expect(page.locator('html')).toHaveAttribute('lang', ingles ? 'en' : 'pt-BR');
    await expect(page.locator('h1')).toHaveCount(1);

    // Ida e volta pelo link de idioma termina na mesma página.
    await page.getByRole('link', { name: ingles ? 'Português' : 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', ingles ? 'pt-BR' : 'en');
    await page.getByRole('link', { name: ingles ? 'English' : 'Português' }).click();
    await expect(page).toHaveURL(pagina);
  });
}

for (const [pagina, chamada] of [
  ['/', 'Software para o técnico localizar, analisar e resolver'],
  ['/en/', 'Software that helps technicians locate, analyze and resolve'],
] as const) {
  test(`chamada de ${pagina}`, async ({ page }) => {
    await page.goto(pagina);
    await expect(page.locator('h1')).toHaveText(chamada);
  });
}
