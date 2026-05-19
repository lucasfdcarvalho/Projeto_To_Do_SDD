# Etapa 2 - Changes

## 2026-05-18

### Etapa 2.1 - Modelo de dados e persistencia local

- atualizado o modelo interno de tarefa para incluir o campo `priority`
- definida a prioridade padrao `media` para novas tarefas e para tarefas antigas sem prioridade
- implementado carregamento inicial de tarefas a partir do `localStorage`
- implementado salvamento automatico no `localStorage` sempre que o estado de tarefas muda
- adicionada normalizacao defensiva para dados persistidos com formato incompleto ou legado
- mantida a interface da Etapa 1 sem introduzir ainda controles visuais de prioridade, edicao, exclusao ou filtros

### Arquivos alterados

- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Etapa 2.2 - Escolha e exibicao de prioridade

- adicionado campo de selecao de prioridade no formulario de cadastro
- mantida a prioridade `media` como valor padrao da interface
- conectada a prioridade escolhida ao objeto interno da tarefa
- exibida a prioridade de cada tarefa na listagem
- adicionada diferenciacao visual simples para prioridades baixa, media e alta
- mantida a persistencia no `localStorage` para tarefas novas e antigas

### Arquivos alterados

- `src/index.html`
- `src/style.css`
- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Etapa 2.3 - Exclusao de tarefas

- adicionado botao visual de exclusao em cada tarefa listada
- implementada remocao da tarefa pelo `id` no array interno
- atualizada a interface imediatamente apos a exclusao
- mantido o contador sincronizado com a quantidade restante de tarefas
- mantida a persistencia no `localStorage` apos remover tarefas
- preservadas as demais tarefas cadastradas sem alteracoes indevidas

### Arquivos alterados

- `src/style.css`
- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Etapa 2.4 - Edicao de tarefas

- adicionado botao visual de edicao em cada tarefa da lista
- implementado modo de edicao inline no proprio item da tarefa
- permitida alteracao do texto e da prioridade durante a edicao
- bloqueado salvamento quando o texto editado fica vazio
- atualizada a tarefa correta no array interno usando o `id`
- preservado o status `completed` ao editar
- mantida a persistencia no `localStorage` apos salvar alteracoes
- atualizada a interface imediatamente apos salvar ou cancelar a edicao

### Arquivos alterados

- `src/style.css`
- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Etapa 2.5 - Filtros por status

- adicionados controles visuais de filtro na interface
- implementado filtro por todas, pendentes e concluidas
- armazenado o filtro ativo no estado da aplicacao
- adaptada a renderizacao da lista para considerar o filtro selecionado
- ajustado o contador para refletir a quantidade de tarefas visiveis no filtro ativo
- mantida a persistencia das tarefas no `localStorage`
- preservado o funcionamento de cadastro, conclusao, edicao e exclusao mesmo com filtro aplicado

### Arquivos alterados

- `src/index.html`
- `src/style.css`
- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Ajuste final da Etapa 2 - Correcao funcional dos filtros

- corrigido o listener dos botoes de filtro para escutar a area correta da interface
- garantido que o clique em `Todas`, `Pendentes` e `Concluidas` altere `currentFilter`
- confirmada a atualizacao do destaque visual do filtro ativo e do contador baseado nos itens visiveis
- mantido o funcionamento de cadastro, conclusao, edicao, exclusao e persistencia apos a correcao

### Arquivos alterados

- `src/script.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Testes unitarios com Vitest

- extraidas regras de negocio para um modulo puro reutilizavel e testavel
- configurado o Vitest para execucao em ambiente Node com pool de threads
- criados testes unitarios para criacao, prioridade padrao, normalizacao, conclusao, edicao, exclusao, filtros e dados persistidos
- executada a suite de testes unitarios com sucesso

### Arquivos alterados

- `src/index.html`
- `src/script.js`
- `src/task-utils.js`
- `package.json`
- `package-lock.json`
- `tests/unit/task-utils.test.js`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

### Testes E2E com Cypress

- configurado o Cypress para execucao E2E da aplicacao
- adicionados seletores estaveis na interface para apoiar automacao dos fluxos
- criado servidor estatico simples para servir `src/index.html` durante os testes
- criado runner para subir o servidor e executar o Cypress em sequencia
- implementados testes para cadastro, validacao de tarefa vazia, prioridade, conclusao, edicao, exclusao, filtros e persistencia apos reload
- executada a suite E2E com sucesso em modo headless

### Arquivos alterados

- `src/index.html`
- `src/script.js`
- `package.json`
- `package-lock.json`
- `cypress.config.js`
- `cypress/e2e/todo.cy.js`
- `scripts/serve.mjs`
- `scripts/run-cypress.mjs`
- `specs/etapa-2/tasks.md`
- `specs/etapa-2/changes.md`

## Preparacao do historico

Quando a implementacao comecar, este arquivo deve registrar em ordem cronologica:

- data da alteracao
- funcionalidade implementada
- arquivos alterados
- impacto funcional da mudanca
- eventuais ajustes de aderencia a especificacao

## Formato sugerido

```md
## AAAA-MM-DD

### Nome da funcionalidade

- resumo da implementacao
- arquivos principais alterados
- observacoes relevantes
```

## Primeiros marcos esperados

- evolucao do modelo de dados com prioridade
- introducao de persistencia com `localStorage`
- implementacao de exclusao
- implementacao de edicao
- implementacao de filtros por status
