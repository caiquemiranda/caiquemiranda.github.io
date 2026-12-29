---
titulo: Go Backend
tipo: Study with 15 projects
resumo: Fifteen Go projects, from an HTTP server with the standard library to an API with hexagonal architecture.
problema: Building Go APIs with a structure that makes change easier.
solucao: A path that starts with the standard library and adds layers, databases, authentication, tests and hexagonal architecture.
tecnologias: [Go, GORM, SQLite, JWT, Docker]
situacao: publicado
ordem: 9
codigo: https://github.com/caiquemiranda/go-backend
---

## Technical decisions

- **Standard library first.** The first six projects cover routes, JSON, validation and concurrency without external dependencies.
- **SQL and ORM side by side.** Two projects use SQLite, one with `database/sql` and the other with GORM, for comparison.
- **Isolated rules.** In project 15, the business rules know nothing about HTTP or databases. Users are kept in memory, behind an interface that allows the database to be replaced.

## Results

- For every PR, GitHub builds and tests all 15 projects and checks that they start in Docker.
- Any project starts with one command, without installing Go.

## Limits

These are study projects. In project 15, sign-up, login and profile work, but the post and comment routes are not connected yet.
