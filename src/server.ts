import http from "http";
import { addRoute, handleRequest } from "./router";
import {
  getTasks,
  getTask,
  postTask,
  patchTask,
  deleteTaskHandler,
} from "./handlers/tasks";

const PORT = 3000;

// Register routes
addRoute("GET", "/tasks", getTasks);
addRoute("GET", /^\/tasks\/\d+$/, getTask);
addRoute("POST", "/tasks", postTask);
addRoute("PATCH", /^\/tasks\/\d+$/, patchTask);
addRoute("DELETE", /^\/tasks\/\d+$/, deleteTaskHandler);

// Create the server
const server = http.createServer((req, res) => {
  handleRequest(req, res);
});

server.listen(PORT, () => {
  console.log(`TaskFlow server running at http://localhost:${PORT}`);
});

export default server;
