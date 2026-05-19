# Projeto To-Do List

## Objetivo da aplicação

Este projeto tem como objetivo desenvolver uma aplicação web de lista de tarefas para organizar atividades do dia a dia de forma simples, prática e evolutiva.

## Resumo da Etapa 1

A Etapa 1 entregou a primeira versão funcional da aplicação com:

- cadastro de tarefas
- listagem dinâmica
- marcação de tarefas como concluídas

Também foi criada a base visual da interface e a estrutura inicial do projeto em `HTML`, `CSS` e `JavaScript`.

## Resumo da Etapa 2

A Etapa 2 expandiu a aplicação com funcionalidades de gerenciamento mais completo:

- definição de prioridade
- persistência local com `localStorage`
- exclusão de tarefas
- edição de texto e prioridade
- filtros por status

Ao final da etapa, a aplicação passou a permitir um fluxo completo de uso local sem depender de servidor ou banco de dados.

## Como o projeto aplica Spec Driven Development

O desenvolvimento foi guiado por especificações antes da implementação.

Cada etapa foi planejada, documentada e depois implementada com base em:

- proposta da funcionalidade
- decisões técnicas
- tarefas planejadas e concluídas
- histórico de alterações

Essa organização permitiu rastrear requisitos, alinhar implementação com escopo e revisar aderência entre especificação e código.

## Uso de IA no desenvolvimento

O projeto contou com apoio de IA para:

- leitura e interpretação da especificação
- planejamento incremental das etapas
- sugestão e implementação de código
- estruturação da documentação
- criação de testes unitários e E2E
- revisões de alinhamento com os requisitos

As decisões foram sempre validadas dentro do proprio projeto, mantendo coerência com a proposta definida nas especificações.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Vitest
- Cypress

## Estrutura de pastas do projeto

```txt
Projeto_To_Do_SDD/
├── README.md
├── package.json
├── package-lock.json
├── cypress.config.js
├── Orientacoes.md
├── cypress/
│   └── e2e/
│       └── todo.cy.js
├── scripts/
│   ├── run-cypress.mjs
│   └── serve.mjs
├── specs/
│   ├── README.md
│   ├── etapa-1/
│   │   ├── proposal.md
│   │   ├── design.md
│   │   ├── tasks.md
│   │   └── changes.md
│   └── etapa-2/
│       ├── proposal.md
│       ├── design.md
│       ├── tasks.md
│       └── changes.md
├── src/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── task-utils.js
└── tests/
    └── unit/
        └── task-utils.test.js
```

## Como instalar as dependências

No terminal, execute:

```bash
npm install
```

## Como executar a aplicação

O projeto usa um servidor estático simples para servir os arquivos da pasta `src/`.

Execute:

```bash
npm run serve:test
```

Depois, abra no navegador:

```txt
http://127.0.0.1:4173/src/index.html
```

## Como rodar os testes unitários

```bash
npm run test:unit
```

## Como rodar os testes E2E

```bash
npm run test:e2e
```

Para abrir a interface do Cypress:

```bash
npm run cypress:open
```

## Onde estão as especificações da versão 1 e versão 2

- versão 1 / Etapa 1: [proposal.md](specs/etapa-1/proposal.md), [design.md](specs/etapa-1/design.md), [tasks.md](specs/etapa-1/tasks.md), [changes.md](specs/etapa-1/changes.md)
- versão 2 / Etapa 2: [proposal.md](specs/etapa-2/proposal.md), [design.md](specs/etapa-2/design.md), [tasks.md](specs/etapa-2/tasks.md), [changes.md](specs/etapa-2/changes.md)

## Onde estão os testes unitários e E2E

- Testes unitários: [tests/unit/task-utils.test.js](tests/unit/task-utils.test.js)
- Testes E2E: [cypress/e2e/todo.cy.js](cypress/e2e/todo.cy.js)

## Reflexão

A evolução da especificação impactou bastante o desenvolvimento do projeto, porque na primeira etapa a aplicação era mais simples e tinha apenas as funções principais: cadastrar, listar e concluir tarefas. Isso ajudou a criar uma base inicial sem deixar o projeto muito complexo logo no começo.

Na segunda etapa, a especificação ficou mais detalhada, com novas regras, critérios de aceite e cenários de uso. Com isso, ficou mais fácil entender o que precisava ser feito antes de implementar, como editar tarefas, excluir, definir prioridade, filtrar por status, validar campos obrigatórios e salvar os dados localmente. Essa organização evitou que as funcionalidades fossem criadas de qualquer forma e ajudou a manter o projeto mais alinhado com os requisitos.

O uso da IA também foi importante, principalmente para ajudar a organizar as etapas, refinar a documentação, gerar partes do código, criar testes e revisar se a implementação estava de acordo com a especificação. Percebi que, quando a especificação era mais clara, as respostas da IA também ficavam melhores e mais próximas do que o projeto realmente precisava. Isso mostrou na prática como o Spec Driven Development ajuda a melhorar tanto o desenvolvimento quanto o uso da IA no processo.