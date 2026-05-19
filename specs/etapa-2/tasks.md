# Etapa 2 - Tasks

## Planejamento em ordem de implementacao

- [x] Atualizar a especificacao da Etapa 2 e validar o escopo
- [x] Evoluir o modelo de tarefa para incluir prioridade
- [x] Definir e implementar a chave de persistencia no `localStorage`
- [x] Carregar tarefas persistidas na inicializacao da aplicacao
- [x] Salvar automaticamente no `localStorage` apos mudancas no estado
- [x] Adaptar o formulario para receber prioridade no cadastro
- [x] Validar texto e prioridade no cadastro
- [x] Exibir prioridade na listagem
- [x] Implementar exclusao de tarefas por `id`
- [x] Atualizar contador e estado vazio apos exclusao
- [x] Implementar fluxo de edicao de tarefas
- [x] Validar campos obrigatorios durante a edicao
- [x] Preservar `id`, `completed` e `priority` ao editar apenas o texto
- [x] Adicionar controles de filtro por status
- [x] Implementar visualizacao de todas, pendentes e concluidas
- [x] Garantir que filtros nao alterem os dados, apenas a interface
- [ ] Refinar feedback visual para erros e estados de interacao
- [ ] Revisar responsividade com acoes adicionais por tarefa
- [ ] Revisar coerencia entre implementacao e documentacao da Etapa 2
- [x] Configurar testes unitarios com Vitest
- [x] Criar testes unitarios para as principais regras de negocio
- [x] Executar a suite de testes unitarios com sucesso
- [x] Configurar testes E2E com Cypress
- [x] Criar testes E2E para os fluxos principais da aplicacao
- [x] Executar a suite de testes E2E com sucesso

## Checklist por funcionalidade

### Edicao

- [x] Definir UX da edicao
- [x] Implementar atualizacao do texto da tarefa
- [x] Bloquear salvamento de texto vazio
- [x] Persistir alteracao no `localStorage`

### Exclusao

- [x] Adicionar controle de exclusao por item
- [x] Remover tarefa do estado interno
- [x] Atualizar interface imediatamente
- [x] Persistir exclusao

### Prioridade

- [x] Adicionar seletor de prioridade ao formulario
- [x] Definir prioridade padrao
- [x] Exibir prioridade na tarefa
- [x] Persistir prioridade

### Filtros

- [x] Adicionar controles de filtro
- [x] Armazenar filtro ativo no estado
- [x] Aplicar filtro na renderizacao

### Validacao

- [x] Reutilizar validacao de texto no cadastro
- [x] Aplicar validacao equivalente na edicao
- [x] Tratar valores invalidos de prioridade

### Persistencia

- [x] Criar utilitarios de leitura e escrita no `localStorage`
- [x] Tratar erros de parse e dados inconsistentes
- [x] Garantir persistencia em cadastro e conclusao
- [x] Garantir persistencia em exclusao
- [x] Garantir persistencia em edicao

### Testes unitarios

- [x] Configurar Vitest no projeto
- [x] Criar testes para criacao de tarefa
- [x] Criar testes para prioridade padrao e normalizacao
- [x] Criar testes para conclusao, edicao e exclusao
- [x] Criar testes para filtros por status
- [x] Criar testes para preparacao de dados persistidos
- [x] Executar os testes com sucesso

### Testes E2E

- [x] Configurar Cypress no projeto
- [x] Criar teste de cadastro de tarefa
- [x] Criar teste de validacao para tarefa vazia
- [x] Criar teste de prioridade visivel na lista
- [x] Criar teste de conclusao com mudanca visual
- [x] Criar teste de edicao de texto e prioridade
- [x] Criar teste de exclusao de tarefa
- [x] Criar teste de filtros por status
- [x] Criar teste de persistencia apos reload
- [x] Executar os testes com sucesso

## Observacoes

- A Etapa 2.1 foi iniciada com evolucao do modelo de dados e persistencia local.
- A Etapa 2.2 adicionou controle visual de prioridade no cadastro e exibicao da prioridade na listagem.
- A Etapa 2.3 adicionou exclusao de tarefas com atualizacao imediata da interface e da persistencia.
- A Etapa 2.4 adicionou edicao inline de texto e prioridade, com validacao e preservacao do status da tarefa.
- A Etapa 2.5 adicionou filtros por status com renderizacao e contador coerentes ao filtro ativo.
- O ajuste final da Etapa 2 corrigiu o listener dos filtros para garantir funcionamento real dos controles na interface.
- A configuracao de testes unitarios com Vitest foi adicionada com cobertura das principais regras de negocio da Etapa 2.
- A configuracao de testes E2E com Cypress foi adicionada com cobranca dos fluxos principais da interface.
- O foco inicial deve ser manter a aplicacao simples e consistente com a base da Etapa 1.
