import {
  DEFAULT_PRIORITY,
  TASKS_STORAGE_KEY,
  VALID_PRIORITIES,
  VALID_FILTERS,
  createTask,
  deleteTaskById,
  filterTasksByStatus,
  getNormalizedTaskText,
  getPriorityLabel as getTaskPriorityLabel,
  hasValidTaskText,
  isValidPriority,
  normalizeTask,
  parseStoredTasks,
  toggleTaskCompletionById,
  updateTaskById
} from "./task-utils.js";

const appState = {
  tasks: [],
  editingTaskId: null,
  currentFilter: "all"
};

const taskForm = document.querySelector(".task-form");
const taskInput = document.querySelector("#task-input");
const taskPriority = document.querySelector("#task-priority");
const taskList = document.querySelector(".task-list");
const taskCounter = document.querySelector(".task-counter");
const taskFeedback = document.querySelector("#task-feedback");
const filterGroup = document.querySelector(".filter-group");
const filterButtons = document.querySelectorAll(".filter-button");

function loadTasksFromStorage() {
  const storedTasks = window.localStorage.getItem(TASKS_STORAGE_KEY);
  return parseStoredTasks(storedTasks);
}

function saveTasksToStorage() {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(appState.tasks));
  } catch (error) {
    // Ignora falhas de persistencia para nao interromper o uso da interface.
  }
}

function updateTasks(nextTasks) {
  appState.tasks = nextTasks;
  saveTasksToStorage();
  renderTasks();
}

function initializeTasks() {
  appState.tasks = loadTasksFromStorage();
  saveTasksToStorage();
}

function updateTaskCounter() {
  const taskCount = getFilteredTasks().length;
  const taskLabel = taskCount === 1 ? "tarefa" : "tarefas";
  taskCounter.textContent = `${taskCount} ${taskLabel}`;
}

function setFeedbackMessage(message, isError = false) {
  taskFeedback.textContent = message;
  taskFeedback.classList.toggle("is-error", isError);
  taskInput.classList.toggle("is-invalid", isError);
}

function getPriorityLabel(priority) {
  return getTaskPriorityLabel(priority);
}

function getFilteredTasks() {
  return filterTasksByStatus(appState.tasks, appState.currentFilter);
}

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === appState.currentFilter);
    button.setAttribute("aria-pressed", String(button.dataset.filter === appState.currentFilter));
  });
}

function createTaskListItem(task) {
  const listItem = document.createElement("li");
  listItem.className = "task-item";
  listItem.dataset.taskId = task.id;
  listItem.dataset.cy = "task-item";
  listItem.classList.toggle("is-completed", task.completed);
  listItem.classList.toggle("is-editing", appState.editingTaskId === task.id);

  const taskStatus = document.createElement("button");
  taskStatus.type = "button";
  taskStatus.className = "task-status";
  taskStatus.dataset.taskId = task.id;
  taskStatus.dataset.cy = "task-status";
  taskStatus.setAttribute("aria-label", task.completed ? "Marcar tarefa como nao concluida" : "Marcar tarefa como concluida");
  taskStatus.setAttribute("aria-pressed", String(task.completed));

  const taskContent = document.createElement("div");
  taskContent.className = "task-content";

  const taskActions = document.createElement("div");
  taskActions.className = "task-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "task-edit";
  editButton.dataset.taskId = task.id;
  editButton.dataset.cy = "task-edit";
  editButton.setAttribute("aria-label", `Editar tarefa ${task.text}`);
  editButton.textContent = "Editar";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-delete";
  deleteButton.dataset.taskId = task.id;
  deleteButton.dataset.cy = "task-delete";
  deleteButton.setAttribute("aria-label", `Excluir tarefa ${task.text}`);
  deleteButton.textContent = "Excluir";

  if (appState.editingTaskId === task.id) {
    const editForm = document.createElement("form");
    editForm.className = "task-edit-form";
    editForm.dataset.taskId = task.id;
    editForm.dataset.cy = "task-edit-form";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.name = "text";
    editInput.className = "task-edit-input";
    editInput.dataset.cy = "task-edit-input";
    editInput.value = task.text;
    editInput.setAttribute("aria-label", "Editar texto da tarefa");

    const editSelect = document.createElement("select");
    editSelect.name = "priority";
    editSelect.className = "task-edit-priority";
    editSelect.dataset.cy = "task-edit-priority";
    editSelect.setAttribute("aria-label", "Editar prioridade da tarefa");

    VALID_PRIORITIES.forEach((priority) => {
      const option = document.createElement("option");
      option.value = priority;
      option.textContent = getPriorityLabel(priority);
      option.selected = task.priority === priority;
      editSelect.append(option);
    });

    const formActions = document.createElement("div");
    formActions.className = "task-edit-actions";

    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.className = "task-save";
    saveButton.dataset.cy = "task-save";
    saveButton.textContent = "Salvar";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "task-cancel";
    cancelButton.dataset.taskId = task.id;
    cancelButton.dataset.cy = "task-cancel";
    cancelButton.textContent = "Cancelar";

    formActions.append(saveButton, cancelButton);
    editForm.append(editInput, editSelect, formActions);
    taskContent.append(editForm);
  } else {
    const taskHeader = document.createElement("div");
    taskHeader.className = "task-header";

    const taskText = document.createElement("p");
    taskText.className = "task-text";
    taskText.dataset.cy = "task-text";
    taskText.textContent = task.text;

    const taskPriorityBadge = document.createElement("span");
    taskPriorityBadge.className = "task-priority";
    taskPriorityBadge.dataset.priority = task.priority;
    taskPriorityBadge.dataset.cy = "task-priority-badge";
    taskPriorityBadge.textContent = getPriorityLabel(task.priority);

    const taskMeta = document.createElement("small");
    taskMeta.className = "task-meta";
    taskMeta.textContent = `Prioridade ${getPriorityLabel(task.priority).toLowerCase()}`;

    taskHeader.append(taskText, taskPriorityBadge);
    taskContent.append(taskHeader, taskMeta);
  }

  taskActions.append(editButton, deleteButton);
  listItem.append(taskStatus, taskContent, taskActions);

  return listItem;
}

