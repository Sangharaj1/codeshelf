import { quizData } from "@/content/quiz-data";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

/**
 * Rotate the correct answer through A–D instead of leaving the authored
 * index (or a hash) to decide. Within one quiz the counts differ by at most
 * one, so a reader cannot spot the answer by its position.
 */
export function balancedSlot(
  index: number,
  count: number,
  seed: string,
): number {
  if (count <= 0) return 0;
  return (index + (hashString(seed) % count)) % count;
}

/**
 * Put the correct option at `slot` and keep the other options in their
 * authored order. The seed offset is stable, so server and client render the
 * same order.
 */
export function prepareQuestion(
  question: string,
  options: string[],
  answer: number,
  explanation: string,
  slot?: number,
): QuizQuestion {
  const correctIndex =
    answer >= 0 && answer < options.length ? answer : 0;
  const position =
    Math.abs(slot ?? hashString(question)) % Math.max(options.length, 1);
  const correct = options[correctIndex];
  const distractors = options.filter((_, index) => index !== correctIndex);
  const arranged = distractors.slice();
  arranged.splice(position, 0, correct);

  return {
    question,
    options: arranged,
    answer: position,
    explanation,
  };
}

export function getQuiz(
  courseSlug: string,
  lessonSlug: string,
): QuizQuestion[] {
  const rows = quizData[`${courseSlug}/${lessonSlug}`];
  if (!rows) return [];
  return rows.map((row, index) => {
    const [question, ...rest] = row.split("|");
    const explanation = rest.pop() ?? "";
    const answer = Number(rest.pop() ?? 0);
    const options = rest;
    return prepareQuestion(
      question,
      options,
      Number.isFinite(answer) ? answer : 0,
      explanation,
      balancedSlot(index, options.length, `${courseSlug}/${lessonSlug}`),
    );
  });
}

/** Exposed for the build check that verifies every quiz is balanced. */
export { quizData };
