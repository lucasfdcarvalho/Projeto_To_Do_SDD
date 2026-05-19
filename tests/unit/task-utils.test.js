import { describe, expect, it } from "vitest";
import {
  DEFAULT_PRIORITY,
  createTask,
  deleteTaskById,
  filterTasksByStatus,
  normalizeTask,
  parseStoredTasks,
  toggleTaskCompletionById,
  updateTaskById
} from "../../src/task-utils.js";

describe("task-utils", () => {
  it("cria tarefa com texto valido", () => {
    const task = createTask("Estudar Vitest", "alta", () => "task-1");

    expect(task).toEqual({
      id: "task-1",
      text: "Estudar Vitest",
      completed: false,
      priority: "alta"
    });
  });

  it("bloqueia criacao de tarefa com texto vazio", () => {
    expect(createTask("   ", "media", () => "task-2")).toBeNull();
  });

  it("define prioridade padrao como media", () => {
    const task = createTask("Organizar projeto", undefined, () => "task-3");

    expect(task?.priority).toBe(DEFAULT_PRIORITY);
  });

  it("normaliza tarefa antiga ou incompleta", () => {
    const normalizedTask = normalizeTask(
      {
        text: "  Revisar backlog  ",
        completed: 1
      },
      () => "generated-id"
    );

    expect(normalizedTask).toEqual({
      id: "generated-id",
      text: "Revisar backlog",
      completed: true,
      priority: DEFAULT_PRIORITY
    });
  });

  it("alterna o status completed pelo id correto", () => {
    const tasks = [
      { id: "1", text: "A", completed: false, priority: "media" },
      { id: "2", text: "B", completed: true, priority: "alta" }
    ];

    const updatedTasks = toggleTaskCompletionById(tasks, "1");

    expect(updatedTasks).toEqual([
      { id: "1", text: "A", completed: true, priority: "media" },
      { id: "2", text: "B", completed: true, priority: "alta" }
    ]);
  });

  it("edita a tarefa pelo id correto", () => {
    const tasks = [
      { id: "1", text: "Antigo", completed: false, priority: "baixa" },
      { id: "2", text: "Outra", completed: true, priority: "alta" }
    ];

    const result = updateTaskById(tasks, "1", "Novo texto", "media");

    expect(result.ok).toBe(true);
    expect(result.tasks).toEqual([
      { id: "1", text: "Novo texto", completed: false, priority: "media" },
      { id: "2", text: "Outra", completed: true, priority: "alta" }
    ]);
  });

  it("bloqueia edicao com texto vazio", () => {
    const tasks = [
      { id: "1", text: "Texto", completed: false, priority: "media" }
    ];

    const result = updateTaskById(tasks, "1", "   ", "alta");

    expect(result.ok).toBe(false);
    expect(result.error).toBe("empty_text");
    expect(result.tasks).toEqual(tasks);
  });

  it("exclui tarefa pelo id correto", () => {
    const tasks = [
      { id: "1", text: "Primeira", completed: false, priority: "media" },
      { id: "2", text: "Segunda", completed: true, priority: "alta" }
    ];

    const updatedTasks = deleteTaskById(tasks, "1");

    expect(updatedTasks).toEqual([
      { id: "2", text: "Segunda", completed: true, priority: "alta" }
    ]);
  });

  it("filtra tarefas por status: todas, pendentes e concluidas", () => {
    const tasks = [
      { id: "1", text: "Pendente", completed: false, priority: "media" },
      { id: "2", text: "Concluida", completed: true, priority: "alta" }
    ];

    expect(filterTasksByStatus(tasks, "all")).toEqual(tasks);
    expect(filterTasksByStatus(tasks, "pending")).toEqual([tasks[0]]);
    expect(filterTasksByStatus(tasks, "completed")).toEqual([tasks[1]]);
  });

  it("prepara dados persistidos do localStorage com seguranca", () => {
    const storedTasks = JSON.stringify([
      { text: "Sem prioridade", completed: 0 },
      { id: "2", text: "  Ja pronta  ", completed: true, priority: "alta" },
      { text: "   " }
    ]);

    const parsedTasks = parseStoredTasks(storedTasks, () => "generated-id");

    expect(parsedTasks).toEqual([
      {
        id: "generated-id",
        text: "Sem prioridade",
        completed: false,
        priority: DEFAULT_PRIORITY
      },
      {
        id: "2",
        text: "Ja pronta",
        completed: true,
        priority: "alta"
      }
    ]);
  });
});
