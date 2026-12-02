import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseLessonList } from "@/components/CourseLessonList";
import {
  courseMinutes,
  courses,
  formatDuration,
  getCourse,
} from "@/lib/courses";
import { plural } from "@/lib/text";
import { nextCourseOf, prerequisitesOf } from "@/lib/sequence";

// See app/page.tsx: prerendered content pages can outlive a deploy in the CDN.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const minutes = courseMinutes(course);
  const nextCourse = nextCourseOf(course.slug);
  const before = prerequisitesOf(course.slug);
  const related = courses
    .filter(
      (item) => item.category === course.category && item.slug !== course.slug,
    )
    .slice(0, 4);

  return (
    <main>
      <section className="course-hero">
        <div className="shell">
          <p className="crumb">
            <Link href="/courses">Courses</Link> / {course.category}
          </p>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="course-hero-meta">
            <span className="meta-tag">{course.level}</span>
            <span className="meta-tag">
              {plural(course.lessons.length, "lesson")}
            </span>
            <span className="meta-tag">{formatDuration(minutes)}</span>
            {course.tags.map((tag) => (
              <span key={tag} className="meta-tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="shell course-body">
        <div>
          <div className="section-head" style={{ marginBottom: 10 }}>
            <div>
              <span className="eyebrow">Curriculum</span>
              <h2 style={{ fontSize: 27, marginTop: 10 }}>What you will study</h2>
            </div>
          </div>
          <CourseLessonList course={course} />
        </div>

        <aside style={{ display: "grid", gap: 20, alignContent: "start" }}>
          {course.audience && (
            <div className="panel">
              <h2>Who it is for</h2>
              <p className="panel-text">{course.audience}</p>
            </div>
          )}

          <div className="panel">
            <h2>After this course</h2>
            <ul className="outcomes">
              {course.outcomes.map((outcome) => (
                <li key={outcome}>
                  <span className="check" aria-hidden="true">
                    ✓
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2>At a glance</h2>
            <ul className="outcomes">
              <li>
                <span className="check" aria-hidden="true">
                  ·
                </span>
                Level: {course.level}
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  ·
                </span>
                {plural(course.lessons.length, "lesson")},{" "}
                {formatDuration(minutes)} total
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  ·
                </span>
                Practice exercises in every lesson
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  ·
                </span>
                Progress saved in your browser
              </li>
            </ul>
            <Link
              href={`/courses/${course.slug}/${course.lessons[0].slug}`}
              className="btn btn-dark"
              style={{ marginTop: 20, width: "100%" }}
            >
              Start lesson 1
            </Link>
            {nextCourse && (
              <Link
                href={`/courses/${nextCourse.slug}`}
                className="btn btn-ghost"
                style={{ marginTop: 10, width: "100%" }}
              >
                Next course: {nextCourse.title} →
              </Link>
            )}
          </div>

          {(course.test?.length || course.cheatSheet) && (
            <div className="panel">
              <h2>Test yourself</h2>
              <ul className="outcomes">
                {course.test?.length ? (
                  <li>
                    <span className="check" aria-hidden="true">
                      ✓
                    </span>
                    <Link href={`/courses/${course.slug}/test`}>
                      {course.test.length}-question course test
                    </Link>
                  </li>
                ) : null}
                {course.cheatSheet && (
                  <li>
                    <span className="check" aria-hidden="true">
                      ✓
                    </span>
                    <Link href={`/courses/${course.slug}/cheatsheet`}>
                      Printable cheat sheet
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )}

          {before.length > 0 && (
            <div className="panel">
              <h2>Before this course</h2>
              <ul className="outcomes">
                {before.map((item) => (
                  <li key={item.slug}>
                    <span className="check" aria-hidden="true">
                      ·
                    </span>
                    <Link href={`/courses/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="panel">
              <h2>Related</h2>
              <ul className="outcomes">
                {related.map((item) => (
                  <li key={item.slug}>
                    <span className="check" aria-hidden="true">
                      →
                    </span>
                    <Link href={`/courses/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}
