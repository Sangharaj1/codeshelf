import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExerciseWorkspace } from "@/components/practice/ExerciseWorkspace";
import { exerciseLanguageLabels, getExercise } from "@/lib/exercises";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exercise = getExercise(slug);
  if (!exercise) return { title: "Exercise not found" };
  return {
    title: `${exercise.title} · ${exerciseLanguageLabels[exercise.language]} exercise`,
    description: exercise.summary,
  };
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = getExercise(slug);
  if (!exercise) notFound();

  return (
    <main className="pr-page">
      <div className="shell pr-work-shell">
        <ExerciseWorkspace exercise={exercise} />
      </div>
    </main>
  );
}
