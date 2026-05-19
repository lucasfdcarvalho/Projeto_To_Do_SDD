# Etapa 2 - Proposta

## Objetivo

Expandir a aplicacao To-Do List da Etapa 1 para oferecer gerenciamento mais completo das tarefas, mantendo a simplicidade da interface e a coerencia com a base ja implementada.

## Contexto

A Etapa 1 entregou o fluxo basico de:

- cadastrar tarefas
- listar tarefas
- marcar tarefas como concluidas

A Etapa 2 deve evoluir essa base com operacoes mais completas e melhor experiencia de uso, sem descaracterizar a arquitetura simples em HTML, CSS e JavaScript puro.

## Escopo funcional

Esta etapa deve contemplar:

- editar tarefas existentes
- excluir tarefas
- definir prioridade
- filtrar tarefas por status
- validar campos obrigatorios
- persistir dados localmente

## Funcionalidades detalhadas

### 1. Edicao de tarefas

O usuario deve poder alterar o texto de uma tarefa ja cadastrada.

#### Regras de negocio

- o texto editado nao pode ser vazio
- a edicao deve preservar o `id` da tarefa
- a edicao deve preservar o status `completed`
- a edicao deve preservar a prioridade atual da tarefa
- a interface deve refletir a alteracao imediatamente

#### Criterios de aceite

- ao acionar a edicao de uma tarefa, o usuario consegue modificar seu texto
- ao confirmar a edicao com valor valido, a tarefa e atualizada na lista
- ao tentar confirmar a edicao com valor vazio, a atualizacao e bloqueada
- a tarefa continua sendo a mesma no estado interno, com o mesmo `id`

#### Cenarios de uso

- usuario clica em editar uma tarefa e corrige um texto digitado incorretamente
- usuario inicia a edicao, apaga todo o conteudo e tenta salvar
- usuario edita uma tarefa que ja estava concluida e o status continua preservado

### 2. Exclusao de tarefas

O usuario deve poder remover uma tarefa da lista.

#### Regras de negocio

- a exclusao deve remover a tarefa do estado interno
- a lista deve ser atualizada imediatamente
- o contador deve refletir a exclusao
- se a ultima tarefa for removida, o estado vazio da lista deve reaparecer

#### Criterios de aceite

- ao acionar a exclusao, a tarefa deixa de aparecer na interface
- a tarefa removida deixa de existir no array interno
- o contador e atualizado corretamente

#### Cenarios de uso

- usuario remove uma tarefa pendente
- usuario remove uma tarefa concluida
- usuario remove a ultima tarefa da lista

### 3. Definicao de prioridade

Cada tarefa deve poder possuir um nivel de prioridade para ajudar o usuario a organizar melhor suas atividades.

#### Regras de negocio

- toda tarefa deve possuir uma prioridade
- a prioridade deve ser definida no cadastro de novas tarefas
- a prioridade deve poder ser alterada em tarefas ja existentes, se a interface de edicao contemplar isso
- a prioridade deve ser armazenada no estado interno e persistida localmente

#### Prioridades iniciais sugeridas

- baixa
- media
- alta

#### Criterios de aceite

- ao criar uma tarefa, a prioridade e registrada
- a prioridade fica visivel na interface de forma simples e clara
- a prioridade e preservada ao recarregar a pagina

#### Cenarios de uso

- usuario cria uma tarefa com prioridade alta
- usuario cria tarefas com prioridades diferentes para organizacao pessoal
- usuario recarrega a pagina e continua vendo as prioridades previamente salvas

### 4. Filtro por status

O usuario deve poder visualizar subconjuntos da lista com base no status de conclusao.

#### Regras de negocio

- o filtro deve permitir visualizar todas as tarefas
- o filtro deve permitir visualizar apenas tarefas pendentes
- o filtro deve permitir visualizar apenas tarefas concluidas
- o filtro nao deve apagar dados, apenas alterar a visualizacao

#### Criterios de aceite

- ao selecionar "todas", a interface mostra a lista completa
- ao selecionar "pendentes", a interface mostra apenas tarefas nao concluidas
- ao selecionar "concluidas", a interface mostra apenas tarefas concluidas
- a troca de filtro atualiza a interface imediatamente

#### Cenarios de uso

- usuario deseja focar apenas nas tarefas ainda nao concluidas
- usuario quer revisar apenas tarefas finalizadas
- usuario volta para a visualizacao completa apos aplicar um filtro

### 5. Validacao de campos obrigatorios

As validacoes devem evoluir para cobrir os novos campos introduzidos nesta etapa.

#### Regras de negocio

- o texto da tarefa continua obrigatorio no cadastro
- o texto continua obrigatorio na edicao
- campos obrigatorios devem exibir feedback claro quando invalidos
- a aplicacao nao deve salvar dados invalidos no estado interno nem no `localStorage`

#### Criterios de aceite

- o usuario recebe mensagem clara ao tentar cadastrar tarefa sem texto
- o usuario recebe mensagem clara ao tentar salvar edicao sem texto
- campos invalidos recebem destaque visual coerente com a interface atual

#### Cenarios de uso

- usuario tenta cadastrar uma tarefa em branco
- usuario tenta salvar uma edicao apagando o texto da tarefa

### 6. Persistencia local

As tarefas devem continuar disponiveis apos recarregar a pagina.

#### Regras de negocio

- a aplicacao deve salvar as tarefas em `localStorage`
- a aplicacao deve carregar as tarefas salvas na inicializacao
- mudancas de cadastro, edicao, exclusao, prioridade e conclusao devem ser persistidas
- falhas de leitura ou dados invalidos no armazenamento nao devem quebrar a interface

#### Criterios de aceite

- ao criar tarefas e recarregar a pagina, os dados continuam visiveis
- ao editar ou concluir tarefas e recarregar a pagina, o estado e preservado
- ao excluir tarefas e recarregar a pagina, elas permanecem removidas

#### Cenarios de uso

- usuario fecha ou recarrega a pagina e reencontra suas tarefas
- usuario conclui uma tarefa e confirma que o status foi mantido apos reload
- usuario remove uma tarefa e verifica que ela nao reaparece depois

## Fora de escopo

Nesta etapa, nao entram:

- autenticacao
- sincronizacao com servidor
- datas e prazos
- categorias complexas
- ordenacao automatica avancada
- testes automatizados implementados

## Resultado esperado

Ao final da Etapa 2, a aplicacao deve oferecer um fluxo completo de gerenciamento local de tarefas, com manipulacao basica, classificacao por prioridade, filtragem por status e persistencia no navegador.
