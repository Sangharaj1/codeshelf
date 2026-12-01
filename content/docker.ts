import type { Course } from "@/lib/types";

export const docker: Course = {
  slug: "docker",
  title: "Docker & Deployment",
  glyph: "box",
  category: "Tools & Practice",
  level: "Beginner",
  blurb:
    "Package an app so it runs the same on your laptop, in CI and in production.",
  description:
    "Images, containers, Dockerfiles, Compose and deployment. Learn what a layer is, how to write a small and cache-friendly image, run a multi-service stack locally, and ship it without baking secrets into the build.",
  tags: ["docker", "containers", "deployment", "devops"],
  outcomes: [
    "Explain the difference between an image and a container and inspect both",
    "Write a multi-stage Dockerfile that runs as a non-root user",
    "Run an app with a database locally using Compose",
    "Push an image and deploy it with configuration kept out of the image",
  ],
  lessons: [
    {
      slug: "images-and-containers",
      title: "Images, containers and layers",
      minutes: 16,
      summary: "What is actually running, and how to look inside it.",
      content: `An **image** is an immutable, layered filesystem plus metadata: the command to run, environment defaults, working directory. A **container** is a process started from that image with its own isolated view of the filesystem, network and process tree.

Containers are not small virtual machines. There is no guest kernel: the container calls the host kernel, isolated by namespaces and limited by cgroups.

## Layers

Each instruction that changes the filesystem creates a layer, and layers are cached and shared between images:

~~~text
ubuntu:24.04                     ← base layer
apt-get install -y curl          ← layer 2
COPY package.json .              ← layer 3
RUN npm ci                       ← layer 4
COPY . .                         ← layer 5
~~~

Change one file in the last layer and only that layer is rebuilt — which is exactly why dependency installation goes before source copying.

## The commands you will use

~~~bash
docker pull node:22-alpine
docker run -d --name api -p 3000:3000 -e NODE_ENV=production my-api:1.0
docker ps
docker logs -f api
docker exec -it api sh
docker stats
docker rm -f api
~~~

- \`-p 3000:3000\` maps host port to container port. Without it, nothing outside can reach the app.
- \`-d\` detaches; without it the terminal is attached to stdout.
- \`docker exec\` opens a shell in the running container. Use it to inspect, not to fix — changes vanish when the container is replaced.

## Data does not survive

A container's writable layer is deleted with it. Anything that must persist goes in a volume:

~~~bash
docker run -v pgdata:/var/lib/postgresql/data postgres:16
~~~

## Images are built, not edited

You cannot change a running container's image. You change the Dockerfile, rebuild, and replace the container. That immutability is the point: the artifact you tested is byte-for-byte the artifact you ship.

~~~bash
docker history my-api:1.0      # layers and their sizes
docker inspect my-api:1.0      # entrypoint, env, ports
~~~

> A container is disposable; the image is the deliverable. If fixing production means editing a running container, you have lost reproducibility.

## What to notice

- An image is an immutable layered filesystem plus metadata; a container is a process started from that image.
- There is no guest kernel — namespaces isolate the view and cgroups limit the resources, but the container calls the host kernel.
- Order the Dockerfile so dependencies install before the source is copied, or every source edit reinstalls everything.
- A container's writable layer is deleted with the container, so anything that must persist belongs in a volume.

## Exercise

Run PostgreSQL in a container with a named volume, connect to it, create a table, then remove the container and start a new one from the same volume. Confirm the table survived. Then run \`docker history\` on an image you have built and identify which layer is the largest.`,
    },
    {
      slug: "dockerfile",
      title: "Writing a Dockerfile",
      minutes: 19,
      summary: "Small images, cached builds and a non-root user.",
      content: `A Dockerfile is a recipe read top to bottom. Each \`RUN\`, \`COPY\` and \`ADD\` creates a layer.

~~~dockerfile
# syntax=docker/dockerfile:1
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
~~~

## Why multi-stage

The build stage needs compilers, dev dependencies and source. The runtime needs the built output and production dependencies. A single-stage image ships all of it — often 1 GB instead of 150 MB, with a larger attack surface.

## Layer cache rules

1. Copy manifests and install dependencies **before** copying source. Editing one source file then does not reinstall everything.
2. Combine related \`RUN\` commands and clean up in the same layer: \`RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*\`.
3. Use \`.dockerignore\` to keep \`node_modules\`, \`.git\`, \`.env\` and build output out of the context. It makes builds faster and prevents secrets from entering the image.

~~~text
node_modules
.git
.env
dist
*.log
~~~

## CMD versus ENTRYPOINT

\`ENTRYPOINT\` is the executable; \`CMD\` supplies default arguments and is replaced by anything appended to \`docker run\`.

~~~dockerfile
ENTRYPOINT ["node", "dist/server.js"]
CMD ["--port", "3000"]
~~~

Prefer the exec form (\`["node", ...]\`) over the shell form: the process becomes PID 1 and receives \`SIGTERM\` directly, so graceful shutdown works.

## Run as non-root

Root in a container is still root against the kernel. Create or use an unprivileged user:

~~~dockerfile
RUN addgroup -S app && adduser -S app -G app
USER app
~~~

## Smaller and safer bases

\`alpine\` is tiny but uses musl, which breaks some native modules. \`-slim\` Debian images are a good compromise. Pin versions (\`node:22.11-alpine\`) so a rebuild next month does not silently change the runtime.

> The best Dockerfile is boring: pinned base, dependencies before source, multi-stage, non-root, an explicit healthcheck.

## What to notice

- Multi-stage builds keep compilers and dev dependencies out of the image that actually ships.
- Copy the manifests and run the install before \`COPY . .\`, which is what makes the layer cache survive a code edit.
- \`.dockerignore\` keeps \`node_modules\`, \`.git\` and \`.env\` out of the build context, which is faster and prevents secrets entering the image.
- The exec form makes the process PID 1 so it receives SIGTERM directly, and \`USER app\` stops it running as root.

## Exercise

Write a Dockerfile for a Python app with a \`requirements.txt\`. It must install dependencies in a cached layer, copy the source afterwards, run as a non-root user, and keep the final image under 200 MB. Then explain what changes in the build when you edit \`requirements.txt\` versus editing \`app.py\`.`,
    },
    {
      slug: "compose",
      title: "Multi-service apps with Compose",
      minutes: 17,
      summary: "App plus database plus cache, started with one command.",
      content: `Compose describes several containers as one application. It is the fastest way to get a realistic local environment.

~~~yaml
services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
      REDIS_URL: redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - ./src:/app/src

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      timeout: 3s
      retries: 10

  cache:
    image: redis:7-alpine

volumes:
  pgdata:
~~~

## Service names are hostnames

Inside the Compose network, \`db\` resolves to the database container. That is why the connection string says \`@db:5432\` and not \`localhost\`. On your host, \`localhost:5432\` only works if you published the port.

## depends_on does not wait for readiness

\`depends_on\` alone only starts containers in order; the database process may still be initialising. \`condition: service_healthy\` with a real healthcheck is what prevents "connection refused" on boot.

## Development versus production

The \`volumes\` bind mount is a development convenience: edit code on the host, the container sees it. In production, code must be inside the image — otherwise the artifact no longer describes what runs.

~~~bash
docker compose up -d
docker compose logs -f api
docker compose exec db psql -U app -d app
docker compose down            # keep volumes
docker compose down -v         # delete data too
~~~

## Environment files

\`env_file: .env\` keeps secrets out of the YAML. Commit \`.env.example\`, never \`.env\`.

> Compose is for development and small deployments. It has no scheduler, no rolling updates and no self-healing — those belong to the platform.

## What to notice

- Service names are hostnames on the Compose network, so the connection string says \`@db:5432\` while \`localhost\` would point at the app container itself.
- \`depends_on\` only orders the starts; \`condition: service_healthy\` is what waits for the database to accept connections.
- A bind mount is a development convenience — production code has to live inside the image.
- \`docker compose down\` keeps the named volumes while \`down -v\` deletes the data with them.

## Exercise

Write a Compose file for an API, Postgres and Redis. Add a healthcheck for Postgres, make the API wait for it, persist the database in a named volume, and load secrets from \`.env\`. Then explain what \`docker compose down\` deletes and what survives, and why the API's database host is \`db\` rather than \`localhost\`.`,
    },
    {
      slug: "deploy-and-secrets",
      title: "Shipping an image",
      minutes: 17,
      summary: "Registry, tags, configuration and a deploy you can roll back.",
      content: `## Build, tag, push

~~~bash
docker build -t ghcr.io/acme/api:1.4.2 .
docker push ghcr.io/acme/api:1.4.2
~~~

Tags are mutable, so never deploy \`latest\` to production: rollback becomes guesswork. Tag with the commit SHA or a semantic version, and keep \`latest\` as a convenience alias only.

## Configuration lives outside the image

The same image must run in staging and production. Everything that differs arrives as environment variables or mounted files.

~~~bash
docker run --env-file .env.production ghcr.io/acme/api:1.4.2
~~~

Never \`COPY .env\` into an image: layers are readable by anyone who can pull it, and deleting the file in a later layer does not remove it from history.

## Secrets

- Local: an env file that is gitignored.
- CI: the platform's secret store, injected at runtime.
- Kubernetes: Secrets or an external secret manager.
- Cloud: the provider's secret manager, fetched by the platform.

If a secret is ever committed, rotate it. Removing the commit does not remove the copy that was already pulled.

## Health and readiness

A liveness check answers "is this process wedged?" and restarts it. A readiness check answers "should traffic reach it?" and removes it from the load balancer during startup and shutdown.

~~~dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \\
  CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1))"
~~~

## Deploys that can fail safely

1. Build and tag once; deploy the same digest everywhere.
2. Run migrations that are backward compatible (add columns, backfill, then remove).
3. Roll out gradually, watching error rate and p95 latency.
4. Keep the previous image ready; rollback is a redeploy of the last known good tag.

## Logs

Write to stdout and stderr, one line per event, as JSON. Let the platform collect them. Logs inside the container filesystem die with the container.

~~~json
{"level":"info","msg":"request","method":"GET","path":"/courses","status":200,"ms":12}
~~~

> Immutable image, external configuration, meaningful healthcheck, rollback by tag. That is the whole deployment contract.

## What to notice

- Tag with the commit SHA or a version, because deploying \`latest\` turns rollback into guesswork.
- Everything that differs between environments arrives as configuration; the image itself stays identical.
- A liveness check restarts a wedged process while a readiness check decides whether traffic reaches it.
- Log to stdout as one JSON line per event, since anything written inside the container filesystem dies with it.

## Exercise

Describe the full path from a commit to a running container: build, tag, push, pull, start, healthcheck, traffic. Then explain what to do when you discover an API key was copied into an image layer three months ago, and why deleting it in a newer layer is not enough.`,
    },
  ],
};
