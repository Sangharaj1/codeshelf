import type { Course, Lesson } from "./types";

export type CourseChapter = {
  title: string;
  lessons: Lesson[];
};

/**
 * Chapters group a course's lessons into the units a reader actually studies.
 * They only reference lesson slugs, so lesson content stays the single source
 * of truth and the build check can verify nothing is left out.
 */
export const chaptersByCourse: Record<string, { title: string; lessons: string[] }[]> = {
  python: [
    { title: "Getting started", lessons: ["getting-started", "values-and-types"] },
    {
      title: "Control flow and functions",
      lessons: ["control-flow-and-functions"],
    },
    {
      title: "Working with data",
      lessons: [
        "collections-and-comprehensions",
        "strings-and-text",
        "classes-and-objects",
      ],
    },
    {
      title: "Real programs",
      lessons: [
        "files-errors-and-modules",
        "testing-and-debugging",
        "standard-library-tour",
      ],
    },
    { title: "Build: expense tracker", lessons: ["project-expense-tracker"] },
  ],
  "python-intermediate": [
    {
      title: "Language depth",
      lessons: [
        "iterators-and-generators",
        "closures-and-decorators",
        "context-managers",
        "type-hints",
        "functional-toolkit",
      ],
    },
    {
      title: "Packaging and APIs",
      lessons: ["modules-and-packaging", "http-and-apis"],
    },
    { title: "Concurrency", lessons: ["threads-and-processes", "asyncio"] },
    { title: "Testing and data", lessons: ["testing-with-pytest", "sqlite3"] },
    { title: "Build: task manager", lessons: ["project-task-manager"] },
  ],
  javascript: [
    {
      title: "Foundations",
      lessons: ["running-javascript", "functions-and-scope"],
    },
    {
      title: "Data and the page",
      lessons: ["arrays-and-objects", "the-dom"],
    },
    { title: "Asynchronous JavaScript", lessons: ["async-javascript"] },
  ],
  typescript: [
    {
      title: "Foundations",
      lessons: ["why-typescript", "types-and-interfaces"],
    },
    { title: "Going deeper", lessons: ["generics", "typescript-in-practice"] },
  ],
  java: [
    {
      title: "Foundations",
      lessons: ["getting-started", "types-and-classes"],
    },
    { title: "Collections", lessons: ["collections-and-streams"] },
    { title: "Robust programs", lessons: ["exceptions-and-project"] },
  ],
  c: [
    { title: "Foundations", lessons: ["compilation", "types-and-io"] },
    { title: "Memory", lessons: ["pointers", "memory-and-structs"] },
  ],
  cpp: [
    {
      title: "Foundations",
      lessons: ["getting-started", "classes-and-raii"],
    },
    { title: "Standard library", lessons: ["stl"] },
    { title: "Modern C++", lessons: ["modern-cpp"] },
  ],
  csharp: [
    { title: "Getting set up", lessons: ["dotnet-setup"] },
    { title: "Objects and data", lessons: ["classes-and-records", "linq"] },
    { title: "Async", lessons: ["async-await"] },
  ],
  go: [
    { title: "Foundations", lessons: ["getting-started"] },
    {
      title: "Types and interfaces",
      lessons: ["structs-and-methods", "interfaces-and-errors"],
    },
    { title: "Concurrency", lessons: ["goroutines"] },
  ],
  rust: [
    { title: "Cargo", lessons: ["cargo-setup"] },
    { title: "Ownership", lessons: ["ownership"] },
    {
      title: "Data and errors",
      lessons: ["structs-enums-match", "errors-and-traits"],
    },
  ],
  php: [
    {
      title: "Foundations",
      lessons: ["getting-started", "arrays-and-functions"],
    },
    { title: "Web", lessons: ["forms-and-databases"] },
    { title: "Projects", lessons: ["composer-and-structure"] },
  ],
  ruby: [
    {
      title: "Foundations",
      lessons: ["getting-started", "blocks-and-enumerables"],
    },
    { title: "Objects", lessons: ["classes-and-modules"] },
    { title: "Ecosystem", lessons: ["gems-and-rails"] },
  ],
  kotlin: [
    {
      title: "Foundations",
      lessons: ["getting-started", "null-safety-and-classes"],
    },
    { title: "Collections", lessons: ["collections"] },
    { title: "Coroutines", lessons: ["coroutines"] },
  ],
  swift: [
    {
      title: "Foundations",
      lessons: ["getting-started", "optionals-and-types"],
    },
    { title: "Collections", lessons: ["collections"] },
    { title: "SwiftUI", lessons: ["swiftui"] },
  ],
  "html-css": [
    { title: "Structure", lessons: ["semantic-html"] },
    { title: "Layout", lessons: ["css-and-box-model", "flexbox-and-grid"] },
    { title: "Responsive design", lessons: ["responsive-and-forms"] },
  ],
  react: [
    { title: "Components", lessons: ["components-and-jsx"] },
    { title: "Interactivity", lessons: ["state-and-events"] },
    { title: "Data", lessons: ["effects-and-data"] },
    { title: "Structure", lessons: ["structure-and-rules"] },
  ],
  nodejs: [
    { title: "Runtime", lessons: ["runtime-and-modules"] },
    { title: "APIs", lessons: ["express-api"] },
    { title: "Data", lessons: ["data-and-structure"] },
    { title: "Production", lessons: ["deploy-and-operate"] },
  ],
  sql: [
    { title: "Querying", lessons: ["select-basics", "joins"] },
    { title: "Aggregation", lessons: ["aggregation"] },
    { title: "Schema design", lessons: ["schema-and-indexes"] },
  ],
  dsa: [
    { title: "Analysis", lessons: ["complexity"] },
    { title: "Arrays and strings", lessons: ["arrays-and-two-pointers", "strings"] },
    {
      title: "Recursion and search",
      lessons: ["recursion", "basic-math", "binary-search"],
    },
    {
      title: "Sorting and structures",
      lessons: ["sorting", "hashing-and-stacks", "trees-and-graphs"],
    },
    { title: "Practice", lessons: ["project-practice-set"] },
  ],
  "dsa-intermediate": [
    {
      title: "Array patterns",
      lessons: ["hashing-in-depth", "prefix-sums", "sliding-window"],
    },
    {
      title: "Linear structures",
      lessons: ["stacks-in-depth", "queues-and-deques", "linked-lists"],
    },
    {
      title: "Trees and heaps",
      lessons: ["binary-trees", "binary-search-trees", "heaps"],
    },
    { title: "Graphs", lessons: ["graphs-basics", "bfs-dfs"] },
    { title: "Practice", lessons: ["project-practice-set"] },
  ],
  "dsa-advanced": [
    { title: "Strategy", lessons: ["backtracking", "greedy"] },
    {
      title: "Dynamic programming",
      lessons: [
        "dp-thinking",
        "dp-one-dimensional",
        "dp-two-dimensional",
        "knapsack",
        "lis-lcs",
      ],
    },
    {
      title: "Advanced structures",
      lessons: ["tries", "union-find", "dijkstra-and-topological"],
    },
    { title: "Bit manipulation", lessons: ["bit-manipulation"] },
    { title: "Practice", lessons: ["project-interview-set"] },
  ],
  git: [
    { title: "Everyday git", lessons: ["basics", "branching"] },
    { title: "Collaboration", lessons: ["remotes-and-prs"] },
    { title: "Recovery", lessons: ["undo"] },
  ],
  "linux-bash": [
    { title: "The filesystem", lessons: ["filesystem"] },
    { title: "Permissions and processes", lessons: ["permissions-and-processes"] },
    { title: "Text processing", lessons: ["pipes-and-text"] },
    { title: "Scripting", lessons: ["scripting"] },
  ],
  "dbms-theory": [
    { title: "Modeling", lessons: ["relational-model", "normalization"] },
    {
      title: "Correctness and storage",
      lessons: ["transactions-acid", "storage-and-indexes"],
    },
  ],
  "operating-systems": [
    { title: "Processes", lessons: ["processes-and-threads", "scheduling"] },
    { title: "Memory and I/O", lessons: ["memory-and-paging", "deadlock-and-io"] },
  ],
  networks: [
    { title: "How the web works", lessons: ["how-requests-travel", "http-and-tls"] },
    { title: "Transport", lessons: ["tcp-vs-udp"] },
    { title: "Debugging", lessons: ["debugging-networks"] },
  ],
  oop: [
    {
      title: "Objects",
      lessons: ["classes-and-objects", "encapsulation-and-invariants"],
    },
    {
      title: "Reuse",
      lessons: ["inheritance-and-polymorphism", "composition-and-solid"],
    },
  ],
  "system-design": [
    { title: "Scaling", lessons: ["scaling-basics"] },
    { title: "Caching", lessons: ["caching"] },
    { title: "Async work", lessons: ["queues-and-async"] },
    { title: "Data at scale", lessons: ["databases-at-scale"] },
  ],
  docker: [
    { title: "Containers", lessons: ["images-and-containers", "dockerfile"] },
    { title: "Compose", lessons: ["compose"] },
    { title: "Production", lessons: ["deploy-and-secrets"] },
  ],
  android: [
    {
      title: "Setup and Kotlin",
      lessons: ["kotlin-for-android", "android-anatomy"],
    },
    { title: "Compose UI", lessons: ["compose-ui"] },
    { title: "State", lessons: ["state-and-navigation"] },
  ],
  "numpy-pandas": [
    { title: "NumPy", lessons: ["numpy-arrays"] },
    { title: "Pandas", lessons: ["pandas-basics", "grouping-and-joins"] },
    { title: "Analysis", lessons: ["cleaning-and-analysis"] },
  ],
  statistics: [
    {
      title: "Describing data",
      lessons: ["describing-data", "sampling-and-clt"],
    },
    { title: "Inference", lessons: ["hypothesis-tests"] },
    { title: "Relationships", lessons: ["correlation-and-regression"] },
  ],
  "machine-learning": [
    { title: "Foundations", lessons: ["what-ml-is"] },
    { title: "Models", lessons: ["regression", "classification"] },
    { title: "Evaluation", lessons: ["overfitting-and-evaluation"] },
  ],
  projects: [
    { title: "Scope", lessons: ["scoping-a-project"] },
    { title: "Build", lessons: ["building-it"] },
    { title: "Ship", lessons: ["shipping-and-writing-up"] },
  ],
};

/**
 * Resolve a course's chapters to lesson objects. Lessons missing from the map
 * (or a course without one) fall back to a single list, so a lesson can never
 * disappear from the sidebar.
 */
export function chaptersOf(course: Course): CourseChapter[] {
  const plan = chaptersByCourse[course.slug];
  const bySlug = new Map(course.lessons.map((lesson) => [lesson.slug, lesson]));
  if (!plan) return [{ title: course.title, lessons: course.lessons }];

  const covered = new Set<string>();
  const groups = plan.map((chapter) => {
    const lessons: Lesson[] = [];
    for (const slug of chapter.lessons) {
      const lesson = bySlug.get(slug);
      if (!lesson || covered.has(slug)) continue;
      covered.add(slug);
      lessons.push(lesson);
    }
    return { title: chapter.title, lessons };
  });

  const rest = course.lessons.filter((lesson) => !covered.has(lesson.slug));
  if (rest.length) groups.push({ title: "More lessons", lessons: rest });

  return groups.filter((chapter) => chapter.lessons.length > 0);
}
