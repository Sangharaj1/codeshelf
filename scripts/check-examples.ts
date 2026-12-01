/**
 * Runs every ~~~python block in a course's lessons.
 * Usage: bun scripts/check-examples.ts [course-slug] [python-command]
 * Defaults to the dsa course and `py -3`.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { courses } from "@/lib/courses";

const slug = process.argv[2] ?? "dsa";
const python = process.argv[3] ?? "py";
const pythonArgs = python === "py" ? ["-3"] : [];

const course = courses.find((item) => item.slug === slug);
if (!course) {
  console.error(`No course with slug "${slug}"`);
  process.exit(1);
}

const dir = mkdtempSync(join(tmpdir(), "codeshelf-examples-"));
let total = 0;
let failed = 0;

for (const lesson of course.lessons) {
  const pattern = /~~~python\n([\s\S]*?)~~~/g;
  let index = 0;
  for (const match of lesson.content.matchAll(pattern)) {
    index += 1;
    total += 1;
    const file = join(dir, `${lesson.slug}-${index}.py`);
    writeFileSync(file, match[1], "utf8");
    const run = spawnSync(python, [...pythonArgs, file], {
      encoding: "utf8",
      timeout: 60_000,
    });
    if (run.status !== 0) {
      failed += 1;
      console.log(`FAIL ${lesson.slug} example ${index}`);
      const output = `${run.stdout ?? ""}${run.stderr ?? ""}`.trim();
      console.log(output.split("\n").slice(-8).join("\n"));
    }
  }
}

rmSync(dir, { recursive: true, force: true });
console.log(`${total} python examples in ${course.title}, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
