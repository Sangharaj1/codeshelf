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
    python: { next: "python-intermediate" },
    "python-intermediate": { before: ["python"], next: "sql" },
    sql: { before: ["python", "oop"], next: "dbms-theory" },
    dsa: { before: ["python"], next: "dsa-intermediate" },
    "dsa-intermediate": { before: ["dsa"], next: "dsa-advanced" },
    "dsa-advanced": { before: ["dsa-intermediate"], next: "oop" },
    git: { next: "linux-bash" },
    "linux-bash": { before: ["git"], next: "nodejs" },
    c: { next: "cpp" },
    cpp: { before: ["c"], next: "rust" },
    rust: { before: ["cpp"], next: "go" },
    go: { before: ["rust"] },
    java: { next: "kotlin" },
    kotlin: { before: ["java"], next: "android" },
    android: { before: ["kotlin"] },
    csharp: {},
    php: { next: "sql" },
    ruby: {},
    swift: {},
    "dbms-theory": { before: ["sql"], next: "operating-systems" },
    "operating-systems": { before: ["dbms-theory"], next: "networks" },
    networks: { before: ["operating-systems"], next: "system-design" },
    "system-design": { before: ["networks", "dbms-theory"] },
    oop: { before: ["dsa-advanced"], next: "sql" },
    docker: { before: ["linux-bash"], next: "projects" },
    "numpy-pandas": { before: ["python"], next: "statistics" },
    statistics: { before: ["numpy-pandas"], next: "machine-learning" },
    "machine-learning": { before: ["statistics"], next: "projects" },
    projects: { before: ["html-css", "docker"] },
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
