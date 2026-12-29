---
titulo: Machine Learning behind APIs
tipo: Study with 15 applications
resumo: Fifteen applications that put machine learning models behind APIs, from a single Flask route to a system with login.
problema: A trained model is only useful when other systems can query it.
solucao: A sequence of applications in which each one adds a piece of engineering, such as validation, tests, queues, monitoring, interface and access control.
tecnologias: [Python, FastAPI, scikit-learn, React, PostgreSQL, Docker]
situacao: publicado
ordem: 4
codigo: https://github.com/caiquemiranda/machine-learning-backend
imagem:
  arquivo: ../machine-learning-backend.png
  descricao: App 15 dashboard with fictional data, showing total predictions, activity logs and recent predictions
---

## Technical decisions

- **The same problem in the first ten applications.** They all predict property prices, so the comparison is about the engineering around the model.
- **Training outside the request.** From App 9 on, Celery and Redis train and predict in the background.
- **Access per user.** In App 15, each person sees their own history, and admin routes require a specific role. Passwords are stored with bcrypt.
- **Tests without infrastructure.** The API tests use SQLite, so they run without Docker or PostgreSQL.

## Results

- Five complete applications with a React interface, a PostgreSQL database and Docker Compose.
- API tests in six applications, run on GitHub for every PR.

## Limits

These are study projects. App 13, which estimates health risk, is a programming exercise and must not support medical decisions.
