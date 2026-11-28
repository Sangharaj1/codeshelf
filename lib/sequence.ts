import type { Course } from "./types";
import { getCourse } from "./courses";

/**
 * A light learning order across the library. `before` feeds the
 * "Before this course" panel, `next` feeds the "Next course" button.
 */
export const courseSequence: Record<string, { before?: string[]; next?: string }> =
  {
    "html-css": { next: "javascript" },
    javascript: { before: ["html-css"], next: "react" },
    react: { before: ["javascript"], next: "typescript" },
    typescript: { before: ["javascript", "react"], next: "nodejs" },
    nodejs: { before: ["javascript"], next: "sql" },
    python: { next: "sql" },
    sql: { before: ["python"], next: "dsa" },
    dsa: { before: ["python"], next: "git" },
    git: { next: "linux-bash" },
    "linux-bash": { before: ["git"], next: "nodejs" },
    c: { next: "cpp" },
    cpp: { before: ["c"], next: "rust" },
    rust: { before: ["cpp"], next: "go" },
    go: { before: ["rust"] },
    java: { next: "kotlin" },
    kotlin: { before: ["java"] },
    csharp: {},
    php: { next: "sql" },
    ruby: {},
    swift: {},
  };

export function prerequisitesOf(slug: string): Course[] {
  const entry = courseSequence[slug];
  if (!entry?.before) return [];
  return entry.before
    .map((item) => getCourse(item))
    .filter((course): course is Course => Boolean(course));
}

export function nextCourseOf(slug: string): Course | undefined {
  const entry = courseSequence[slug];
  return entry?.next ? getCourse(entry.next) : undefined;
}
