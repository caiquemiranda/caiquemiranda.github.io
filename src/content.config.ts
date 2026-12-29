import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ pattern: '{pt,en}/*.md', base: './src/content/projetos' }),
  schema: ({ image }) =>
    z
      .object({
        titulo: z.string(),
        tipo: z.string(),
        resumo: z.string().max(180),
        problema: z.string(),
        solucao: z.string(),
        tecnologias: z.array(z.string()).default([]),
        situacao: z.enum(['publicado', 'em-preparacao', 'planejado']),
        // Projetos industriais abrem a página inicial.
        area: z.enum(['industrial', 'software']).default('software'),
        // Ilustração pronta do cartão industrial (src/components/CartaoSistema.astro).
        visual: z.enum(['localizador', 'falhas', 'ordens']).optional(),
        ordem: z.number().int().positive(),
        codigo: z.url().optional(),
        demo: z.url().optional(),
        imagem: z.object({ arquivo: image(), descricao: z.string().min(10) }).optional(),
      })
      .strict()
      .refine((p) => p.situacao !== 'publicado' || p.tecnologias.length > 0, {
        message: 'Um projeto publicado precisa da lista "tecnologias".',
        path: ['tecnologias'],
      })
      .refine((p) => p.situacao !== 'publicado' || p.codigo, {
        message: 'Um projeto publicado precisa do link em "codigo".',
        path: ['codigo'],
      }),
});

export const collections = { projetos };
