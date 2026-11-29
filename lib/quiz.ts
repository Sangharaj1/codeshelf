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
    const safeAnswer = Number.isFinite(answer) ? answer : 0;

    // Spread correct answers across A-D instead of always landing on A.
    // The shuffle is deterministic per question so SSR and re-renders agree.
    const order = seededShuffle(
      options.map((_, i) => i),
      hashString(question),
    );
    const shuffledOptions = order.map((i) => options[i]);
    const shuffledAnswer = order.indexOf(safeAnswer);

    return {
      question,
      options: shuffledOptions,
      answer: shuffledAnswer >= 0 ? shuffledAnswer : 0,
      explanation,
    };
  });
}
