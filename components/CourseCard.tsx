import Link from "next/link";
import type { Course } from "@/lib/types";
import { courseMinutes, formatDuration } from "@/lib/courses";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/courses/${course.slug}`} className="course-card">
      <div className="course-card-top">
        <span className="glyph" data-cat={course.category} aria-hidden="true">
          {course.glyph}
        </span>
        <span className="level-pill" data-level={course.level}>
          {course.level}
        </span>
      </div>
      <h3>{course.title}</h3>
      <p>{course.blurb}</p>
      <div className="meta-row">
        <span>{course.lessons.length} lessons</span>
        <span className="dot-sep">·</span>
        <span>{formatDuration(courseMinutes(course))}</span>
        <span className="dot-sep">·</span>
        <span>{course.category}</span>
      </div>
    </Link>
  );
}
