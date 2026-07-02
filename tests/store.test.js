const { test, describe, beforeEach } = require("node:test");
const assert = require("node:assert");

// We test the store functions directly since the server uses in-memory state
// When the course introduces HTTP testing, this file will be expanded

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  resetStore,
} = require("../dist/store");

describe("Task Store", () => {
  beforeEach(() => {
    resetStore();
  });

  describe("getAllTasks", () => {
    test("returns an empty array when no tasks exist", () => {
      const tasks = getAllTasks();
      assert.deepStrictEqual(tasks, []);
    });

    test("returns all tasks after creating some", () => {
      createTask("Write report", "Summarise last mission");
      createTask("Review agents", "Check agent status");
      const tasks = getAllTasks();
      assert.strictEqual(tasks.length, 2);
    });
  });

  describe("createTask", () => {
    test("creates a task with the correct title and description", () => {
      const task = createTask("Deploy server", "Push to production");
      assert.strictEqual(task.title, "Deploy server");
      assert.strictEqual(task.description, "Push to production");
    });

    test("sets the default status to pending", () => {
      const task = createTask("New task", "A description");
      assert.strictEqual(task.status, "pending");
    });

    test("assigns a unique id to each task", () => {
      const taskA = createTask("Task A", "Description A");
      const taskB = createTask("Task B", "Description B");
      assert.notStrictEqual(taskA.id, taskB.id);
    });

    test("includes a createdAt timestamp", () => {
      const task = createTask("Timed task", "Has a timestamp");
      assert.ok(task.createdAt);
      assert.ok(!isNaN(new Date(task.createdAt).getTime()));
    });
  });

  describe("getTaskById", () => {
    test("returns the correct task by id", () => {
      const created = createTask("Find me", "By my id");
      const found = getTaskById(created.id);
      assert.strictEqual(found?.title, "Find me");
    });

    test("returns undefined for a non-existent id", () => {
      const found = getTaskById(999);
      assert.strictEqual(found, undefined);
    });
  });

  describe("updateTask", () => {
    test("updates the title of an existing task", () => {
      const task = createTask("Old title", "Some description");
      const updated = updateTask(task.id, { title: "New title" });
      assert.strictEqual(updated?.title, "New title");
    });

    test("updates the status of an existing task", () => {
      const task = createTask("Status test", "Check status update");
      const updated = updateTask(task.id, { status: "completed" });
      assert.strictEqual(updated?.status, "completed");
    });

    test("returns undefined for a non-existent id", () => {
      const result = updateTask(999, { title: "Ghost task" });
      assert.strictEqual(result, undefined);
    });
  });

  describe("deleteTask", () => {
    test("deletes an existing task and returns true", () => {
      const task = createTask("Delete me", "To be removed");
      const result = deleteTask(task.id);
      assert.strictEqual(result, true);
      assert.strictEqual(getTaskById(task.id), undefined);
    });

    test("returns false for a non-existent id", () => {
      const result = deleteTask(999);
      assert.strictEqual(result, false);
    });
  });
});
