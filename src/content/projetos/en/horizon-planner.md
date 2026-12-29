---
titulo: Horizon
tipo: Web application
resumo: A timeline project planner with continuous zoom from years to days and schedules with dependencies.
problema: Seeing years of planning and this week's tasks without switching tools.
solucao: A single timeline with continuous zoom. Each project opens a schedule with tasks, dependencies and a finish forecast.
tecnologias: [TypeScript, React, Zustand, Zod, Vite, Vitest, Playwright]
situacao: publicado
ordem: 2
codigo: https://github.com/caiquemiranda/horizon-planner
demo: https://caiquemiranda.github.io/horizon-planner/
imagem:
  arquivo: ../horizon-planner.png
  descricao: Schedule of a sample project in Horizon, with the task table next to the Gantt chart
---

## Technical decisions

- **HTML elements instead of canvas.** Canvas would handle more items, but focus, keyboard support and tooltips would have to be rebuilt. With HTML, the timeline stays accessible.
- **Dates as day numbers.** Calculations use days since 1970 in UTC, which avoids time zone and daylight saving errors.
- **In-house scheduling engine.** The four dependency types, the working-day calendar and date propagation are pure TypeScript functions, testable without a browser.
- **Isolated storage.** Data lives in the browser behind an interface that can be replaced by an API without changing the screens.

## Results

Drawing only the visible rows made a schedule with 1,000 tasks responsive:

| Measure              |   Before |    After |
| -------------------- | -------: | -------: |
| Open the schedule    | 2,735 ms | 1,445 ms |
| Edit and recalculate | 1,536 ms |   165 ms |
| Elements on the page |   45,079 |    1,923 |

Measured on a laptop with an Intel Core i5-1035G1. The method is in the [performance document](https://github.com/caiquemiranda/horizon-planner/blob/develop/docs/performance.md). The "before" run used headless Chrome, and the "after" run used a visible window.

## Limits

Data is saved only in the browser. There is no server and no sync between devices.
