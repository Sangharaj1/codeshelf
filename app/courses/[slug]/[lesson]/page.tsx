import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/lib/markdown";
import { LessonSidebar } from "@/components/LessonSidebar";
import { LessonComplete } from "@/components/LessonComplete";
import { LessonVisit } from "@/components/LessonVisit";
import { ExerciseHelp } from "@/components/ExerciseHelp";
import { LessonQuiz } from "@/components/LessonQuiz";
import { courses, getLesson } from "@/lib/courses";
import { getQuiz } from "@/lib/quiz";
import { nextCourseOf, prerequisitesOf } from "@/lib/sequence";

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      slug: course.slug,
      lesson: lesson.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}): Promise<Metadata> {
  const { slug, lesson: lessonSlug } = await params;
  const found = getLesson(slug, lessonSlug);
  if (!found) return { title: "Lesson not found" };

  return {
    title: `${found.lesson.title} — ${found.course.title}`,
    description: found.lesson.summary,
  };
}

/** Keep the docs links for after the exercise solution, where readers need them. */
function splitFurtherReading(content: string) {
  const marker = "\n## Further reading";
  const index = content.lastIndexOf(marker);
  if (index === -1) return { body: content, furtherReading: "" };
  return {
    body: content.slice(0, index),
    furtherReading: content.slice(index + 1),
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson: lessonSlug } = await params;
  const found = getLesson(slug, lessonSlug);
  if (!found) notFound();

  const { course, lesson, index } = found;
  const previous = index > 0 ? course.lessons[index - 1] : null;
  const next =
    index < course.lessons.length - 1 ? course.lessons[index + 1] : null;
  const quiz = getQuiz(course.slug, lesson.slug);
  const nextCourse = nextCourseOf(course.slug);
  const before = prerequisitesOf(course.slug);
  const { body, furtherReading } = splitFurtherReading(lesson.content);

  return (
    <main className="shell lesson-shell">
      <LessonSidebar course={course} currentSlug={lesson.slug} />

      <article className="lesson-main">
        <LessonVisit courseSlug={course.slug} lessonSlug={lesson.slug} />
        <header className="lesson-head">
          <p className="lesson-kicker">
            <Link href={`/courses/${course.slug}`}>{course.title}</Link> ·
            Lesson {index + 1} of {course.lessons.length} · {lesson.minutes} min
          </p>
          <h1>{lesson.title}</h1>
          <p>{lesson.summary}</p>
        </header>

        <Markdown source={body} />

        <ExerciseHelp courseSlug={course.slug} lessonSlug={lesson.slug} />

        {furtherReading && (
          <div className="lesson-further">
            <Markdown source={furtherReading} />
          </div>
        )}

        {quiz.length > 0 && <LessonQuiz questions={quiz} />}

        {!next && (nextCourse || before.length > 0) && (
          <div className="course-step">
            {nextCourse && (
              <Link
                href={`/courses/${nextCourse.slug}`}
                className="step-next"
              >
                <small>Course finished — the next step</small>
                <strong>{nextCourse.title} →</strong>
              </Link>
            )}
            {before.length > 0 && (
              <p className="step-before">
                Before this course:{" "}
                {before.map((item, position) => (
                  <span key={item.slug}>
                    {position > 0 && ", "}
                    <Link href={`/courses/${item.slug}`}>{item.title}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        )}

        <footer className="lesson-foot">
          <div>
            <LessonComplete courseSlug={course.slug} lessonSlug={lesson.slug} />
          </div>

          <div className="lesson-nav">
            {previous ? (
              <Link href={`/courses/${course.slug}/${previous.slug}`}>
                <small>← Previous</small>
                <strong>{previous.title}</strong>
              </Link>
            ) : (
              <Link href={`/courses/${course.slug}`}>
                <small>← Back</small>
                <strong>Course overview</strong>
              </Link>
            )}

            {next ? (
              <Link
                href={`/courses/${course.slug}/${next.slug}`}
                className="next"
              >
                <small>Next →</small>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <Link href={`/courses/${course.slug}`} className="next">
                <small>Finished →</small>
                <strong>Back to the course</strong>
              </Link>
            )}
          </div>
        </footer>
      </article>
    </main>
  );
}
