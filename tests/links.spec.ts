import { expect, test } from '@playwright/test';
import { paginas } from './paginas';

// O LinkedIn recusa acessos automáticos; esse endereço é conferido à mão.
const semTeste = ['www.linkedin.com'];

test('todos os links funcionam', async ({ page, request, baseURL }) => {
  const links = new Map<string, string>();
  const ancoras = new Map<string, Set<string>>();

  for (const pagina of paginas) {
    await page.goto(pagina);
    ancoras.set(
      pagina,
      new Set(await page.locator('[id]').evaluateAll((els) => els.map((el) => el.id))),
    );
    for (const href of await page
      .locator('a[href]')
      .evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href))) {
      links.set(href, pagina);
    }
  }

  const origem = new URL(baseURL ?? '').origin;
  const externos: string[] = [];
  for (const [href, pagina] of links) {
    const url = new URL(href);
    if (url.origin !== origem) {
      if (!semTeste.includes(url.hostname)) externos.push(href);
      continue;
    }
    expect.soft(paginas, `${href}, em ${pagina}`).toContain(url.pathname);
    if (url.hash) {
      expect
        .soft([...(ancoras.get(url.pathname) ?? [])], `${href}, em ${pagina}`)
        .toContain(url.hash.slice(1));
    }
  }

  await Promise.all(
    externos.map((href) =>
      expect
        .soft(async () => {
          const resposta = await request.get(href);
          expect(resposta.status(), `${href}, em ${links.get(href)}`).toBeLessThan(400);
        })
        .toPass({ timeout: 20_000 }),
    ),
  );
});
