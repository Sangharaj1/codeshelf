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

function seededShuffle<T>(items: T[], seed: number): T[] {
  const result = items.slice();
  let state = seed || 1;
  for (let i = result.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Shuffle options and remap the answer index. The seed comes from the
 * question text so server rendering and client re-renders agree, while
 * correct answers still spread across A–D.
 */
export function prepareQuestion(
  question: string,
  options: string[],
  answer: number,
  explanation: string,
): QuizQuestion {
  const order = seededShuffle(
    options.map((_, index) => index),
    hashString(question),
  );
  const shuffledOptions = order.map((index) => options[index]);
  const shuffledAnswer = order.indexOf(answer);

  return {
    question,
    options: shuffledOptions,
    answer: shuffledAnswer >= 0 ? shuffledAnswer : 0,
    explanation,
  };
}

export function getQuiz(
  courseSlug: string,
  lessonSlug: string,
): QuizQuestion[] {
  const rows = quizData[`${courseSlug}/${lessonSlug}`];
  if (!rows) return [];
  return rows.map((row) => {
    const [question, ...rest] = row.split("|");
    const explanation = rest.pop() ?? "";
    const answer = Number(rest.pop() ?? 0);
    const options = rest;
    return prepareQuestion(
      question,
      options,
      Number.isFinite(answer) ? answer : 0,
      explanation,
    );
  });
}
