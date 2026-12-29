import type { Idioma } from './textos';

/** Endereço de cada página nos dois idiomas. */
export const rotas = {
  inicio: { pt: '/', en: '/en/' },
  projetos: { pt: '/projetos/', en: '/en/projects/' },
  sobre: { pt: '/sobre/', en: '/en/about/' },
} as const;

export type Enderecos = Record<Idioma, string>;

export const rotaProjeto = (slug: string): Enderecos => ({
  pt: `${rotas.projetos.pt}${slug}/`,
  en: `${rotas.projetos.en}${slug}/`,
});
