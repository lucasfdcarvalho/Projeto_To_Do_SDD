# Etapa 1 - Design

## Visao geral

A Etapa 1 foi implementada como uma aplicacao web estatica, com separacao simples entre estrutura, apresentacao e comportamento:

- `src/index.html`: estrutura da interface
- `src/style.css`: identidade visual e estados de interface
- `src/script.js`: estado em memoria, eventos e renderizacao

## Decisoes tecnicas

### 1. Estrutura minima em HTML, CSS e JavaScript

A especificacao inicial indicava uso de tecnologias basicas da web. Por isso, a implementacao evitou frameworks e bibliotecas externas, favorecendo simplicidade e aderencia ao escopo.

### 2. Estado em memoria com array de objetos

As tarefas sao mantidas em um array `tasks` dentro de `appState`.

Modelo adotado:

```js
{
  id: "identificador-unico",
  text: "Texto da tarefa",
  completed: false
}
```

Essa decisao prepara a base para futuras evolucoes como filtros, persistencia local, edicao e exclusao.

### 3. Identificador unico interno

Cada tarefa recebe um `id` unico gerado em JavaScript. O identificador e usado internamente para localizar e atualizar tarefas, mas nao e exibido na interface, em alinhamento com a especificacao.

### 4. Renderizacao dinamica da lista

A lista de tarefas e reconstruida a partir do estado interno sempre que ha alteracao. Isso reduz inconsistencias entre interface e dados e simplifica o fluxo da Etapa 1.

### 5. Controle de conclusao por item

Cada tarefa renderizada recebe um botao de status. Esse controle altera o valor `completed` e reaplica os estilos visuais correspondentes.

### 6. Preparacao para evolucao

A estrutura visual e a modelagem foram mantidas simples, mas prontas para extensao. Alguns exemplos:

- contador de tarefas separado da renderizacao principal
- area de feedback para validacao do formulario
- estrutura de item de lista reutilizavel
- campo `completed` existente desde a criacao da tarefa

## Decisoes de interface

- interface centralizada e responsiva
- formulario simples com campo e botao
- contador visivel de tarefas cadastradas
- estado vazio da lista quando nao existem tarefas
- tarefa concluida com diferenciacao visual discreta e imediata

## Acessibilidade e usabilidade

- uso de elementos semanticos como `main`, `section`, `header`, `form` e `ul`
- mensagens de feedback com `aria-live`
- controle de status com `button` e `aria-pressed`
- foco devolvido ao campo apos adicionar tarefa

## Limitacoes conhecidas

- dados ainda nao persistem apos recarregar a pagina
- nao ha suite automatizada de testes implementada
- contador representa quantidade total de tarefas, nao separa concluidas e pendentes
