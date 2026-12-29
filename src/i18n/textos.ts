export const idiomas = ['pt', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

const pt = {
  lang: 'pt-BR',
  outroIdioma: 'English',
  pularConteudo: 'Ir para o conteúdo',
  navegacao: 'Principal',
  inicio: 'Início',
  projetos: 'Projetos',
  sobre: 'Sobre',
  contato: 'Contato',
  foco: 'Software Engineer de sistemas industriais, IA e dados',
  chamada: 'Software para o técnico localizar, analisar e resolver',
  verProjetos: 'Ver projetos',
  verTodos: 'Ver todos os projetos',
  introProjetos: 'O problema, a solução e as decisões técnicas de cada projeto.',
  problema: 'Problema',
  solucao: 'Solução',
  tecnologias: 'Tecnologias',
  codigo: 'Código',
  demo: 'Demo',
  situacao: { publicado: 'Publicado', 'em-preparacao': 'Em preparação', planejado: 'Planejado' },
  sobreEmBreve: 'Esta página está em preparação.',
  naoEncontrada: 'Página não encontrada',
  naoEncontradaTexto: 'O endereço pode ter mudado.',
  voltarInicio: 'Voltar ao início',
};

export type Textos = typeof pt;

const en: Textos = {
  lang: 'en',
  outroIdioma: 'Português',
  pularConteudo: 'Skip to content',
  navegacao: 'Main',
  inicio: 'Home',
  projetos: 'Projects',
  sobre: 'About',
  contato: 'Contact',
  foco: 'Software Engineer for industrial systems, AI and data',
  chamada: 'Software that helps technicians locate, analyze and resolve',
  verProjetos: 'View projects',
  verTodos: 'View all projects',
  introProjetos: 'The problem, the solution and the technical decisions behind each project.',
  problema: 'Problem',
  solucao: 'Solution',
  tecnologias: 'Technologies',
  codigo: 'Code',
  demo: 'Demo',
  situacao: { publicado: 'Published', 'em-preparacao': 'In preparation', planejado: 'Planned' },
  sobreEmBreve: 'This page is in preparation.',
  naoEncontrada: 'Page not found',
  naoEncontradaTexto: 'The address may have changed.',
  voltarInicio: 'Back to home',
};

export const textos: Record<Idioma, Textos> = { pt, en };
