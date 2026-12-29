import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const etapas = [
  { nome: 'Operar', etiqueta: 'BB-02 desarmou', texto: 'Desarmada' },
  { nome: 'Localizar', etiqueta: 'BB-02', texto: 'Casa de bombas, base 2' },
  { nome: 'Analisar', etiqueta: 'BB-02, dia 3', texto: '9 desarmes em 3 dias' },
  { nome: 'Resolver', etiqueta: 'BB-02 ligada', texto: 'OS criada, prioridade alta' },
];

for (const tema of ['claro', 'escuro']) {
  for (const largura of [1280, 360]) {
    test(`cada etapa mostra seu resultado, tema ${tema}, ${largura}px`, async ({ page }) => {
      await page.addInitScript((valor) => {
        localStorage.setItem('tema', valor);
      }, tema);
      await page.setViewportSize({ width: largura, height: 800 });
      await page.goto('/');
      for (const { nome, etiqueta, texto } of etapas) {
        const botao = page.getByRole('button', { name: nome });
        await botao.press('Enter');
        await expect(botao).toHaveAttribute('aria-current', 'step');
        await expect(page.locator('.etiqueta text')).toHaveText(etiqueta);
        await expect(page.locator('.vivo .corpo')).toContainText(texto);
        await page.waitForTimeout(400); // fim da transição de cores
        const { violations } = await new AxeBuilder({ page }).include('.palco').analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`)).toEqual([]);
      }
    });
  }
}

test('com movimento reduzido, a cena começa parada no resultado final', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Reproduzir' })).toBeVisible();
  await expect(page.locator('.etiqueta text')).toHaveText('BB-02 ligada');
  const antes = await page.locator('.palco').innerHTML();
  await page.waitForTimeout(500);
  expect(await page.locator('.palco').innerHTML()).toBe(antes);
});

test.describe('com movimento', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('a animação toca sozinha e pode ser pausada', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.etiqueta text')).toHaveText('BB-02 ligada', { timeout: 10_000 });
    await expect(page.locator('.etiqueta text')).toHaveText('BB-02 desarmou', { timeout: 10_000 });
    await page.getByRole('button', { name: 'Pausar' }).click();
    await expect(page.getByRole('button', { name: 'Reproduzir' })).toBeVisible();
    const antes = await page.locator('.planta').innerHTML();
    await page.waitForTimeout(500);
    expect(await page.locator('.planta').innerHTML()).toBe(antes);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

  test('todas as etapas ficam visíveis', async ({ page }) => {
    await page.goto('/');
    for (const { texto } of etapas.slice(1)) {
      await expect(page.locator('.linha').getByText(texto).first()).toBeVisible();
    }
  });
});
