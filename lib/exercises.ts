import { practiceExercises } from "@/content/exercises";

export type ExerciseLanguage =
  | "python"
  | "javascript"
  | "html"
  | "css"
  | "java"
  | "c"
  | "cpp"
  | "sql";

export type ExerciseDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type TestCase = {
  label: string;
  args: unknown[];
  expected: unknown;
  note?: string;
};

export type DomCheck = {
  label: string;
  /** Expression evaluated inside the sandboxed preview. */
  expression: string;
  expectation: string;
};

export type ExerciseSolution = {
  explanation: string;
  code: string;
};

export type ExerciseVariant = {
  language: "python" | "javascript";
  starter: string;
  functionName: string;
  solution: ExerciseSolution;
};

export type Exercise = {
  slug: string;
  title: string;
  summary: string;
  language: ExerciseLanguage;
  topic: string;
  difficulty: ExerciseDifficulty;
  objective: string;
  description: string;
  examples: { input?: string; output?: string; note?: string }[];
  constraints: string[];
  hints: string[];
  starter: string;
  solution: ExerciseSolution;
  related: { course: string; lesson: string };
  added: string;
  popular?: boolean;
  /** Function-call tests; serialisable arguments and expected values. */
  functionName?: string;
  tests?: TestCase[];
  /** DOM + computed-style assertions for HTML and CSS exercises. */
  domChecks?: DomCheck[];
  /** Optional second runnable language for the same problem. */
  variant?: ExerciseVariant;
};

export const exerciseLanguageLabels: Record<ExerciseLanguage, string> = {
  python: "Python",
  javascript: "JavaScript",
  html: "HTML",
  css: "CSS",
  java: "Java",
  c: "C",
  cpp: "C++",
  sql: "SQL",
};

export const EXECUTABLE_LANGUAGES: ExerciseLanguage[] = [
  "python",
  "javascript",
  "html",
  "css",
];

/** Where an exercise runs, shown in the workspace so nothing is implied. */
export function runtimeFor(language: ExerciseLanguage): string {
  switch (language) {
    case "python":
      return "Python 3.12 · Pyodide in a Web Worker";
    case "javascript":
      return "JavaScript · sandboxed browser frame";
    case "html":
    case "css":
      return "Rendered in a sandboxed browser frame";
    default:
      return "No secure browser runtime";
  }
}

export function isExecutable(language: ExerciseLanguage): boolean {
  return EXECUTABLE_LANGUAGES.includes(language);
}

export function getExercise(slug: string): Exercise | undefined {
  return practiceExercises.find((exercise) => exercise.slug === slug);
}

/** Primary language first, then any alternate variant. */
export function languagesOf(exercise: Exercise): ExerciseLanguage[] {
  return exercise.variant
    ? [exercise.language, exercise.variant.language]
    : [exercise.language];
}

export function starterFor(exercise: Exercise, language: string): string {
  if (exercise.variant && exercise.variant.language === language) {
    return exercise.variant.starter;
  }
  return exercise.starter;
}

export function solutionFor(
  exercise: Exercise,
  language: string,
): ExerciseSolution {
  if (exercise.variant && exercise.variant.language === language) {
    return exercise.variant.solution;
  }
  return exercise.solution;
}

export function functionNameFor(
  exercise: Exercise,
  language: string,
): string {
  if (exercise.variant && exercise.variant.language === language) {
    return exercise.variant.functionName;
  }
  return exercise.functionName ?? "";
}

export function matchesExercise(
  exercise: Exercise,
  filters: {
    query?: string;
    language?: string;
    topic?: string;
    difficulty?: string;
  },
): boolean {
  const query = filters.query?.trim().toLowerCase() ?? "";
  if (query) {
    const haystack = [
      exercise.title,
      exercise.summary,
      exercise.topic,
      exercise.objective,
      exerciseLanguageLabels[exercise.language],
      ...languagesOf(exercise).map((language) => exerciseLanguageLabels[language]),
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(query)) return false;
  }
  if (
    filters.language &&
    !languagesOf(exercise).includes(filters.language as ExerciseLanguage)
  ) {
    return false;
  }
  if (filters.topic && exercise.topic !== filters.topic) return false;
  if (filters.difficulty && exercise.difficulty !== filters.difficulty) {
    return false;
  }
  return true;
}

export function practiceTopics(): { topic: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const exercise of practiceExercises) {
    counts.set(exercise.topic, (counts.get(exercise.topic) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}

export function practiceLanguages(): { language: ExerciseLanguage; count: number }[] {
  return (Object.keys(exerciseLanguageLabels) as ExerciseLanguage[])
    .map((language) => ({
      language,
      count: practiceExercises.filter((exercise) =>
        languagesOf(exercise).includes(language),
      ).length,
    }))
    .filter((entry) => entry.count > 0);
}

export function recentExercises(limit = 6): Exercise[] {
  return [...practiceExercises]
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, limit);
}

export function popularExercises(limit = 6): Exercise[] {
  return practiceExercises.filter((exercise) => exercise.popular).slice(0, limit);
}

export { practiceExercises };

export function easyFirst(limit = 6): Exercise[] {
  const order: Record<ExerciseDifficulty, number> = {
    Beginner: 0,
    Intermediate: 1,
    Advanced: 2,
  };
  return [...practiceExercises]
    .filter((exercise) => exercise.difficulty === "Beginner")
    .sort((a, b) => order[a.difficulty] - order[b.difficulty])
    .slice(0, limit);
}
