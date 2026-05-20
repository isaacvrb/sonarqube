# SonarQube - TypeScript

Projeto de estudo de análise estática de código com SonarQube usando TypeScript.

## Pré-requisitos

- Node.js
- [sonar-scanner](https://www.npmjs.com/package/sonar-scanner) instalado globalmente
- SonarQube rodando em `http://localhost:9000`

## Instalação

```bash
npm install
```

## Testes

Executa os testes e gera o relatório de cobertura em `coverage/lcov.info`:

```bash
npm test
```

## Análise com SonarQube

1. Rode os testes para gerar a cobertura:

```bash
npm test
```

2. Execute o scanner:

```bash
sonar-scanner
```

As configurações do projeto estão em `sonar-project.properties`.

## Estrutura

```
src/
  math.ts           # Funções matemáticas
  math.test.ts      # Testes unitários
sonar-project.properties  # Configuração do SonarQube
tsconfig.json             # Configuração do TypeScript
```
