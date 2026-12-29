---
titulo: Go Backend
tipo: Estudo com 15 projetos
resumo: Quinze projetos em Go, de um servidor HTTP com a biblioteca padrão a uma API com arquitetura hexagonal.
problema: Construir APIs em Go com uma organização que facilite mudanças.
solucao: Uma trilha que começa com a biblioteca padrão e acrescenta camadas, banco de dados, autenticação, testes e arquitetura hexagonal.
tecnologias: [Go, GORM, SQLite, JWT, Docker]
situacao: publicado
ordem: 9
codigo: https://github.com/caiquemiranda/go-backend
---

## Decisões técnicas

- **Biblioteca padrão primeiro.** Os seis primeiros projetos tratam rotas, JSON, validação e concorrência sem dependências externas.
- **SQL e ORM lado a lado.** Dois projetos usam SQLite, um com `database/sql` e outro com GORM, para comparar.
- **Regras isoladas.** No projeto 15, as regras de negócio não conhecem HTTP nem banco. Os usuários ficam em memória, atrás de uma interface que permite trocar o banco.

## Resultados

- A cada PR, o GitHub compila e testa os 15 projetos e confere se todos sobem no Docker.
- Qualquer projeto inicia com um comando, sem instalar o Go.

## Limites

São projetos de estudo. No projeto 15, cadastro, login e perfil funcionam, mas as rotas de posts e comentários ainda não foram ligadas.
