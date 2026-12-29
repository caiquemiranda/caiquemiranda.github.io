---
titulo: Python Backend
tipo: Estudo com 20 projetos
resumo: Vinte projetos em ordem de dificuldade, do servidor HTTP sem framework a APIs com Django REST Framework.
problema: Entender o que cada framework resolve, começando sem nenhum.
solucao: Uma trilha de projetos independentes, que passa por Python puro, Flask, FastAPI e Django. Nove deles têm interface em React.
tecnologias: [Python, Flask, FastAPI, Django, React, SQLAlchemy]
situacao: publicado
ordem: 8
codigo: https://github.com/caiquemiranda/python-backend
---

## Decisões técnicas

- **Começar sem framework.** Os dois primeiros projetos usam só a biblioteca padrão, para mostrar o que os frameworks fazem por baixo.
- **Um projeto por pasta.** Cada um tem suas dependências e pode ser lido sozinho.
- **Login de formas diferentes.** Sessão no Flask e JWT no FastAPI e no Django, para comparar as abordagens.

## Resultados

- A cada PR, o GitHub instala, inicia e consulta os 20 projetos.
- Cinco deles também têm testes de comportamento, como impedir que uma pessoa abra a nota privada de outra.

## Limites

As configurações são de desenvolvimento e não servem para produção. A interface do projeto 20 está incompleta, mas a API funciona. As interfaces em React não têm testes automáticos.
