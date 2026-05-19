# Etapa 2 - Design

## Objetivo

Definir as decisoes tecnicas para evoluir a base da Etapa 1 sem romper a simplicidade do projeto.

## Base herdada da Etapa 1

A Etapa 1 ja possui:

- estrutura em `src/index.html`
- estilos em `src/style.css`
- estado em memoria e renderizacao em `src/script.js`
- modelo inicial de tarefa com `id`, `text` e `completed`

A Etapa 2 deve ser implementada como extensao incremental dessa base.

## Modelo de dados atualizado

O modelo de tarefa deve evoluir para algo equivalente a:

```js
{
  id: "identificador-unico",
  text: "Texto da tarefa",
  completed: false,
  priority: "media"
}
```

## Decisoes tecnicas

### 1. Persistencia do estado em `localStorage`

A aplicacao deve manter `appState.tasks` como fonte principal de dados em memoria, mas sincronizar esse estado com `localStorage`.

#### Estrategia

- definir uma chave unica de armazenamento, por exemplo `todo-list:tasks`
- carregar dados do `localStorage` na inicializacao da aplicacao
- validar o formato minimo dos dados carregados
- salvar novamente no `localStorage` sempre que o array de tarefas for alterado

#### Motivacao

Essa abordagem preserva a arquitetura simples da Etapa 1 e adiciona persistencia sem introduzir dependencias externas.

### 2. Renderizacao derivada do estado

A renderizacao deve continuar centralizada e derivada do estado interno, evitando atualizacoes manuais espalhadas.

#### Impactos

- a lista principal deve considerar filtros de status
- cada item deve ganhar controles adicionais de editar e excluir
- a exibicao da prioridade deve fazer parte do item de tarefa

### 3. Separacao entre dados completos e visualizacao filtrada

O estado principal deve guardar todas as tarefas. O filtro deve atuar apenas na renderizacao.

Sugestao de estado adicional:

```js
const appState = {
  tasks: [],
  currentFilter: "all"
};
```

Filtros previstos:

- `all`
- `pending`
- `completed`

### 4. Edicao com fluxo controlado

A edicao deve reutilizar a mesma abordagem orientada a estado, sem criar duplicidade desnecessaria de logica.

#### Abordagem sugerida

- usar um modo de edicao por item ou um formulario temporario embutido na tarefa
- validar o texto antes de confirmar a alteracao
- atualizar o objeto correspondente no array
- rerenderizar e persistir o estado atualizado

### 5. Exclusao por identificador

A remocao deve localizar a tarefa pelo `id`, remover o item do array e rerenderizar a interface.

### 6. Prioridade como campo controlado

A prioridade deve ser tratada como valor discreto e previsivel.

Valores suportados inicialmente:

- `baixa`
- `media`
- `alta`

#### Implicacoes na interface

- no cadastro, incluir controle de selecao de prioridade
- na listagem, exibir a prioridade de forma compacta
- no CSS, usar classes ou atributos para diferenciacao visual leve

### 7. Validacao centralizada

As validacoes de cadastro e edicao devem compartilhar criterios similares sempre que possivel.

#### Validacoes minimas

- texto nao vazio no cadastro
- texto nao vazio na edicao
- prioridade valida
- protecao contra dados persistidos com formato inesperado

### 8. Tratamento defensivo do `localStorage`

O carregamento de dados deve considerar:

- ausencia de chave salva
- JSON invalido
- estrutura inesperada

Nesses casos, a aplicacao deve recuperar um estado seguro em vez de quebrar.

## Organizacao da interface

## Cadastro

O formulario principal deve evoluir para incluir:

- campo de texto da tarefa
- seletor de prioridade
- botao de adicionar
- area de feedback

## Listagem

Cada item da lista deve conter:

- indicador visual de status
- texto da tarefa
- indicacao de prioridade
- controle de editar
- controle de excluir

## Filtros

Deve existir uma pequena area de filtros acima da lista ou junto ao cabecalho da listagem, com opcoes para:

- todas
- pendentes
- concluidas

## Impactos esperados no codigo existente

### `src/index.html`

Deve receber:

- controle de prioridade no formulario
- controles de filtro por status
- espaco estrutural para botoes de acao por tarefa, se necessario

### `src/style.css`

Deve receber:

- estilos para prioridade
- estilos para botoes de editar e excluir
- estilos para filtros ativos
- ajustes de layout da tarefa com mais informacoes e acoes
- manutencao da responsividade

### `src/script.js`

Deve receber:

- atualizacao do modelo de dados
- funcoes de persistencia com `localStorage`
- funcoes de edicao e exclusao
- suporte a prioridade no cadastro e renderizacao
- controle de filtro por status
- validacoes adicionais

## Estrategia de implementacao recomendada

1. Evoluir o modelo de dados e a persistencia
2. Adicionar prioridade ao cadastro e a renderizacao
3. Implementar exclusao
4. Implementar edicao
5. Implementar filtros por status
6. Refinar validacoes e estados de interface

## Riscos e cuidados

- nao quebrar a compatibilidade com tarefas ja existentes em memoria ou salvas sem `priority`
- evitar acoplamento excessivo entre renderizacao e manipulacao de eventos
- manter a interface simples mesmo com novos controles
- garantir que toda alteracao de estado seja persistida
