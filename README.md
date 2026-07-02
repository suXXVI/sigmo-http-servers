# TaskFlow — HTTP Servers in TypeScript

Starter repository for the **Sigmo HTTP Servers in TypeScript** course. You'll build a task management REST API from scratch using pure Node.js and TypeScript — no frameworks.

## Before You Start

This repository contains a placeholder you'll need to replace:

| Placeholder | What to replace it with |
|-------------|------------------------|
| `YOUR_USERNAME` | Your GitHub username |

You'll be instructed when to replace it during the course lessons.

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v20 or higher
- npm (comes with Node.js)

### Install and Run

```bash
git clone https://github.com/YOUR_USERNAME/sigmo-http-servers
cd sigmo-http-servers
npm install
npm run build
npm start
```

The server runs at `http://localhost:3000`.

### Development Mode

To watch for changes and auto-restart:

```bash
npm run dev
```

### Run Tests

```bash
npm run build
npm test
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks/:id` | Get a single task |
| `POST` | `/tasks` | Create a new task |
| `PATCH` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

## Project Structure

```
sigmo-http-servers/
├── src/
│   ├── handlers/
│   │   └── tasks.ts       # Route handler functions
│   ├── types/
│   │   └── task.ts        # TypeScript types and interfaces
│   ├── router.ts          # Simple request router
│   ├── server.ts          # HTTP server entry point
│   └── store.ts           # In-memory task store
├── tests/
│   └── store.test.js      # Unit tests for the task store
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Course

This repository is part of the **Sigmo** learning platform. Follow along at [sigmo.com](https://sigmo.com).
