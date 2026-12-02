import { getCourse } from "./courses";
import type { Course } from "./types";

export type PathStep = {
  title: string;
  detail: string;
  /** Course slugs that satisfy this step; more than one means "either one". */
  courses?: string[];
  /** Set when the course for this step does not exist yet. */
  soon?: string;
};

export type LearningPath = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  audience: string;
  outcome: string;
  glyph: string;
  steps: PathStep[];
};

export const paths: LearningPath[] = [
  {
    slug: "frontend",
    title: "Frontend Developer",
    tagline: "Markup, JavaScript, React and TypeScript — the browser stack.",
    summary:
      "Start from plain HTML and CSS, add JavaScript, learn the tooling every team expects, then build interfaces in React with TypeScript.",
    audience: "People who want to build what users see and click.",
    outcome:
      "You can build a responsive, accessible interface with React and typed data, and ship it from a Git repository.",
    glyph: "</>",
    steps: [
      {
        title: "HTML & CSS foundations",
        detail:
          "Semantic markup, the box model, flexbox, grid and responsive layout. Everything else sits on this.",
        courses: ["html-css"],
      },
      {
        title: "JavaScript, properly",
        detail:
          "Values, scope, arrays, async and the DOM. The language the browser runs, without the framework hiding it.",
        courses: ["javascript"],
      },
      {
        title: "Version control with Git",
        detail:
          "Commits, branches, merges and pull requests — the workflow you will use every working day.",
        courses: ["git"],
      },
      {
        title: "React",
        detail:
          "Components, state, effects and data fetching. Think in UI as a function of state.",
        courses: ["react"],
      },
      {
        title: "TypeScript",
        detail:
          "Types, unions and generics so refactors stop being scary and bugs surface in the editor.",
        courses: ["typescript"],
      },
      {
        title: "Ship a real project",
        detail:
          "A deployed portfolio project: repository, README, live URL and a short write-up of the decisions you made.",
        courses: ["projects"],
      },
    ],
  },
  {
    slug: "backend",
    title: "Backend Developer",
    tagline: "A language, SQL, APIs, the shell and containers.",
    summary:
      "Pick Python or JavaScript, learn to model data in SQL, expose it through an HTTP API, then run it on a server you understand.",
    audience: "People who want to build the server side: data, APIs and deployment.",
    outcome:
      "You can design a schema, build a validated API, debug it on a Linux host and containerise the result.",
    glyph: "{ }",
    steps: [
      {
        title: "Pick your language",
        detail:
          "Python and JavaScript are both first-class backend languages here. Choose one and finish it; either satisfies this step.",
        courses: ["python", "javascript"],
      },
      {
        title: "SQL & data modelling",
        detail:
          "SELECT, joins, aggregation, schema design and indexes. Most backend bugs are data bugs.",
        courses: ["sql"],
      },
      {
        title: "Node.js & APIs",
        detail:
          "The request/response cycle, routing, validation, status codes and a layered codebase.",
        courses: ["nodejs"],
      },
      {
        title: "Linux & Bash",
        detail:
          "Files, permissions, processes, logs and the pipes you need when something breaks in production.",
        courses: ["linux-bash"],
      },
      {
        title: "Git workflow",
        detail: "Branching, reviews and recovering from mistakes without panic.",
        courses: ["git"],
      },
      {
        title: "Docker & deployment",
        detail:
          "Images, containers, compose and environment configuration so the app runs the same everywhere.",
        courses: ["docker"],
      },
    ],
  },
  {
    slug: "interview-prep",
    title: "Interview & Placement Prep",
    tagline: "The topics placement rounds actually ask about.",
    summary:
      "One language done properly, then data structures, the CS fundamentals and enough system design to hold a technical conversation.",
    audience:
      "Students and career switchers preparing for internships and placement drives.",
    outcome:
      "You can solve common coding questions, explain complexity, and answer the OOP, DBMS, OS and networking questions that follow.",
    glyph: "O(n)",
    steps: [
      {
        title: "One language, deeply",
        detail:
          "Interviewers expect fluency in one language. Pick Python, Java or JavaScript and finish the course.",
        courses: ["python", "java", "javascript"],
      },
      {
        title: "Data structures & algorithms",
        detail:
          "Arrays, hashing, stacks, trees, graphs and complexity. The core of every coding round.",
        courses: ["dsa"],
      },
      {
        title: "DSA — intermediate patterns",
        detail:
          "Prefix sums, deeper windows, monotonic stacks and deques, linked lists, trees, heaps and graph traversal.",
        courses: ["dsa-intermediate"],
      },
      {
        title: "DSA — advanced patterns",
        detail:
          "Backtracking, greedy, dynamic programming, tries, union-find and weighted graphs — the patterns that separate a working answer from a fast one.",
        courses: ["dsa-advanced"],
      },
      {
        title: "OOP concepts",
        detail:
          "Classes, inheritance, composition, interfaces and the SOLID questions that follow the coding round.",
        courses: ["oop"],
      },
      {
        title: "SQL practice",
        detail: "Joins, aggregation and query writing — the SQL round in practice.",
        courses: ["sql"],
      },
      {
        title: "DBMS theory",
        detail:
          "Keys, normalisation, transactions, isolation and storage — the theory questions that follow the SQL round.",
        courses: ["dbms-theory"],
      },
      {
        title: "Operating systems",
        detail: "Processes, threads, scheduling, memory and deadlock.",
        courses: ["operating-systems"],
      },
      {
        title: "Computer networks",
        detail: "TCP/IP, HTTP, DNS, TLS and what happens between typing a URL and seeing a page.",
        courses: ["networks"],
      },
      {
        title: "System design basics",
        detail:
          "Caching, load balancing, queues and database scaling — enough for a fresher design discussion.",
        courses: ["system-design"],
      },
    ],
  },
  {
    slug: "android",
    title: "Android Developer",
    tagline: "Kotlin first, then the Android platform.",
    summary:
      "Learn Java or Kotlin properly — Kotlin is the modern default — then move into Android fundamentals: activities, Compose and app architecture.",
    audience: "People who want to build and publish Android apps.",
    outcome:
      "You can write idiomatic Kotlin and understand how an Android app is structured.",
    glyph: "droid",
    steps: [
      {
        title: "Java or Kotlin",
        detail:
          "Kotlin is the recommended starting point for new Android work; Java is still everywhere in existing codebases.",
        courses: ["kotlin", "java"],
      },
      {
        title: "Android fundamentals",
        detail:
          "Activities, the manifest, Jetpack Compose, state, navigation and the app lifecycle.",
        courses: ["android"],
      },
    ],
  },
  {
    slug: "data-ml",
    title: "Data & ML",
    tagline: "Python, dataframes, SQL, statistics and models.",
    summary:
      "Start with Python, get comfortable moving data around, then add the statistics that make a model's results meaningful.",
    audience: "Analysts, students and developers moving toward data work.",
    outcome:
      "You can clean and query real data in Python and SQL, and explain what a model is actually measuring.",
    glyph: "Σ",
    steps: [
      {
        title: "Python",
        detail:
          "The language of the data stack: types, collections, files and modules.",
        courses: ["python"],
      },
      {
        title: "NumPy & Pandas",
        detail: "Arrays, dataframes, cleaning, grouping and joins on real tables.",
        courses: ["numpy-pandas"],
      },
      {
        title: "SQL",
        detail: "Query the warehouse directly instead of exporting CSVs.",
        courses: ["sql"],
      },
      {
        title: "Statistics",
        detail:
          "Distributions, sampling, confidence intervals and hypothesis tests.",
        courses: ["statistics"],
      },
      {
        title: "Machine learning basics",
        detail:
          "Train/test splits, overfitting, regression, classification and how to evaluate a model honestly.",
        courses: ["machine-learning"],
      },
    ],
  },
];

