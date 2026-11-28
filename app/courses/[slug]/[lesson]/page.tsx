import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/lib/markdown";
import { LessonSidebar } from "@/components/LessonSidebar";
import { LessonComplete } from "@/components/LessonComplete";
import { LessonVisit } from "@/components/LessonVisit";
import { courses, getLesson } from "@/lib/courses";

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

        <Markdown source={lesson.content} />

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
