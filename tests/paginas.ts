import { existsSync, readdirSync } from 'node:fs';

if (!existsSync('dist')) throw new Error('Rode "npm run build" antes dos testes.');

/** Todas as páginas geradas no build, para que páginas novas sejam testadas sozinhas. */
export const paginas = readdirSync('dist', { recursive: true, encoding: 'utf8' })
  .map((arquivo) => '/' + arquivo.replaceAll('\\', '/'))
  .filter((arquivo) => arquivo.endsWith('.html'))
  .map((arquivo) => arquivo.replace(/index\.html$/, ''))
  .sort();
