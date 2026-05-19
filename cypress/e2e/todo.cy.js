const selectors = {
  input: '[data-cy="task-input"]',
  addButton: '[data-cy="add-task-button"]',
  prioritySelect: '[data-cy="task-priority"]',
  feedback: '[data-cy="task-feedback"]',
  counter: '[data-cy="task-counter"]',
  taskList: '[data-cy="task-list"]',
  taskItem: '[data-cy="task-item"]',
  taskText: '[data-cy="task-text"]',
  priorityBadge: '[data-cy="task-priority-badge"]',
  status: '[data-cy="task-status"]',
  edit: '[data-cy="task-edit"]',
  delete: '[data-cy="task-delete"]',
  editInput: '[data-cy="task-edit-input"]',
  editPriority: '[data-cy="task-edit-priority"]',
  save: '[data-cy="task-save"]',
  filterAll: '[data-cy="filter-all"]',
  filterPending: '[data-cy="filter-pending"]',
  filterCompleted: '[data-cy="filter-completed"]'
};

function visitApp() {
  cy.visit("/src/index.html");
}

function addTask(text, priority = "media") {
  cy.get(selectors.input).clear().type(text);
  cy.get(selectors.prioritySelect).select(priority);
  cy.get(selectors.addButton).click();
}

describe("To-Do List E2E", () => {
  beforeEach(() => {
    visitApp();
    cy.window().then((win) => {
      win.localStorage.clear();
    });
    visitApp();
  });

  it("cadastra uma tarefa e verifica se ela aparece na lista", () => {
    addTask("Estudar Cypress");

    cy.get(selectors.taskList).contains("Estudar Cypress").should("be.visible");
    cy.get(selectors.counter).should("contain", "1 tarefa");
  });

  it("bloqueia cadastro de tarefa vazia e mostra validacao", () => {
    cy.get(selectors.addButton).click();

    cy.get(selectors.feedback).should("contain", "Digite uma tarefa antes de clicar em adicionar.");
    cy.get(selectors.counter).should("contain", "0 tarefas");
  });

  it("cadastra tarefa com prioridade alta e exibe a prioridade", () => {
    addTask("Resolver bug critico", "alta");

    cy.get(selectors.taskList).contains("Resolver bug critico").parents('[data-cy="task-item"]').within(() => {
      cy.get(selectors.priorityBadge).should("contain", "Alta");
    });
  });

  it("marca uma tarefa como concluida e verifica a mudanca visual", () => {
    addTask("Finalizar atividade");

    cy.contains('[data-cy="task-item"]', "Finalizar atividade").as("taskItem");
    cy.get("@taskItem").find(selectors.status).click();
    cy.get("@taskItem").should("have.class", "is-completed");
  });

  it("edita texto e prioridade de uma tarefa", () => {
    addTask("Texto antigo", "baixa");

    cy.contains('[data-cy="task-item"]', "Texto antigo").within(() => {
      cy.get(selectors.edit).click();
    });

    cy.get(selectors.editInput).clear().type("Texto atualizado");
    cy.get(selectors.editPriority).select("alta");
    cy.get(selectors.save).click();

    cy.contains('[data-cy="task-item"]', "Texto atualizado").within(() => {
      cy.get(selectors.priorityBadge).should("contain", "Alta");
    });
  });

  it("exclui uma tarefa", () => {
    addTask("Tarefa para excluir");

    cy.contains('[data-cy="task-item"]', "Tarefa para excluir").within(() => {
      cy.get(selectors.delete).click();
    });

    cy.get(selectors.taskList).should("not.contain", "Tarefa para excluir");
    cy.get(selectors.counter).should("contain", "0 tarefas");
  });

  it("filtra tarefas por Todas, Pendentes e Concluidas", () => {
    addTask("Tarefa pendente");
    addTask("Tarefa concluida");

    cy.contains('[data-cy="task-item"]', "Tarefa concluida").within(() => {
      cy.get(selectors.status).click();
    });

    cy.get(selectors.filterPending).click();
    cy.get(selectors.taskList).should("contain", "Tarefa pendente");
    cy.get(selectors.taskList).should("not.contain", "Tarefa concluida");

    cy.get(selectors.filterCompleted).click();
    cy.get(selectors.taskList).should("contain", "Tarefa concluida");
    cy.get(selectors.taskList).should("not.contain", "Tarefa pendente");

    cy.get(selectors.filterAll).click();
    cy.get(selectors.taskList).should("contain", "Tarefa pendente");
    cy.get(selectors.taskList).should("contain", "Tarefa concluida");
  });

  it("mantem os dados apos recarregar a pagina", () => {
    addTask("Persistir tarefa", "alta");
    cy.contains('[data-cy="task-item"]', "Persistir tarefa").within(() => {
      cy.get(selectors.status).click();
    });

    cy.reload();

    cy.contains('[data-cy="task-item"]', "Persistir tarefa").within(() => {
      cy.get(selectors.priorityBadge).should("contain", "Alta");
      cy.root().should("have.class", "is-completed");
    });
  });
});
