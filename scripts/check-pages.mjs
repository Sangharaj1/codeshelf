/**
 * Runs after `next build`. Serves the production build on loopback, then
 * compares the homepage counters with /courses, which renders the same data
 * on every request. A stale prerender or a hardcoded counter fails the build.
 */
import { spawn } from "node:child_process";
import { join } from "node:path";

const PORT = Number(process.env.CHECK_PORT ?? 4319);
const BASE = `http://127.0.0.1:${PORT}`;
const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");

const server = spawn(
  process.execPath,
  [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"],
  { cwd: process.cwd(), stdio: ["ignore", "pipe", "pipe"] },
);

let output = "";
server.stdout.on("data", (chunk) => {
  output += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

function stopServer() {
  if (server.exitCode !== null) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], {
      stdio: "ignore",
    });
  } else {
    server.kill("SIGTERM");
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/courses`, { cache: "no-store" });
      if (response.ok) return;
    } catch {
      // Not listening yet.
    }
    await sleep(500);
  }
  throw new Error(`next start did not answer on ${BASE}\n${output}`);
}

function readCount(html, pattern, label) {
  const match = html.match(pattern);
  if (!match) throw new Error(`Could not find ${label} in the rendered page`);
  return Number(match[1]);
}

let failed = false;

try {
  await waitForServer();

  const home = (await (await fetch(`${BASE}/`, { cache: "no-store" })).text())
    .replace(/<!--.*?-->/g, "");
  const catalogRaw = await (
    await fetch(`${BASE}/courses`, { cache: "no-store" })
  ).text();
  // React separates adjacent text nodes with comments, so flatten the prose
  // before looking for "33 courses and 160 lessons".
  const catalog = catalogRaw
    .replace(/<!--.*?-->/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ");

  const homeCourses = readCount(
    home,
    /data-stat="courses">(\d+)</,
    "the homepage course count",
  );
  const homeLessons = readCount(
    home,
    /data-stat="lessons">(\d+)</,
    "the homepage lesson count",
  );
  const catalogCourses = readCount(
    catalog,
    /(\d+) courses and/,
    "the catalogue course count",
  );
  const catalogLessons = readCount(
    catalog,
    /courses and (\d+) lessons/,
    "the catalogue lesson count",
  );

  console.log(
    `homepage: ${homeCourses} courses / ${homeLessons} lessons; catalogue: ${catalogCourses} / ${catalogLessons}`,
  );

  if (homeCourses !== catalogCourses || homeLessons !== catalogLessons) {
    console.error(
      "Homepage counts do not match the live course data. Check that app/page.tsx uses stats and is not prerendered.",
    );
    failed = true;
  }

  const pythonPage = (
    await (await fetch(`${BASE}/courses/python`, { cache: "no-store" })).text()
  ).replace(/<!--.*?-->/g, "");
  const homePythonLessons = readCount(
    home,
    /href="\/courses\/python"[\s\S]{0,400}?(\d+) lessons/,
    "the Python lesson count on the homepage",
  );
  const pythonPageLessons = readCount(
    pythonPage,
    /(\d+) lessons/,
    "the Python lesson count on its course page",
  );
  console.log(
    `python: ${homePythonLessons} lessons on the homepage, ${pythonPageLessons} on its page`,
  );
  if (homePythonLessons !== pythonPageLessons) {
    console.error(
      "The Python card and its course page disagree, so one of them is stale.",
    );
    failed = true;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  failed = true;
} finally {
  stopServer();
}

process.exit(failed ? 1 : 0);
