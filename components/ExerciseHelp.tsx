import { Markdown } from "@/lib/markdown";
import { getExerciseHelp } from "@/lib/practice";

export function ExerciseHelp({
  courseSlug,
  lessonSlug,
}: {
  courseSlug: string;
  lessonSlug: string;
}) {
  const help = getExerciseHelp(courseSlug, lessonSlug);
  if (!help) return null;

  return (
    <div className="exercise-help">
      <details className="reveal">
        <summary>Show hint</summary>
        <div className="reveal-body">
          <Markdown source={help.hint} />
        </div>
      </details>
      <details className="reveal">
        <summary>Show solution</summary>
        <div className="reveal-body">
          <Markdown source={help.solution} />
        </div>
      </details>
    </div>
  );
}
