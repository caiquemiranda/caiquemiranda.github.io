import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Para usar um domínio próprio, troque só este endereço (veja o README).
const site = 'https://caiquemiranda.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
