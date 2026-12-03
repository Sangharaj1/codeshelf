export type QuestionType =
  | "multiple-choice"
  | "multiple-select"
  | "true-false"
  | "predict-output"
  | "code-understanding";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Choice = {
  id: string;
  text: string;
};

export type PracticeQuestion = {
  id: string;
  type: QuestionType;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  /** Optional snippet shown above the choices. */
  code?: string;
  choices: Choice[];
  /** One or more choice ids. Order does not matter. */
  correct: string[];
  explanation: string;
};

export type PracticeQuizSet = {
  slug: string;
  title: string;
  description: string;
  language: string;
  topic: string;
  difficulty: Difficulty;
  minutes: number;
  questions: PracticeQuestion[];
};

export const questionTypeLabels: Record<QuestionType, string> = {
  "multiple-choice": "Multiple choice",
  "multiple-select": "Multiple select",
  "true-false": "True or false",
  "predict-output": "Predict the output",
  "code-understanding": "Code understanding",
};

export function isMultiAnswer(question: PracticeQuestion): boolean {
  return question.type === "multiple-select";
}

export function isCorrectSelection(
  question: PracticeQuestion,
  selected: string[],
): boolean {
  const expected = new Set(question.correct);
  const given = new Set(selected);
  if (expected.size !== given.size) return false;
  for (const id of expected) {
    if (!given.has(id)) return false;
  }
  return true;
}

export function practiceQuizId(setSlug: string): string {
  return `set:${setSlug}`;
}

export function assessmentId(courseSlug: string, chapterIndex: number): string {
  return `chapter:${courseSlug}:${chapterIndex}`;
}

function hashSeed(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic shuffle, so one attempt can be replayed and tested. */
export function shuffleWithSeed<T>(items: T[], seed: string): T[] {
  const random = mulberry32(hashSeed(seed));
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffledChoices(
  question: PracticeQuestion,
  seed: string,
): Choice[] {
  return shuffleWithSeed(question.choices, `${question.id}:${seed}`);
}

/** True when at least one choice is selected for every question. */
export function allAnswered(
  questions: PracticeQuestion[],
  answers: Record<string, string[]>,
): boolean {
  return questions.every((question) => (answers[question.id] ?? []).length > 0);
}