export function getPath(slug: string): LearningPath | undefined {
  return paths.find((path) => path.slug === slug);
}

export function stepCourses(step: PathStep): Course[] {
  return (step.courses ?? [])
    .map((slug) => getCourse(slug))
    .filter((course): course is Course => Boolean(course));
}

export function pathLessonCount(path: LearningPath): number {
  const seen = new Set<string>();
  let total = 0;
  for (const step of path.steps) {
    if (step.soon) continue;
    for (const course of stepCourses(step)) {
      if (seen.has(course.slug)) continue;
      seen.add(course.slug);
      total += course.lessons.length;
    }
  }
  return total;
}

export function availableStepCount(path: LearningPath): number {
  return path.steps.filter((step) => !step.soon).length;
}

/** Shape the client components need; keeps course data out of the page logic. */
export type PathStepView = {
  title: string;
  detail: string;
  soon?: string;
  courses: {
    slug: string;
    title: string;
    level: string;
    total: number;
    firstLesson: string;
  }[];
};

export type PathView = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  audience: string;
  outcome: string;
  glyph: string;
  steps: PathStepView[];
};

export function toPathView(path: LearningPath): PathView {
  return {
    slug: path.slug,
    title: path.title,
    tagline: path.tagline,
    summary: path.summary,
    audience: path.audience,
    outcome: path.outcome,
    glyph: path.glyph,
    steps: path.steps.map((step) => ({
      title: step.title,
      detail: step.detail,
      soon: step.soon,
      courses: stepCourses(step).map((course) => ({
        slug: course.slug,
        title: course.title,
        level: course.level,
        total: course.lessons.length,
        firstLesson: course.lessons[0]?.slug ?? "",
      })),
    })),
  };
}