function createEmptyStateItem() {
  const listItem = document.createElement("li");
  listItem.className = "task-item task-item-empty";
  listItem.dataset.cy = "task-empty";

  const taskStatus = document.createElement("span");
  taskStatus.className = "task-status";
  taskStatus.setAttribute("aria-hidden", "true");

  const taskContent = document.createElement("div");
  taskContent.className = "task-content";

  const taskText = document.createElement("p");
  taskText.className = "task-text";
  taskText.textContent = appState.tasks.length === 0
    ? "Nenhuma tarefa cadastrada ainda."
    : "Nenhuma tarefa encontrada para este filtro.";

  const taskMeta = document.createElement("small");
  taskMeta.className = "task-meta";
  taskMeta.textContent = appState.tasks.length === 0
    ? "Adicione uma tarefa no campo acima para iniciar sua lista."
    : "Altere o filtro atual ou atualize o status das tarefas para visualizar outros itens.";

  taskContent.append(taskText, taskMeta);
  listItem.append(taskStatus, taskContent);

  return listItem;
}

function renderTasks() {
  taskList.innerHTML = "";
  updateFilterButtons();
  const filteredTasks = getFilteredTasks();

  if (filteredTasks.length === 0) {
    taskList.append(createEmptyStateItem());
  } else {
    filteredTasks.forEach((task) => {
      taskList.append(createTaskListItem(task));
    });
  }

  updateTaskCounter();
}

function toggleTaskCompletion(taskId) {
  updateTasks(toggleTaskCompletionById(appState.tasks, taskId));
}

function deleteTask(taskId) {
  if (appState.editingTaskId === taskId) {
    appState.editingTaskId = null;
  }

  updateTasks(deleteTaskById(appState.tasks, taskId));
}

function startTaskEditing(taskId) {
  appState.editingTaskId = taskId;
  renderTasks();
}

function cancelTaskEditing() {
  appState.editingTaskId = null;
  renderTasks();
}

function updateTask(taskId, nextText, nextPriority) {
  const updateResult = updateTaskById(appState.tasks, taskId, nextText, nextPriority);

  if (!updateResult.ok) {
    setFeedbackMessage("O texto da tarefa nao pode ficar vazio.", true);
    return false;
  }

  appState.editingTaskId = null;
  updateTasks(updateResult.tasks);
  setFeedbackMessage("Tarefa atualizada com sucesso.");
  return true;
}

function setCurrentFilter(nextFilter) {
  if (!VALID_FILTERS.includes(nextFilter)) {
    return;
  }

  appState.currentFilter = nextFilter;
  renderTasks();
}

function handleTaskSubmit(event) {
  event.preventDefault();

  const taskText = getNormalizedTaskText(taskInput.value);
  const selectedPriority = taskPriority.value;

  if (!hasValidTaskText(taskText)) {
    setFeedbackMessage("Digite uma tarefa antes de clicar em adicionar.", true);
    taskInput.focus();
    return;
  }

  const newTask = createTask(taskText, selectedPriority);
  updateTasks([...appState.tasks, newTask]);
  taskForm.reset();
  taskPriority.value = DEFAULT_PRIORITY;
  setFeedbackMessage("Tarefa adicionada com sucesso.");
  taskInput.focus();
}

function handleTaskListClick(event) {
  const cancelButton = event.target.closest(".task-cancel");

  if (cancelButton && cancelButton.dataset.taskId) {
    cancelTaskEditing();
    setFeedbackMessage("Edicao cancelada.");
    return;
  }

  const editButton = event.target.closest(".task-edit");

  if (editButton && editButton.dataset.taskId) {
    startTaskEditing(editButton.dataset.taskId);
    setFeedbackMessage("Edite o texto e a prioridade da tarefa.");
    return;
  }

  const deleteButton = event.target.closest(".task-delete");

  if (deleteButton && deleteButton.dataset.taskId) {
    deleteTask(deleteButton.dataset.taskId);
    setFeedbackMessage("Tarefa excluida com sucesso.");
    return;
  }

  const statusButton = event.target.closest(".task-status");

  if (!statusButton || !statusButton.dataset.taskId) {
    return;
  }

  toggleTaskCompletion(statusButton.dataset.taskId);
}

function handleFilterClick(event) {
  const filterButton = event.target.closest(".filter-button");

  if (!filterButton || !filterButton.dataset.filter) {
    return;
  }

  setCurrentFilter(filterButton.dataset.filter);
}

function handleTaskListSubmit(event) {
  const editForm = event.target.closest(".task-edit-form");

  if (!editForm) {
    return;
  }

  event.preventDefault();

  const formData = new FormData(editForm);
  const nextText = String(formData.get("text") || "");
  const nextPriority = String(formData.get("priority") || DEFAULT_PRIORITY);

  updateTask(editForm.dataset.taskId, nextText, nextPriority);
}

taskForm.addEventListener("submit", handleTaskSubmit);
filterGroup.addEventListener("click", handleFilterClick);
taskList.addEventListener("click", handleTaskListClick);
taskList.addEventListener("submit", handleTaskListSubmit);
taskInput.addEventListener("input", () => {
  if (taskInput.classList.contains("is-invalid")) {
    setFeedbackMessage("Digite uma tarefa para adiciona-la a lista.");
  }
});

initializeTasks();
renderTasks();
