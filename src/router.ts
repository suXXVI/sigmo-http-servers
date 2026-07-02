import { IncomingMessage, ServerResponse } from "http";

type Handler = (req: IncomingMessage, res: ServerResponse) => void;

interface Route {
  method: string;
  path: string | RegExp;
  handler: Handler;
}

const routes: Route[] = [];

export function addRoute(
  method: string,
  path: string | RegExp,
  handler: Handler
): void {
  routes.push({ method: method.toUpperCase(), path, handler });
}

export function handleRequest(
  req: IncomingMessage,
  res: ServerResponse
): void {
  const method = req.method?.toUpperCase() ?? "";
  const url = req.url ?? "/";

  // Strip query strings for matching
  const pathname = url.split("?")[0];

  for (const route of routes) {
    const pathMatch =
      route.path instanceof RegExp
        ? route.path.test(pathname)
        : route.path === pathname;

    if (route.method === method && pathMatch) {
      route.handler(req, res);
      return;
    }
  }

  // No route matched
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
}
