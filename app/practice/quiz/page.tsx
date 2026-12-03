import type { Metadata } from "next";
import Link from "next/link";
import { QuizList } from "@/components/practice/QuizList";
import { practiceQuizSets } from "@/content/practice-quiz-data";

export const metadata: Metadata = {
  title: "Practice quizzes",
  description:
    "Typed quizzes with multiple choice, multiple select, true/false, predict-the-output and code-understanding questions.",
};

export default function PracticeQuizIndexPage() {
  const totalQuestions = practiceQuizSets.reduce(
    (sum, set) => sum + set.questions.length,
    0,
  );

  return (
    <main className="pr-page">
      <div className="shell">
        <header className="pr-index-head">
          <p className="pg-eyebrow">Practice / Quizzes</p>
          <h1>Check what you think you know.</h1>
          <p>
            {practiceQuizSets.length} sets and {totalQuestions} questions across
            five question types. Each answer comes with an explanation, the score
            is saved in this browser, and a retry reshuffles the order.
          </p>
          <div className="pr-index-links">
            <Link href="/practice" className="btn btn-ghost">
              ← All exercises
            </Link>
            <Link href="/practice/assessment" className="btn btn-ghost">
              Chapter assessments
            </Link>
          </div>
        </header>

        <QuizList />
      </div>
    </main>
  );
}
