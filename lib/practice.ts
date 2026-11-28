import { exerciseHelpData } from "@/content/practice-data";

export type ExerciseHelp = {
  hint: string;
  solution: string;
};

/** Keyed by `${courseSlug}/${lessonSlug}`. */
export type ExerciseHelpMap = Record<string, ExerciseHelp>;

export function getExerciseHelp(
  courseSlug: string,
  lessonSlug: string,
): ExerciseHelp | undefined {
  return exerciseHelpData[`${courseSlug}/${lessonSlug}`];
}
