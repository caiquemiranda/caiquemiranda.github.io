import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { paginas } from './paginas';

for (const tema of ['claro', 'escuro']) {
  for (const largura of [1280, 360]) {
    test.describe(`${tema}, ${largura}px`, () => {
      test.use({ viewport: { width: largura, height: 800 } });

      for (const pagina of paginas) {
        test(pagina, async ({ page }) => {
          await page.addInitScript((valor) => {
            localStorage.setItem('tema', valor);
          }, tema);
          await page.goto(pagina);
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`)).toEqual([]);

          const sobra = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          expect(sobra, 'a página não pode rolar para os lados').toBeLessThanOrEqual(0);
        });
      }
    });
  }
}

test('o primeiro Tab leva ao atalho para o conteúdo', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.pular')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();
});
