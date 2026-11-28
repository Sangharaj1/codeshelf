"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { plural } from "@/lib/text";
import {
  PROGRESS_EVENT,
  lessonKey,
  readLast,
  readProgress,
  type ProgressMap,
} from "@/lib/progress";

export type CatalogEntry = {
  slug: string;
  title: string;
  lessons: { slug: string; title: string }[];
};

type Target = {
  course: CatalogEntry;
  lesson: { slug: string; title: string };
  done: number;
  percent: number;
};

function pickTarget(
  catalog: CatalogEntry[],
  progress: ProgressMap,
  last: string | null,
): Target | null {
  const build = (course: CatalogEntry, lessonIndex: number): Target | null => {
    const lesson = course.lessons[lessonIndex];
    if (!lesson) return null;
    const done = course.lessons.filter((item) =>
      progress[lessonKey(course.slug, item.slug)],
    ).length;
    return {
      course,
      lesson,
      done,
      percent: Math.round((done / course.lessons.length) * 100),
    };
  };

  if (last) {
    const [courseSlug, lessonSlug] = last.split("/");
    const course = catalog.find((item) => item.slug === courseSlug);
    const index = course?.lessons.findIndex(
      (item) => item.slug === lessonSlug,
    );
    if (course && index !== undefined && index >= 0) {
      const openFrom = course.lessons.findIndex(
        (item, i) => i >= index && !progress[lessonKey(course.slug, item.slug)],
      );
      const fallback = course.lessons.findIndex(
        (item) => !progress[lessonKey(course.slug, item.slug)],
      );
      const next = openFrom >= 0 ? openFrom : fallback;
      if (next >= 0) return build(course, next);
      // Course finished: offer the final lesson again rather than nothing.
      return build(course, course.lessons.length - 1);
    }
  }

  for (const course of catalog) {
    const started = course.lessons.some(
      (item) => progress[lessonKey(course.slug, item.slug)],
    );
    if (!started) continue;
    const nextIndex = course.lessons.findIndex(
      (item) => !progress[lessonKey(course.slug, item.slug)],
    );
    if (nextIndex >= 0) return build(course, nextIndex);
    return build(course, course.lessons.length - 1);
  }

  return null;
}

export function ContinueLearning({ catalog }: { catalog: CatalogEntry[] }) {
  const [target, setTarget] = useState<Target | null>(null);

  useEffect(() => {
    const sync = () =>
      setTarget(pickTarget(catalog, readProgress(), readLast()));
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [catalog]);

  if (!target) return null;

  return (
    <div className="resume-card">
      <div className="resume-body">
        <span className="eyebrow">Continue where you left off</span>
        <h2>{target.course.title}</h2>
        <p>{target.lesson.title}</p>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={target.percent}
          aria-label="Course progress"
        >
          <div
            className="progress-fill"
            style={{ width: `${target.percent}%` }}
          />
        </div>
        <span className="resume-meta">
          {target.done} of{" "}
          {plural(target.course.lessons.length, "lesson")} complete ·{" "}
          {target.percent}%
        </span>
      </div>
      <Link
        href={`/courses/${target.course.slug}/${target.lesson.slug}`}
        className="btn btn-primary"
      >
        Continue →
      </Link>
    </div>
  );
}
