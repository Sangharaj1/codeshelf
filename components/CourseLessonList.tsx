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

export function CourseLessonList({ course }: { course: Course }) {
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

  const done = course.lessons.filter(
    (lesson) => progress[lessonKey(course.slug, lesson.slug)],
  ).length;
  const percent = course.lessons.length
    ? Math.round((done / course.lessons.length) * 100)
    : 0;

  return (
    <div>
      <div className="progress-wrap">
        <div className="progress-label">
          <span>
            {done} of {plural(course.lessons.length, "lesson")} complete
          </span>
          <span>{percent}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Course progress"
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="lesson-list">
        {course.lessons.map((lesson, index) => {
          const isDone = Boolean(progress[lessonKey(course.slug, lesson.slug)]);
          return (
            <Link
              key={lesson.slug}
              href={`/courses/${course.slug}/${lesson.slug}`}
              className="lesson-row"
            >
              <span className="lesson-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <strong>{lesson.title}</strong>
                <span>{lesson.summary}</span>
              </span>
              {isDone ? (
                <span className="done-mark">Done</span>
              ) : (
                <span className="lesson-time">{lesson.minutes} min</span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
