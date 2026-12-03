/**
 * Practice progress is deliberately separate from lesson progress
 * (`codeshelf:progress:v1`), which stays exactly as it is. The shape is
 * versioned and carries `userId` + `updatedAt` so it can later be mirrored to
 * an account without a migration of the client store.
 */

export const PRACTICE_KEY = "codeshelf:practice:v1";
export const PRACTICE_EVENT = "codeshelf:practice";

export type ExerciseAttempt = {
  slug: string;
  language: string;
  passed: number;
  total: number;
  ok: boolean;
  at: string;
};

export type QuizAttempt = {
  id: string;
  kind: "set" | "chapter" | "final";
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  at: string;
};

export type PracticeState = {
  version: 1;
  /** Reserved for the future account sync; null means "this browser only". */
  userId: string | null;
  updatedAt: string;
  exerciseAttempts: ExerciseAttempt[];
  quizAttempts: QuizAttempt[];
  completedExercises: string[];
  passedQuizzes: string[];
};

const MAX_ATTEMPTS = 200;

export function emptyPracticeState(): PracticeState {
  return {
    version: 1,
    userId: null,
    updatedAt: new Date(0).toISOString(),
    exerciseAttempts: [],
    quizAttempts: [],
    completedExercises: [],
    passedQuizzes: [],
  };
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function isoOrEpoch(value: unknown): string {
  if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
    return new Date(0).toISOString();
  }
  return value;
}

/** Storage is user-editable, so every record is rebuilt field by field. */
function asExerciseAttempts(value: unknown): ExerciseAttempt[] {
  if (!Array.isArray(value)) return [];
  const attempts: ExerciseAttempt[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    if (typeof record.slug !== "string" || !record.slug) continue;
    const passed = Number(record.passed);
    const total = Number(record.total);
    if (!Number.isFinite(passed) || !Number.isFinite(total)) continue;
    attempts.push({
      slug: record.slug,
      language:
        typeof record.language === "string" ? record.language : "unknown",
      passed,
      total,
      ok: total > 0 && passed === total,
      at: isoOrEpoch(record.at),
    });
  }
  return attempts;
}

const QUIZ_KINDS: QuizAttempt["kind"][] = ["set", "chapter", "final"];

function asQuizAttempts(value: unknown): QuizAttempt[] {
  if (!Array.isArray(value)) return [];
  const attempts: QuizAttempt[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    if (typeof record.id !== "string" || !record.id) continue;
    const correct = Number(record.correct);
    const total = Number(record.total);
    if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0) {
      continue;
    }
    const computed = Math.round((correct / total) * 100);
    const percent = Number(record.percent);
    attempts.push({
      id: record.id,
      kind: QUIZ_KINDS.includes(record.kind as QuizAttempt["kind"])
        ? (record.kind as QuizAttempt["kind"])
        : "set",
      correct,
      total,
      percent: Number.isFinite(percent) ? percent : computed,
      passed: record.passed === true,
      at: isoOrEpoch(record.at),
    });
  }
  return attempts;
}

export function readPractice(): PracticeState {
  if (typeof window === "undefined") return emptyPracticeState();
  try {
    const raw = window.localStorage.getItem(PRACTICE_KEY);
    if (!raw) return emptyPracticeState();
    const parsed = JSON.parse(raw) as Partial<PracticeState> | null;
    if (!parsed || typeof parsed !== "object") return emptyPracticeState();
    return {
      version: 1,
      userId: typeof parsed.userId === "string" ? parsed.userId : null,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date(0).toISOString(),
      exerciseAttempts: asExerciseAttempts(parsed.exerciseAttempts),
      quizAttempts: asQuizAttempts(parsed.quizAttempts),
      completedExercises: asStringArray(parsed.completedExercises),
      passedQuizzes: asStringArray(parsed.passedQuizzes),
    };
  } catch {
    return emptyPracticeState();
  }
}

export function writePractice(state: PracticeState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      PRACTICE_KEY,
      JSON.stringify({ ...state, version: 1, updatedAt: new Date().toISOString() }),
    );
    window.dispatchEvent(new Event(PRACTICE_EVENT));
  } catch {
    // Private mode or quota: the session still works, it just does not persist.
  }
}

export function recordExerciseAttempt(input: {
  slug: string;
  language: string;
  passed: number;
  total: number;
}): PracticeState {
  const state = readPractice();
  const ok = input.total > 0 && input.passed === input.total;
  const attempt: ExerciseAttempt = {
    ...input,
    ok,
    at: new Date().toISOString(),
  };
  const next: PracticeState = {
    ...state,
    exerciseAttempts: [...state.exerciseAttempts, attempt].slice(-MAX_ATTEMPTS),
    completedExercises:
      ok && !state.completedExercises.includes(input.slug)
        ? [...state.completedExercises, input.slug]
        : state.completedExercises,
  };
  writePractice(next);
  return next;
}

export function recordQuizAttempt(input: {
  id: string;
  kind: QuizAttempt["kind"];
  correct: number;
  total: number;
  passed: boolean;
}): PracticeState {
  const state = readPractice();
  const percent = input.total
    ? Math.round((input.correct / input.total) * 100)
    : 0;
  const attempt: QuizAttempt = {
    ...input,
    percent,
    at: new Date().toISOString(),
  };
  const next: PracticeState = {
    ...state,
    quizAttempts: [...state.quizAttempts, attempt].slice(-MAX_ATTEMPTS),
    passedQuizzes:
      input.passed && !state.passedQuizzes.includes(input.id)
        ? [...state.passedQuizzes, input.id]
        : state.passedQuizzes,
  };
  writePractice(next);
  return next;
}

export function bestQuizScore(
  state: PracticeState,
  id: string,
): number | null {
  const scores = state.quizAttempts
    .filter((attempt) => attempt.id === id && Number.isFinite(attempt.percent))
    .map((attempt) => attempt.percent);
  return scores.length ? Math.max(...scores) : null;
}

export function exerciseAttemptsFor(
  state: PracticeState,
  slug: string,
): ExerciseAttempt[] {
  return state.exerciseAttempts
    .filter((attempt) => attempt.slug === slug)
    .slice(-6)
    .reverse();
}
