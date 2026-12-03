import type { Metadata } from "next";
import Link from "next/link";
import { chaptersOf } from "@/lib/chapters";
import { getCourse } from "@/lib/courses";
import { getQuiz } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Chapter assessments",
  description:
    "Randomised chapter assessments built from the existing course question banks, with a pass mark and lesson links for every missed answer.",
};

const ASSESSED_COURSES = [
  "python",
  "javascript",
  "java",
  "c",
  "cpp",
  "html-css",
  "sql",
];

export default function AssessmentIndexPage() {
  const courses = ASSESSED_COURSES.map((slug) => getCourse(slug)).filter(
    (course): course is NonNullable<typeof course> => Boolean(course),
  );

  return (
    <main className="pr-page">
      <div className="shell">
        <header className="pr-index-head">
          <p className="pg-eyebrow">Practice / Assessments</p>
          <h1>Check a whole chapter.</h1>
          <p>
            Chapter assessments draw on the questions already written for the
            lessons, shuffle the order and shuffle the options on every attempt.
            A pass is 70% or more. The course final tests stay where they are,
            on each course page.
          </p>
          <div className="pr-index-links">
            <Link href="/practice" className="btn btn-ghost">
              ← All exercises
            </Link>
            <Link href="/practice/quiz" className="btn btn-ghost">
              Typed quizzes
            </Link>
          </div>
        </header>

        <div className="pr-assess-grid">
          {courses.map((course) => {
            const chapters = chaptersOf(course);
            return (
              <article className="pr-assess-course" key={course.slug}>
                <div className="pr-assess-head">
                  <div>
                    <h2>{course.title}</h2>
                    <p>
                      {chapters.length}{" "}
                      {chapters.length === 1 ? "chapter" : "chapters"} ·{" "}
                      {course.lessons.length} lessons
                    </p>
                  </div>
                  {course.test && (
                    <Link
                      href={`/courses/${course.slug}/test`}
                      className="pg-chip"
                    >
                      Final test →
                    </Link>
                  )}
                </div>
                <ul>
                  {chapters.map((chapter, index) => {
                    const count = chapter.lessons.reduce(
                      (sum, lesson) =>
                        sum + getQuiz(course.slug, lesson.slug).length,
                      0,
                    );
                    return (
                      <li key={chapter.title}>
                        <Link
                          href={`/practice/assessment/${course.slug}?chapter=${index}`}
                        >
                          <span>{chapter.title}</span>
                          <small>
                            {count} questions · {chapter.lessons.length}{" "}
                            {chapter.lessons.length === 1 ? "lesson" : "lessons"}
                          </small>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
