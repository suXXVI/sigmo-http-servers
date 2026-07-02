import { Task } from "./types/task";

// In-memory store — tasks are stored here while the server is running
let tasks: Task[] = [];
let nextId = 1;

export function getAllTasks(): Task[] {
  return tasks;
}

export function getTaskById(id: number): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function createTask(title: string, description: string): Task {
  const newTask: Task = {
    id: nextId++,
    title,
    description,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
}

export function updateTask(
  id: number,
  updates: Partial<Pick<Task, "title" | "description" | "status">>
): Task | undefined {
  const task = tasks.find((t) => t.id === id);
  if (!task) return undefined;
  Object.assign(task, updates);
  return task;
}

export function deleteTask(id: number): boolean {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

// Reset store — used in tests
export function resetStore(): void {
  tasks = [];
  nextId = 1;
}
