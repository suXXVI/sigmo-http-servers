import { IncomingMessage, ServerResponse } from "http";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../store";

// Helper — parse JSON body from request
function parseBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

// Helper — send a JSON response
function sendJSON(res: ServerResponse, statusCode: number, data: unknown): void {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// GET /tasks
export function getTasks(_req: IncomingMessage, res: ServerResponse): void {
  sendJSON(res, 200, getAllTasks());
}

// GET /tasks/:id
export function getTask(req: IncomingMessage, res: ServerResponse): void {
  const id = parseInt(req.url?.split("/")[2] ?? "", 10);
  const task = getTaskById(id);
  if (!task) {
    sendJSON(res, 404, { error: "Task not found" });
    return;
  }
  sendJSON(res, 200, task);
}

// POST /tasks
export async function postTask(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  try {
    const body = (await parseBody(req)) as { title?: string; description?: string };
    if (!body.title || !body.description) {
      sendJSON(res, 400, { error: "title and description are required" });
      return;
    }
    const task = createTask(body.title, body.description);
    sendJSON(res, 201, task);
  } catch {
    sendJSON(res, 400, { error: "Invalid request body" });
  }
}

// PATCH /tasks/:id
export async function patchTask(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  try {
    const id = parseInt(req.url?.split("/")[2] ?? "", 10);
    const body = (await parseBody(req)) as {
      title?: string;
      description?: string;
      status?: "pending" | "in-progress" | "completed";
    };
    const task = updateTask(id, body);
    if (!task) {
      sendJSON(res, 404, { error: "Task not found" });
      return;
    }
    sendJSON(res, 200, task);
  } catch {
    sendJSON(res, 400, { error: "Invalid request body" });
  }
}

// DELETE /tasks/:id
export function deleteTaskHandler(
  req: IncomingMessage,
  res: ServerResponse
): void {
  const id = parseInt(req.url?.split("/")[2] ?? "", 10);
  const deleted = deleteTask(id);
  if (!deleted) {
    sendJSON(res, 404, { error: "Task not found" });
    return;
  }
  sendJSON(res, 200, { message: "Task deleted" });
}
