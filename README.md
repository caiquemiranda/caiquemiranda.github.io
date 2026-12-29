# caiquemiranda.github.io

[![Verificações](https://github.com/caiquemiranda/caiquemiranda.github.io/actions/workflows/verificacoes.yml/badge.svg)](https://github.com/caiquemiranda/caiquemiranda.github.io/actions/workflows/verificacoes.yml)

Código do meu portfólio, em português e inglês: **[caiquemiranda.github.io](https://caiquemiranda.github.io/)**

Feito com [Astro](https://astro.build/) e TypeScript. A planta da página inicial é SVG gerado no build, sem biblioteca 3D.

## Como rodar

Você precisa do Node.js 22.23.4 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em http://localhost:4321.

## Adicionar um projeto

1. Copie [`modelos/projeto.md`](modelos/projeto.md) para `src/content/projetos/pt/nome-do-projeto.md`.
2. Preencha os campos e o texto.
3. Crie a versão em inglês em `src/content/projetos/en/`, com o **mesmo nome de arquivo**.
4. Se houver imagem, salve em `src/content/projetos/` e descreva o que ela mostra.

A lista e a página de detalhes são criadas sozinhas. O build para e mostra o motivo se faltar um campo obrigatório, a tradução ou o link do código de um projeto publicado.

## Verificações

| Comando                | O que confere                                                                 |
| ---------------------- | ----------------------------------------------------------------------------- |
| `npm run format:check` | Formatação                                                                    |
| `npm run lint`         | Erros comuns e padrão do código, com ESLint                                   |
| `npm run check`        | Tipos e campos dos projetos                                                   |
| `npm run build`        | Geração do site em `dist/`                                                    |
| `npm test`             | Links, idiomas, acessibilidade e largura no celular, nos temas claro e escuro |
| `npm run lighthouse`   | Nota mínima de 95 em desempenho, acessibilidade, boas práticas e SEO          |

Os dois últimos usam o resultado do build e um navegador. Instale com `npx playwright install chromium` ou use um já instalado. Exemplo com o Edge, no PowerShell:

```powershell
$env:PW_CHANNEL = 'msedge'
$env:CHROME_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
```

O GitHub Actions roda tudo a cada PR. O CodeQL procura falhas de segurança no código, e o Dependabot propõe atualizações das dependências.

## Publicação

Cada merge na `main` passa pelas verificações e vai para o GitHub Pages. Se uma verificação falhar, o site no ar não muda.

## Usar um domínio próprio

1. Troque o endereço em `site`, no [`astro.config.mjs`](astro.config.mjs).
2. Informe o domínio em _Settings > Pages_, no GitHub, e configure o DNS.

As demos publicadas em `caiquemiranda.github.io/...`, como a do Horizon, também passam a abrir no domínio novo.

## Pastas

| Pasta                  | Conteúdo                                       |
| ---------------------- | ---------------------------------------------- |
| `src/content/projetos` | Projetos em Markdown                           |
| `src/i18n`             | Textos da interface e endereços em cada idioma |
| `src/telas`            | Páginas, escritas uma vez para os dois idiomas |
| `src/pages`            | Rotas                                          |
| `tests` e `scripts`    | Verificações                                   |
