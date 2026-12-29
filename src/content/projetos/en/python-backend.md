---
titulo: Python Backend
tipo: Study with 20 projects
resumo: Twenty projects in order of difficulty, from an HTTP server without a framework to APIs with Django REST Framework.
problema: Understanding what each framework solves, starting with none.
solucao: A path of independent projects through plain Python, Flask, FastAPI and Django. Nine of them have a React interface.
tecnologias: [Python, Flask, FastAPI, Django, React, SQLAlchemy]
situacao: publicado
ordem: 8
codigo: https://github.com/caiquemiranda/python-backend
---

## Technical decisions

- **Starting without a framework.** The first two projects use only the standard library, to show what frameworks do underneath.
- **One project per folder.** Each has its own dependencies and can be read on its own.
- **Different ways to log in.** Sessions in Flask and JWT in FastAPI and Django, to compare the approaches.

## Results

- For every PR, GitHub installs, starts and queries all 20 projects.
- Five of them also have behavior tests, such as preventing one person from opening another's private note.

## Limits

The settings are for development and are not suitable for production. The interface of project 20 is incomplete, but its API works. The React interfaces have no automated tests.
