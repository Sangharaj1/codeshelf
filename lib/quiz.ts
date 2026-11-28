import { quizData } from "@/content/quiz-data";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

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
    return {
      question,
      options: rest,
      answer: Number.isFinite(answer) ? answer : 0,
      explanation,
    };
  });
}
