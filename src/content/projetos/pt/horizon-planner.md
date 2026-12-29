---
titulo: Horizon
tipo: Aplicação web
resumo: Planejador de projetos em linha do tempo, com zoom contínuo de anos até dias e cronograma com dependências.
problema: Enxergar anos de planejamento e as tarefas da semana sem trocar de ferramenta.
solucao: Uma linha do tempo única com zoom contínuo. Cada projeto abre um cronograma com tarefas, dependências e previsão de término.
tecnologias: [TypeScript, React, Zustand, Zod, Vite, Vitest, Playwright]
situacao: publicado
ordem: 2
codigo: https://github.com/caiquemiranda/horizon-planner
demo: https://caiquemiranda.github.io/horizon-planner/
imagem:
  arquivo: ../horizon-planner.png
  descricao: Cronograma de um projeto de exemplo no Horizon, com a tabela de tarefas ao lado do gráfico de Gantt
---

## Decisões técnicas

- **Elementos HTML em vez de canvas.** O canvas suportaria mais itens, mas exigiria refazer foco, teclado e dicas de tela. Com HTML, a linha do tempo continua acessível.
- **Datas como números de dias.** Os cálculos usam dias desde 1970 em UTC, o que evita erros de fuso horário e horário de verão.
- **Motor de cronograma próprio.** Os quatro tipos de dependência, o calendário de dias úteis e a propagação de datas são funções TypeScript puras, testáveis sem navegador.
- **Armazenamento isolado.** Os dados ficam no navegador, atrás de uma interface que permite trocar por uma API sem mudar as telas.

## Resultados

Ao desenhar só as linhas visíveis, o cronograma com 1.000 tarefas passou a responder bem:

| Medida              |    Antes |   Depois |
| ------------------- | -------: | -------: |
| Abrir o cronograma  | 2.735 ms | 1.445 ms |
| Editar e recalcular | 1.536 ms |   165 ms |
| Elementos na página |   45.079 |    1.923 |

As medições foram feitas em um notebook com Intel Core i5-1035G1. O método está na [documentação de desempenho](https://github.com/caiquemiranda/horizon-planner/blob/develop/docs/performance.md). A medição de antes usou o Chrome sem janela, e a de depois, com janela.

## Limites

Os dados ficam salvos apenas no navegador. Não há servidor nem sincronização entre dispositivos.
