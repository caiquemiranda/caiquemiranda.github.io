---
titulo: Compilador AV3
tipo: Trabalho em grupo
resumo: Compilador de uma linguagem parecida com C. Aponta erros com linha e coluna e gera um programa Java equivalente.
problema: Transformar programas escritos em uma linguagem própria em algo que o computador executa.
solucao: Um compilador em etapas, que confere a escrita e o significado do programa antes de gerar o código Java.
tecnologias: [Java 21, ANTLR 4, Maven, JUnit 5]
situacao: publicado
ordem: 6
codigo: https://github.com/caiquemiranda/av3-java-compiler
---

Trabalho da disciplina de Teoria da Computação, feito por cinco pessoas. Os nomes estão no [repositório](https://github.com/caiquemiranda/av3-java-compiler#grupo).

## Exemplo

Este programa tem três erros:

```c
int x;
y = 20;
int x;
bool b = 3;
```

O compilador aponta todos de uma vez: a variável `y` não foi declarada, `x` foi declarada duas vezes e `b` recebeu um valor do tipo errado.

## Decisões técnicas

- **Etapas separadas.** Análise léxica e sintática com ANTLR, análise semântica e geração de código. O compilador para na primeira etapa com erros.
- **Java como saída.** O programa gerado roda em qualquer sistema com Java, sem lidar com código de máquina.
- **Testes que executam o resultado.** Eles compilam programas AV3, rodam o Java gerado e comparam o que foi impresso com o esperado.

## Resultados

- Versão executável publicada para download.
- Testes automáticos no Windows, no Linux e no macOS.

## Limites

A linguagem não tem funções, vetores nem variáveis de texto.
