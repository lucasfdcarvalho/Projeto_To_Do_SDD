# Etapa 1 - Proposta

## Objetivo

Entregar a primeira versao funcional da aplicacao To-Do List com foco em operacoes basicas de gerenciamento de tarefas.

## Problema

O usuario precisa de uma interface simples para registrar atividades do dia a dia, visualizar a lista cadastrada e acompanhar quais tarefas ja foram concluidas.

## Escopo funcional

A Etapa 1 deve permitir:

- cadastrar novas tarefas
- visualizar as tarefas cadastradas
- marcar tarefas como concluidas
- alternar o status de concluida para nao concluida

## Regras de negocio

- o campo da tarefa nao pode ser vazio
- cada tarefa deve possuir um identificador unico
- a lista deve ser atualizada imediatamente apos o cadastro
- a mudanca de status deve refletir imediatamente na interface
- o identificador deve existir internamente, mas nao precisa ser exibido ao usuario

## Fora de escopo

Nesta etapa, nao entram:

- edicao de tarefas
- exclusao de tarefas
- prioridades
- filtros
- persistencia local
- testes automatizados implementados

## Resultado esperado

Ao final da Etapa 1, a aplicacao deve ser utilizavel no navegador com interface inicial pronta e comportamento basico completo para criacao, listagem e conclusao de tarefas.
