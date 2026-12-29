---
titulo: Machine Learning em APIs
tipo: Estudo com 15 aplicações
resumo: Quinze aplicações que colocam modelos de machine learning atrás de APIs, de uma rota em Flask a um sistema com login.
problema: Um modelo treinado só tem uso quando outros sistemas conseguem consultá-lo.
solucao: Uma sequência de aplicações em que cada uma acrescenta uma parte da engenharia, como validação, testes, filas, monitoramento, interface e controle de acesso.
tecnologias: [Python, FastAPI, scikit-learn, React, PostgreSQL, Docker]
situacao: publicado
ordem: 4
codigo: https://github.com/caiquemiranda/machine-learning-backend
imagem:
  arquivo: ../machine-learning-backend.png
  descricao: Painel do App 15 com dados fictícios, com total de previsões, registros de atividade e previsões recentes
---

## Decisões técnicas

- **O mesmo problema nas dez primeiras aplicações.** Todas preveem o preço de imóveis, então a comparação fica na engenharia em volta do modelo.
- **Treino fora da requisição.** A partir do App 9, Celery e Redis treinam e preveem em segundo plano.
- **Acesso por usuário.** No App 15, cada pessoa vê o próprio histórico, e as rotas de administração exigem um perfil específico. As senhas são guardadas com bcrypt.
- **Testes sem infraestrutura.** Os testes de API usam SQLite, por isso rodam sem Docker nem PostgreSQL.

## Resultados

- Cinco aplicações completas, com interface em React, banco PostgreSQL e Docker Compose.
- Testes de API em seis aplicações, executados no GitHub a cada PR.

## Limites

São projetos de estudo. O App 13, que estima risco de saúde, é um exercício de programação e não deve apoiar decisões médicas.
