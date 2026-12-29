---
titulo: Python Algo Trading
tipo: Estudo de dados
resumo: Coleta de cotações, backtests e modelos de previsão para verificar se estratégias simples têm vantagem no câmbio.
problema: Verificar com dados se estratégias simples e modelos de previsão têm vantagem no câmbio.
solucao: Scripts que coletam cotações, simulam a estratégia no passado e medem os modelos em dados que eles não viram no treino.
tecnologias: [Python, pandas, MetaTrader 5, Prophet, pytest]
situacao: publicado
ordem: 7
codigo: https://github.com/caiquemiranda/python-algo-trading
imagem:
  arquivo: ../python-algo-trading.png
  descricao: Capital acumulado no EUR/USD. A estratégia termina com ganho de 5,9%, e o par parado, com perda de 13,2%, sem custos de operação
---

## Decisões técnicas

- **Trava de conta demo.** Os scripts que enviam ordens conferem a conta no início e antes de cada ordem, e param se ela for real.
- **Mercado simulado nos testes.** Os testes usam um MetaTrader 5 falso, sem internet e sem enviar ordens.
- **Treino e teste separados.** Os modelos são avaliados em um período que não participou do treino.

## Resultados

A estratégia de cruzamento de médias rendeu 5,9% de março de 2018 a dezembro de 2026 e chegou a cair 27,4% no caminho. O cálculo não inclui spread, comissão nem swap, que reduziriam o ganho.

Os modelos de previsão **não encontraram vantagem** no EUR/USD:

| Modelo                          | Treino |  Teste |
| ------------------------------- | -----: | -----: |
| Regressão linear (R²)           |  0,021 | -0,009 |
| Rede neural (acerto da direção) |  54,5% |  48,6% |

Um R² negativo é pior do que prever sempre a média, e acertar cerca de metade dos dias equivale a um cara ou coroa.

## Limites

Projeto educacional, que não é recomendação de investimento.
