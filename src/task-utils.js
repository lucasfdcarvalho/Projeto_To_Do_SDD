export const DEFAULT_PRIORITY = "media";
export const TASKS_STORAGE_KEY = "todo-list:tasks";
export const VALID_PRIORITIES = ["baixa", "media", "alta"];
export const VALID_FILTERS = ["all", "pending", "completed"];

export function buildTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export function isValidPriority(priority) {
  return VALID_PRIORITIES.includes(priority);
}

export function getPriorityLabel(priority) {
  const priorityLabels = {
    baixa: "Baixa",
    media: "Media",
    alta: "Alta"
  };

  return priorityLabels[priority] || "Media";
}

export function getNormalizedTaskText(taskText) {
  return typeof taskText === "string" ? taskText.trim() : "";
}

export function hasValidTaskText(taskText) {
  return Boolean(getNormalizedTaskText(taskText));
}

export function createTask(taskText, priority = DEFAULT_PRIORITY, generateTaskId = buildTaskId) {
  const normalizedText = getNormalizedTaskText(taskText);

  if (!normalizedText) {
    return null;
  }

  return {
    id: generateTaskId(),
    text: normalizedText,
    completed: false,
    priority: isValidPriority(priority) ? priority : DEFAULT_PRIORITY
  };
}

export function normalizeTask(task, generateTaskId = buildTaskId) {
  if (!task || typeof task !== "object") {
    return null;
  }

  const normalizedText = getNormalizedTaskText(task.text);

  if (!normalizedText) {
    return null;
  }

  return {
    id: typeof task.id === "string" && task.id ? task.id : generateTaskId(),
    text: normalizedText,
    completed: Boolean(task.completed),
    priority: isValidPriority(task.priority) ? task.priority : DEFAULT_PRIORITY
  };
}

export function parseStoredTasks(storedTasks, generateTaskId = buildTaskId) {
  if (!storedTasks) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(storedTasks);

    if (!Array.isArray(parsedTasks)) {
      return [];
    }

    return parsedTasks.map((task) => normalizeTask(task, generateTaskId)).filter(Boolean);
  } catch (error) {
    return [];
  }
}

export function toggleTaskCompletionById(tasks, taskId) {
  return tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      completed: !task.completed
    };
  });
}

export function updateTaskById(tasks, taskId, nextText, nextPriority) {
  const normalizedText = getNormalizedTaskText(nextText);

  if (!normalizedText) {
    return {
      ok: false,
      error: "empty_text",
      tasks
    };
  }

  const safePriority = isValidPriority(nextPriority) ? nextPriority : DEFAULT_PRIORITY;

  return {
    ok: true,
    tasks: tasks.map((task) => {
      if (task.id !== taskId) {
        return task;
      }

      return {
        ...task,
        text: normalizedText,
        priority: safePriority
      };
    })
  };
}

export function deleteTaskById(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

export function filterTasksByStatus(tasks, currentFilter) {
  if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}
