import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizPlayer } from "@/components/practice/QuizPlayer";
import { getPracticeQuizSet } from "@/content/practice-quiz-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ set: string }>;
}): Promise<Metadata> {
  const { set } = await params;
  const quiz = getPracticeQuizSet(set);
  if (!quiz) return { title: "Quiz not found" };
  return { title: `${quiz.title} quiz`, description: quiz.description };
}

export default async function PracticeQuizPage({
  params,
}: {
  params: Promise<{ set: string }>;
}) {
  const { set } = await params;
  const quiz = getPracticeQuizSet(set);
  if (!quiz) notFound();

  return (
    <main className="pr-page">
      <div className="shell pr-narrow">
        <QuizPlayer set={quiz} />
      </div>
    </main>
  );
}
