---
titulo: AV3 Compiler
tipo: Group project
resumo: A compiler for a C-like language. It reports errors with line and column and generates an equivalent Java program.
problema: Turning programs written in a custom language into something a computer can run.
solucao: A compiler in stages that checks the syntax and the meaning of the program before generating Java code.
tecnologias: [Java 21, ANTLR 4, Maven, JUnit 5]
situacao: publicado
ordem: 6
codigo: https://github.com/caiquemiranda/av3-java-compiler
---

Coursework for a Theory of Computation class, made by five people. Their names are in the [repository](https://github.com/caiquemiranda/av3-java-compiler#grupo).

## Example

This program has three errors:

```c
int x;
y = 20;
int x;
bool b = 3;
```

The compiler reports all of them at once: the variable `y` was not declared, `x` was declared twice and `b` received a value of the wrong type.

## Technical decisions

- **Separate stages.** Lexical and syntax analysis with ANTLR, semantic analysis and code generation. The compiler stops at the first stage with errors.
- **Java as output.** The generated program runs on any system with Java, without dealing with machine code.
- **Tests that run the result.** They compile AV3 programs, run the generated Java and compare the output with what is expected.

## Results

- An executable version published for download.
- Automated tests on Windows, Linux and macOS.

## Limits

The language has no functions, arrays or text variables.
