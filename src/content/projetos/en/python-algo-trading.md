---
titulo: Python Algo Trading
tipo: Data study
resumo: Price collection, backtests and forecasting models to check whether simple strategies have an edge in currency trading.
problema: Checking with data whether simple strategies and forecasting models have an edge in currency trading.
solucao: Scripts that collect prices, simulate the strategy on past data and measure the models on data they did not see in training.
tecnologias: [Python, pandas, MetaTrader 5, Prophet, pytest]
situacao: publicado
ordem: 7
codigo: https://github.com/caiquemiranda/python-algo-trading
imagem:
  arquivo: ../python-algo-trading.png
  descricao: Accumulated capital on EUR/USD. The strategy ends with a 5.9% gain and holding the pair ends with a 13.2% loss, without trading costs
---

## Technical decisions

- **Demo account lock.** Scripts that send orders check the account at the start and before each order, and stop if it is a real one.
- **Simulated market in tests.** The tests use a fake MetaTrader 5, with no internet access and no orders sent.
- **Separate training and test data.** Models are evaluated on a period that was not part of the training.

## Results

The moving average crossover strategy returned 5.9% from March 2018 to December 2026 and fell as much as 27.4% along the way. The calculation excludes spread, commission and swap, which would reduce the gain.

The forecasting models **found no edge** on EUR/USD:

| Model                              | Training |   Test |
| ---------------------------------- | -------: | -----: |
| Linear regression (R²)             |    0.021 | -0.009 |
| Neural network (correct direction) |    54.5% |  48.6% |

A negative R² is worse than always predicting the average, and being right on about half of the days is no better than a coin toss.

## Limits

An educational project, not investment advice.
