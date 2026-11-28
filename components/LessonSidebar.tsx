"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Course } from "@/lib/types";
import { plural } from "@/lib/text";
import {
  PROGRESS_EVENT,
  lessonKey,
  readProgress,
  type ProgressMap,
} from "@/lib/progress";

export function LessonSidebar({
  course,
  currentSlug,
}: {
  course: Course;
  currentSlug: string;
}) {
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <aside className="lesson-sidebar">
      <p className="sidebar-course">{course.title}</p>
      <p className="sidebar-sub">
        {plural(course.lessons.length, "lesson")} · {course.level}
      </p>
      <div className="sidebar-list">
        {course.lessons.map((lesson, index) => (
          <Link
            key={lesson.slug}
            href={`/courses/${course.slug}/${lesson.slug}`}
            className="sidebar-link"
            aria-current={lesson.slug === currentSlug ? "page" : undefined}
          >
            <em>
              {progress[lessonKey(course.slug, lesson.slug)]
                ? "✓"
                : String(index + 1).padStart(2, "0")}
            </em>
            <span>{lesson.title}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
