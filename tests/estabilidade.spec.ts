import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

for (const largura of [1280, 412]) {
  for (const pagina of ['/', '/en/']) {
    test(`${pagina} não se move quando a fonte demora, em ${largura}px`, async ({ page }) => {
      await page.setViewportSize({ width: largura, height: 823 });
      await page.route('**/*.woff2', async (rota) => {
        await new Promise((ok) => setTimeout(ok, 800));
        await rota.continue();
      });
      await page.addInitScript(() => {
        const janela = window as unknown as { deslocamento: number };
        janela.deslocamento = 0;
        new PerformanceObserver((lista) => {
          for (const item of lista.getEntries()) {
            janela.deslocamento += (item as unknown as { value: number }).value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(pagina);
      await page.waitForFunction(() =>
        [...document.fonts].some((f) => f.family.includes('Host Grotesk') && f.status === 'loaded'),
      );
      await page.waitForTimeout(300);
      const total = await page.evaluate(
        () => (window as unknown as { deslocamento: number }).deslocamento,
      );
      expect(total).toBeLessThan(0.05);
    });
  }
}
