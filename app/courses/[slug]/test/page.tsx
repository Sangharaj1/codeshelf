import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseTest } from "@/components/CourseTest";
import { getCourse } from "@/lib/courses";
import { balancedSlot, prepareQuestion } from "@/lib/quiz";
import { plural } from "@/lib/text";

// See app/page.tsx: prerendered content pages can outlive a deploy in the CDN.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course?.test) return { title: "Course test not found" };
  return {
    title: `${course.title} test`,
    description: `A ${course.test.length}-question test covering the whole ${course.title} course.`,
  };
}

export default async function CourseTestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course?.test?.length) notFound();

  const questions = course.test.map((item, index) => ({
    ...prepareQuestion(
      item.question,
      item.options,
      item.answer,
      item.explanation,
      balancedSlot(index, item.options.length, course.slug),
    ),
    lesson: item.lesson,
  }));
  const lessonTitles = Object.fromEntries(
    course.lessons.map((lesson) => [lesson.slug, lesson.title]),
  );

  return (
    <main>
      <section className="course-hero">
        <div className="shell">
          <p className="crumb">
            <Link href="/courses">Courses</Link> /{" "}
            <Link href={`/courses/${course.slug}`}>{course.title}</Link> / Test
          </p>
          <h1>{course.title} test</h1>
          <p>
            {plural(questions.length, "question")} across the whole course. No
            time limit — answer everything, then check your score and the
            lessons to revisit.
          </p>
          <div className="course-hero-meta">
            <span className="meta-tag">{course.level}</span>
            <span className="meta-tag">{plural(course.lessons.length, "lesson")}</span>
            <span className="meta-tag">Pass mark: 80%</span>
          </div>
        </div>
      </section>

      <section className="shell lesson-shell">
        <div className="lesson-main">
          <CourseTest
            courseSlug={course.slug}
            courseTitle={course.title}
            questions={questions}
            lessonTitles={lessonTitles}
          />
          <p className="step-before">
            <Link href={`/courses/${course.slug}`}>← Back to {course.title}</Link>
            {course.cheatSheet && (
              <>
                {" · "}
                <Link href={`/courses/${course.slug}/cheatsheet`}>
                  One-page cheat sheet
                </Link>
              </>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
