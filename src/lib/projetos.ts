import { getCollection, type CollectionEntry } from 'astro:content';
import { idiomas, type Idioma } from '@/i18n/textos';

export type Projeto = CollectionEntry<'projetos'> & { slug: string };

/** Projetos de um idioma, em ordem. Interrompe o build se faltar uma tradução. */
export async function listarProjetos(idioma: Idioma): Promise<Projeto[]> {
  const todos = await getCollection('projetos');
  const ids = new Set(todos.map((p) => p.id));

  for (const { id } of todos) {
    const slug = id.slice(3);
    for (const outro of idiomas) {
      if (!ids.has(`${outro}/${slug}`)) {
        throw new Error(`Falta a tradução: src/content/projetos/${outro}/${slug}.md`);
      }
    }
  }

  return todos
    .filter((p) => p.id.startsWith(`${idioma}/`))
    .map((p) => ({ ...p, slug: p.id.slice(3) }))
    .sort((a, b) => a.data.ordem - b.data.ordem);
}
