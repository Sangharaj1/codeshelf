import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/lib/markdown";
import { LessonLayout } from "@/components/LessonLayout";
import { LessonComplete } from "@/components/LessonComplete";
import { LessonVisit } from "@/components/LessonVisit";
import { ExerciseHelp } from "@/components/ExerciseHelp";
import { LessonQuiz } from "@/components/LessonQuiz";
import { getLesson } from "@/lib/courses";
import { getQuiz } from "@/lib/quiz";
import { nextCourseOf, prerequisitesOf } from "@/lib/sequence";
import { lessonHeadings, lessonObjectives } from "@/lib/lesson";

// See app/page.tsx: prerendered content pages can outlive a deploy in the CDN.
export const dynamic = "force-dynamic";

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

  const headings = lessonHeadings(body);
  const objectives = lessonObjectives(headings).slice(0, 6);
  const related = [...course.lessons.slice(index + 1), ...course.lessons.slice(0, index)]
    .slice(0, 3)
    .map((item) => ({
      slug: item.slug,
      title: item.title,
      minutes: item.minutes,
    }));

  return (
    <LessonLayout
      course={course}
      currentSlug={lesson.slug}
      headings={headings}
      related={related}
    >
      <LessonVisit courseSlug={course.slug} lessonSlug={lesson.slug} />

      <header className="lesson-head">
        <p className="lesson-kicker">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link> · Lesson{" "}
          {index + 1} of {course.lessons.length}
        </p>
        <h1>{lesson.title}</h1>
        <p className="lesson-lead">{lesson.summary}</p>
        <div className="lesson-meta">
          <span className="meta-tag">{course.level}</span>
          <span className="meta-tag">{lesson.minutes} min read</span>
          <span className="meta-tag">
            Lesson {index + 1} / {course.lessons.length}
          </span>
        </div>
      </header>

      {objectives.length > 1 && (
        <section className="objectives" aria-labelledby="lesson-objectives">
          <h2 id="lesson-objectives">What you&rsquo;ll learn</h2>
          <ul>
            {objectives.map((text) => (
              <li key={text}>
                <span className="objectives-check" aria-hidden="true">
                  ✓
                </span>
                {text}
              </li>
            ))}
          </ul>
        </section>
      )}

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
            <Link href={`/courses/${nextCourse.slug}`} className="step-next">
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
        <div className="lesson-complete">
          <LessonComplete courseSlug={course.slug} lessonSlug={lesson.slug} />
        </div>

        <nav className="lesson-nav" aria-label="Lesson navigation">
          {previous ? (
            <Link href={`/courses/${course.slug}/${previous.slug}`}>
              <small>← Previous lesson</small>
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
              <small>Next lesson →</small>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <Link href={`/courses/${course.slug}`} className="next">
              <small>Finished →</small>
              <strong>Back to the course</strong>
            </Link>
          )}
        </nav>
      </footer>
    </LessonLayout>
  );
}
