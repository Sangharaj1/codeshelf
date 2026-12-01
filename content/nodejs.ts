import type { Course } from "@/lib/types";

export const nodejs: Course = {
  slug: "nodejs",
  title: "Node.js & APIs",
  glyph: "node",
  category: "Web Development",
  level: "Intermediate",
  blurb:
    "Build the server side of the web in the language you already know.",
  description:
    "Node.js runs JavaScript outside the browser with non-blocking I/O. This course goes from modules and the event loop to a real HTTP API with Express, validation, environment configuration and deployment.",
  tags: ["backend", "api", "express", "javascript"],
  outcomes: [
    "Understand the event loop and non-blocking I/O",
    "Build a REST API with Express and middleware",
    "Validate input and return correct status codes",
    "Configure environments, log properly and deploy",
  ],
  lessons: [
    {
      slug: "runtime-and-modules",
      title: "The runtime and modules",
      minutes: 15,
      summary: "Event loop, npm and ES modules in Node.",
      content: `Node.js is a JavaScript runtime built on V8 with an event loop and non-blocking I/O. One thread handles many connections because waiting is delegated to the operating system.

## Setup

~~~bash
node --version
mkdir api && cd api
npm init -y
npm pkg set type=module
~~~

\`"type": "module"\` enables \`import\`/\`export\` instead of \`require\`.

## The event loop in one paragraph

Synchronous code runs to completion. Timers, I/O callbacks and promises are queued and run when the stack is empty. Never block the thread with a long loop or a synchronous file read in a server: every request waits.

~~~js
import { readFile } from "node:fs/promises";

// non-blocking: other requests are served while this reads
const text = await readFile("data.json", "utf8");
~~~

## Modules

~~~js
// math.js
export function add(a, b) {
  return a + b;
}
export const PI = 3.14159;

// app.js
import { add } from "./math.js";
~~~

Relative imports include the extension. Node also ships many built-in modules with the \`node:\` prefix: \`node:fs\`, \`node:path\`, \`node:http\`, \`node:crypto\`, \`node:stream\`.

## npm

~~~bash
npm install express
npm install -D nodemon
npm run dev
~~~

\`package.json\` scripts:

~~~json
{
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js",
    "test": "node --test"
  }
}
~~~

\`package-lock.json\` pins the dependency tree and must be committed. The \`node_modules\` folder never is.

## Environment variables

~~~js
const port = Number(process.env.PORT ?? 3000);
~~~

~~~bash
PORT=8080 node src/server.js
~~~

Secrets belong in a git-ignored \`.env\` file, loaded with \`node --env-file=.env\` (Node 20+) or the \`dotenv\` package.

## A bare HTTP server

~~~js
import { createServer } from "node:http";

createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ ok: true, path: req.url }));
}).listen(3000, () => console.log("http://localhost:3000"));
~~~

Express wraps this with routing and middleware — but this is what it wraps.

> If a function has a \`Sync\` suffix and you are inside a request handler, stop and find the async version.

## What to notice

- \`"type": "module"\` turns on \`import\`/\`export\`, and relative imports must include the file extension.
- Any function with a \`Sync\` suffix blocks the single thread, so every other request waits behind it.
- \`package-lock.json\` pins the tree and is committed; \`node_modules\` never is.
- \`process.env.PORT ?? 3000\` plus \`node --env-file=.env\` keeps configuration out of the source and secrets out of git.

## Exercise

Write a script that reads a JSON file, doubles every numeric value, writes the result to a new file, and reports how long it took using \`node:perf_hooks\`.`,
    },
    {
      slug: "express-api",
      title: "Building an API with Express",
      minutes: 20,
      summary: "Routing, middleware, validation and status codes.",
      content: `## A working server

~~~js
import express from "express";

const app = express();
app.use(express.json());

const courses = [
  { id: 1, title: "Python", level: "beginner" },
  { id: 2, title: "Rust", level: "advanced" },
];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "id must be an integer" });
  }
  const course = courses.find((c) => c.id === id);
  if (!course) return res.status(404).json({ error: "not found" });
  res.json(course);
});

app.post("/api/courses", (req, res) => {
  const { title, level } = req.body ?? {};
  if (typeof title !== "string" || title.trim().length < 2) {
    return res.status(422).json({ error: "title is required" });
  }
  if (!["beginner", "intermediate", "advanced"].includes(level)) {
    return res.status(422).json({ error: "invalid level" });
  }
  const course = { id: courses.length + 1, title: title.trim(), level };
  courses.push(course);
  res.status(201).location("/api/courses/" + course.id).json(course);
});

app.listen(3000, () => console.log("listening on 3000"));
~~~

## Middleware

Middleware functions receive \`(req, res, next)\` and can end the request or pass it along.

~~~js
app.use((req, res, next) => {
  const started = performance.now();
  res.on("finish", () => {
    console.log(req.method, req.url, res.statusCode, Math.round(performance.now() - started) + "ms");
  });
  next();
});

function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token !== process.env.API_TOKEN) {
    return res.status(401).json({ error: "unauthorized" });
  }
  next();
}

app.delete("/api/courses/:id", requireAuth, (req, res) => {
  // ...
});
~~~

Order matters: body parsing, logging and auth all run in registration order.

## Status codes that mean something

- \`200\` success with a body, \`201\` created (with \`Location\`)
- \`204\` success, no body (deletes)
- \`400\` malformed request, \`401\` not authenticated, \`403\` authenticated but not allowed
- \`404\` missing, \`409\` conflict, \`422\` validation failed
- \`500\` your bug — never for bad client input

## Errors

~~~js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: "server error" });
});
~~~

The four-argument handler is Express's error middleware. Async handlers need \`next(err)\` or a wrapper, because thrown rejections are not caught automatically.

> Return the same error shape from every endpoint. A client should be able to display \`error\` without guessing which route failed.

## What to notice

- Middleware runs in registration order, so \`express.json()\` and auth must be registered before the routes that need them.
- \`return res.status(...).json(...)\` ends the handler; a missing \`return\` lets the rest of the function run and throws \`ERR_HTTP_HEADERS_SENT\`.
- Status codes carry the meaning: \`201\` with \`Location\` for creation, \`422\` for validation, \`401\` for no identity and \`403\` for no permission, \`204\` for a delete.
- The four-argument middleware is the only error handler Express recognises, and async throws reach it only through \`next(err)\`.

## Exercise

Add \`PUT /api/courses/:id\` with validation, a 404 for unknown ids and a 204 response, then write three requests in a REST client and check every status code.`,
    },
    {
      slug: "data-and-structure",
      title: "Persistence and project structure",
      minutes: 18,
      summary: "Layers, a database client, and code that survives growth.",
      content: `## Separate the layers

~~~
src/
  server.js       starts the HTTP server
  app.js          express app, middleware, routes mounted
  routes/         HTTP details: parse params, set status
  services/       business rules
  db/             queries, migrations, connection
~~~

Routes translate HTTP into calls; services hold logic and know nothing about \`req\`/\`res\`. That is what makes them testable.

~~~js
// services/courses.js
export async function listCourses({ level } = {}) {
  const rows = level
    ? await db.query("SELECT * FROM courses WHERE level = $1", [level])
    : await db.query("SELECT * FROM courses");
  return rows;
}

// routes/courses.js
router.get("/", async (req, res, next) => {
  try {
    const courses = await listCourses({ level: req.query.level });
    res.json(courses);
  } catch (error) {
    next(error);
  }
});
~~~

## Talking to a database

Use a client with parameterised queries. Template literals into SQL are an injection hole.

~~~js
import pg from "pg";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const { rows } = await pool.query(
  "SELECT id, title FROM courses WHERE level = $1 LIMIT $2",
  [level, 20]
);
~~~

Connection pooling matters: opening a connection per request will exhaust the server under load.

## Concurrency traps

- One shared mutable object per process is not shared across instances — use the database or Redis for state.
- \`Promise.all\` on an unbounded list will open thousands of connections; batch it.
- \`await\` inside \`forEach\` does nothing useful. Use \`for...of\` or \`Promise.all(items.map(...))\`.

## Health and shutdown

~~~js
app.get("/health", (req, res) => res.json({ ok: true }));

process.on("SIGTERM", async () => {
  server.close();
  await pool.end();
  process.exit(0);
});
~~~

Platforms send SIGTERM before killing a container; closing the pool prevents dropped queries.

> Make every route depend on injected services rather than importing a database at module scope. Tests then run without a database, and swapping storage becomes a config change.

## What to notice

- Routes translate HTTP; services hold the rules and never touch \`req\` or \`res\`, which is exactly what makes them testable.
- Values reach SQL as bound parameters — a template literal in a query is an injection hole.
- \`await\` inside \`forEach\` returns immediately; use \`for...of\` or \`Promise.all(items.map(...))\`.
- One pool per process, closed on \`SIGTERM\`, otherwise a burst of requests exhausts the database connections.

## Exercise

Refactor a single-file API into app, routes and services, move queries into a repository module, and add a health endpoint. Write one test that exercises a service with a fake repository.`,
    },
    {
      slug: "deploy-and-operate",
      title: "Deploy, log and secure",
      minutes: 16,
      summary: "What production actually requires from a Node service.",
      content: `## Deployment basics

~~~json
{
  "scripts": {
    "start": "node src/server.js"
  },
  "engines": {
    "node": ">=20"
  }
}
~~~

Listen on \`process.env.PORT\` and bind \`0.0.0.0\` in containers. Most platforms build, start the process and route traffic to that port.

Free hosting tiers for Node APIs: Vercel (serverless functions), Render, Railway, Fly.io. A serverless function has a request timeout and no persistent memory; long jobs belong in a queue.

## Environment configuration

~~~js
const required = ["DATABASE_URL", "API_TOKEN"];
for (const key of required) {
  if (!process.env[key]) {
    console.error("missing env var:", key);
    process.exit(1);
  }
}
~~~

Fail at startup, not on the first request. Never commit \`.env\`; provide the values in the platform dashboard.

## Logging

~~~js
console.info(JSON.stringify({
  level: "info",
  msg: "course.created",
  courseId: course.id,
  durationMs,
}));
~~~

Structured JSON lines are searchable by any log platform. Never log passwords, tokens or full request bodies containing them.

## Security checklist

- Validate and bound every input; reject unknown fields.
- Parameterised SQL only.
- Rate-limit auth and write endpoints.
- Set security headers (\`helmet\`) and a strict CORS allow-list.
- Keep dependencies updated; run \`npm audit\` in CI.
- Return generic 500 messages; log the detail server-side.

## Graceful failure

~~~js
setTimeout(() => {
  throw new Error("unhandled");
}, 0);

process.on("unhandledRejection", (reason) => {
  console.error("unhandled rejection", reason);
  process.exit(1);
});
~~~

Crash fast on unknown errors and let the platform restart you. A process in an unknown state serving traffic is worse than a restart.

> Deploy early. A working API at a real URL teaches more about caching, environment variables and timeouts than a week of local development.

## What to notice

- Listen on \`process.env.PORT\` and bind \`0.0.0.0\` inside a container, since the platform routes to that interface.
- Check every required environment variable at startup and exit, rather than failing on the first request that needs it.
- Log structured JSON lines without tokens or full request bodies, and run \`npm audit\` in CI.
- An unhandled rejection should crash the process so the platform restarts it, instead of serving traffic from an unknown state.

## Exercise

Deploy the course API to a free host with a Postgres add-on, set the environment variables in the dashboard, and verify the health endpoint and one CRUD flow against the live URL.`,
    },
  ],
};
